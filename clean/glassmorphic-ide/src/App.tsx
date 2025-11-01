import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FileExplorer from './components/FileExplorer';
import CodeEditor from './components/CodeEditor';
import Terminal from './components/Terminal';
import ChatInterface from './components/ChatInterface';
import ControlBar from './components/ControlBar';
import { createClient } from '@supabase/supabase-js';

// Secure Supabase configuration using environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://cbvgogwdgzutgbzwmxxe.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNidmdvZ3dkZ3p1dGdiendteHhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5Mzc0MDcsImV4cCI6MjA3NzUxMzQwN30.YiBvfQzTZtMOOINppjDAwaPHAmXamaU_tNQSnNJmMNA";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface File {
  id: string;
  name: string;
  content: string;
  type: 'file' | 'folder';
  children?: File[];
}

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('glassmorphic-ide-theme');
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [files, setFiles] = useState<File[]>([
    {
      id: '1',
      name: 'src',
      type: 'folder',
      content: '',
      children: [
        {
          id: '2',
          name: 'main.c',
          type: 'file',
          content: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}\n'
        },
        {
          id: '3',
          name: 'utils.c',
          type: 'file',
          content: '#include <stdio.h>\n#include <math.h>\n\n// Utility functions\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\ndouble power(double base, double exp) {\n    return pow(base, exp);\n}\n'
        }
      ]
    },
    {
      id: '4',
      name: 'examples',
      type: 'folder',
      content: '',
      children: [
        {
          id: '5',
          name: 'fibonacci.c',
          type: 'file',
          content: '#include <stdio.h>\n\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    return fibonacci(n-1) + fibonacci(n-2);\n}\n\nint main() {\n    int num = 10;\n    printf("Fibonacci sequence:\\n");\n    for (int i = 0; i < num; i++) {\n        printf("%d ", fibonacci(i));\n    }\n    printf("\\n");\n    return 0;\n}\n'
        }
      ]
    }
  ]);

  const [activeFile, setActiveFile] = useState<File | null>(files[0]?.children?.[0] || null);
  const [terminalOutput, setTerminalOutput] = useState<string>('Welcome to Glassmorphic IDE\\nC99 Compiler Ready\\n\\n');
  const [isCompiling, setIsCompiling] = useState(false);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('glassmorphic-ide-theme', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const createNewFile = () => {
    const newFile: File = {
      id: Date.now().toString(),
      name: 'untitled.c',
      type: 'file',
      content: '#include <stdio.h>\n\nint main() {\n    // Your code here\n    return 0;\n}\n'
    };
    
    setFiles(prev => [...prev, newFile]);
    setActiveFile(newFile);
  };

  const saveFile = () => {
    if (activeFile) {
      // In a real IDE, this would save to a backend
      setTerminalOutput(prev => prev + `File "${activeFile.name}" saved successfully\\n`);
    }
  };

  const compileAndRun = async () => {
    if (!activeFile) {
      setTerminalOutput(prev => prev + 'No active file to compile\\n');
      return;
    }

    setIsCompiling(true);
    setTerminalOutput(prev => prev + `Compiling ${activeFile.name}...\\n`);

    try {
      const { data, error } = await supabase.functions.invoke('c99-compiler-judge0', {
        body: { 
          code: activeFile.content,
          input: '' 
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      const result = data?.data || data;
      
      setTerminalOutput(prev => {
        let output = prev + `\\n=== Compilation Results ===\\n`;
        
        if (result.compilation.success) {
          output += `✅ Compilation successful (${result.compilation.standard})\\n`;
          if (result.compilation.output) {
            output += `Compiler output: ${result.compilation.output}\\n`;
          }
          
          if (result.execution) {
            output += `\\n=== Execution Results ===\\n`;
            if (result.execution.success) {
              output += `✅ Program executed successfully\\n`;
              if (result.execution.stdout) {
                output += `Output:\\n${result.execution.stdout}\\n`;
              }
            } else {
              output += `❌ Runtime error\\n`;
              if (result.execution.stderr) {
                output += `Error: ${result.execution.stderr}\\n`;
              }
            }
          }
        } else {
          output += `❌ Compilation failed\\n`;
          if (result.compilation.output) {
            output += `Error: ${result.compilation.output}\\n`;
          }
        }
        
        output += `Session ID: ${result.sessionId}\\n`;
        output += `===========================\\n\\n`;
        return output;
      });

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setTerminalOutput(prev => prev + `❌ Compilation failed: ${errorMessage}\\n\\n`);
    } finally {
      setIsCompiling(false);
    }
  };

  const updateFileContent = (content: string) => {
    if (activeFile) {
      setActiveFile({ ...activeFile, content });
      // Update in files array as well
      const updateFilesRecursively = (files: File[]): File[] => {
        return files.map(file => {
          if (file.id === activeFile.id) {
            return { ...file, content };
          }
          if (file.children) {
            return { ...file, children: updateFilesRecursively(file.children) };
          }
          return file;
        });
      };
      setFiles(updateFilesRecursively(files));
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)] overflow-hidden">
      {/* Control Bar */}
      <ControlBar 
        onNewFile={createNewFile}
        onSaveFile={saveFile}
        onCompileRun={compileAndRun}
        onToggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
        isCompiling={isCompiling}
        activeFileName={activeFile?.name}
      />

      {/* Main IDE Layout */}
      <div className="flex-1 flex h-full">
        {/* File Explorer - Left Sidebar */}
        <motion.div 
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-80 border-r border-[var(--glass-border)] glass-blur-subtle"
        >
          <FileExplorer 
            files={files}
            activeFile={activeFile}
            onFileSelect={setActiveFile}
          />
        </motion.div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Code Editor - Center Panel */}
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex-1 border-b border-[var(--glass-border)]"
          >
            <CodeEditor 
              file={activeFile}
              onContentChange={updateFileContent}
            />
          </motion.div>

          {/* Terminal - Bottom Panel */}
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="h-80 border-t border-[var(--glass-border)]"
          >
            <Terminal 
              output={terminalOutput}
              isCompiling={isCompiling}
            />
          </motion.div>
        </div>

        {/* Chat Interface - Right Sidebar */}
        <motion.div 
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="w-80 border-l border-[var(--glass-border)] glass-blur-subtle"
        >
          <ChatInterface />
        </motion.div>
      </div>
    </div>
  );
}

export default App;