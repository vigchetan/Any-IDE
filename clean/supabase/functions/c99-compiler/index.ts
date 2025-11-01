Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        // Extract C code from request body
        const requestData = await req.json();
        const { code, input = "" } = requestData;

        if (!code || typeof code !== 'string') {
            throw new Error('C code is required and must be a string');
        }

        // Validate code length to prevent abuse
        if (code.length > 10000) {
            throw new Error('Code exceeds maximum length (10,000 characters)');
        }

        // Generate unique filename for this compilation session
        const sessionId = crypto.randomUUID();
        const sourceFile = `/tmp/source_${sessionId}.c`;
        const executableFile = `/tmp/exec_${sessionId}`;

        // Write C code to temporary file
        await Deno.writeTextFile(sourceFile, code);

        console.log(`Compiling C code for session: ${sessionId}`);

        // Compile C99 code with gcc
        const compileProcess = new Deno.Command("gcc", {
            args: [
                "-std=c99",
                "-Wall",
                "-Wextra",
                "-o",
                executableFile,
                sourceFile
            ],
            stdout: "piped",
            stderr: "piped"
        });

        const compileResult = await compileProcess.output();
        const compileSuccess = compileResult.success;
        const compileOutput = new TextDecoder().decode(compileResult.stderr);

        let executionResult = null;

        if (compileSuccess) {
            console.log(`Compilation successful for session: ${sessionId}`);
            
            // Execute the compiled program with timeout
            try {
                const execProcess = new Deno.Command(executableFile, {
                    stdin: "piped",
                    stdout: "piped",
                    stderr: "piped"
                });

                const child = execProcess.spawn();

                // Write input to stdin if provided
                if (input) {
                    const writer = child.stdin.getWriter();
                    await writer.write(new TextEncoder().encode(input));
                    writer.releaseLock();
                    await child.stdin.close();
                }

                // Set execution timeout (5 seconds)
                const timeoutPromise = new Promise((_, reject) => {
                    setTimeout(() => reject(new Error('Execution timeout (5 seconds)')), 5000);
                });

                const outputPromise = child.output();
                
                const execResult = await Promise.race([outputPromise, timeoutPromise]) as Deno.CommandOutput;
                
                executionResult = {
                    success: execResult.success,
                    stdout: new TextDecoder().decode(execResult.stdout),
                    stderr: new TextDecoder().decode(execResult.stderr),
                    exitCode: execResult.code
                };

                console.log(`Execution completed for session: ${sessionId}`);

            } catch (execError) {
                console.error(`Execution error for session: ${sessionId}`, execError);
                executionResult = {
                    success: false,
                    stdout: "",
                    stderr: execError.message || "Execution failed",
                    exitCode: -1
                };
            }
        } else {
            console.log(`Compilation failed for session: ${sessionId}`);
        }

        // Clean up temporary files
        try {
            await Deno.remove(sourceFile);
            if (compileSuccess) {
                await Deno.remove(executableFile);
            }
        } catch (cleanupError) {
            console.warn(`Cleanup warning for session: ${sessionId}`, cleanupError);
        }

        // Return compilation and execution results
        const result = {
            sessionId,
            compilation: {
                success: compileSuccess,
                output: compileOutput,
                standard: "C99"
            },
            execution: executionResult
        };

        return new Response(JSON.stringify({ data: result }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('C99 Compiler error:', error);

        const errorResponse = {
            error: {
                code: 'C99_COMPILATION_ERROR',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});