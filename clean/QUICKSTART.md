# C99 AI IDE - Quick Start Guide

Get the C99 AI IDE running in 5 minutes or less!

## Prerequisites
- Node.js 18+ or pnpm installed
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

### Step 1: Navigate to the IDE directory
```bash
cd clean/glassmorphic-ide
```

### Step 2: Install dependencies
```bash
pnpm install
```
*or use npm if you prefer:*
```bash
npm install
```

### Step 3: Start the development server
```bash
pnpm dev
```
*or:*
```bash
npm run dev
```

### Step 4: Open in browser
Open your browser and navigate to:
```
http://localhost:5173
```

## What You'll See

### The IDE Interface
- **Left Sidebar**: File Explorer with sample C files
- **Center Panel**: Monaco Code Editor with syntax highlighting
- **Bottom Panel**: Terminal for compilation output
- **Right Sidebar**: Chat Interface (AI assistance UI)
- **Top Bar**: Control buttons (New, Save, Compile & Run, Theme Toggle)

### Try It Out

1. **View Sample Code**: Click on `src/main.c` in the file explorer
2. **Edit Code**: Try modifying the Hello World program
3. **Compile & Run**: Click the "Compile & Run" button in the top bar
4. **See Output**: Watch the terminal display compilation and execution results
5. **Try Another File**: Open `examples/fibonacci.c` and run it

## Example: Your First Compilation

The default `main.c` contains:
```c
#include <stdio.h>

int main() {
    printf("Hello, World!\n");
    return 0;
}
```

Click "Compile & Run" to see:
```
Compiling main.c...

=== Compilation Results ===
✅ Compilation successful (C99)
Compiler output:

=== Execution Results ===
✅ Program executed successfully
Output:
Hello, World!

Session ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
===========================
```

## Features to Explore

### 1. Create New File
- Click "New File" in the top bar
- A new `untitled.c` file appears
- Write your C code
- Compile and run

### 2. Switch Themes
- Click the theme toggle button (sun/moon icon)
- Instantly switch between light and dark modes
- Preference is saved to localStorage

### 3. Try Different Programs
Explore the sample files:
- `src/main.c` - Hello World
- `src/utils.c` - Utility functions (factorial, power)
- `examples/fibonacci.c` - Fibonacci sequence

### 4. Test Compilation Errors
Try introducing an error:
```c
#include <stdio.h>

int main() {
    printf("Missing semicolon")  // Missing semicolon
    return 0;
}
```

See how the compiler reports the error in the terminal.

## Common Shortcuts

| Action | Keyboard Shortcut |
|--------|------------------|
| Save File | `Ctrl+S` (Coming soon) |
| New File | `Ctrl+N` (Coming soon) |
| Compile | `Ctrl+Enter` (Coming soon) |
| Toggle Theme | `Ctrl+T` (Coming soon) |

*Note: Keyboard shortcuts are planned features*

## Troubleshooting

### Port Already in Use
If port 5173 is taken:
```bash
pnpm dev --port 3000
```

### Dependencies Won't Install
1. Delete `node_modules` and `pnpm-lock.yaml`
2. Run `pnpm install` again

### Monaco Editor Not Loading
1. Clear browser cache
2. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Compilation Not Working
The default setup uses a demo Supabase backend. If it's unavailable:
1. You'll see mock compilation results (simulated)
2. For real compilation, see [SETUP.md](SETUP.md) to configure your own backend

## Next Steps

### For Local Development
- **Customize**: Edit components in `src/components/`
- **Style**: Modify `tailwind.config.js` for custom colors
- **Add Features**: Create new components and utilities

### For Production Use
1. **Read** [SETUP.md](SETUP.md) for complete backend setup
2. **Deploy** to Vercel, Netlify, or your preferred host
3. **Configure** your own Supabase project for reliability

### Learn More
- **README.md**: Full project documentation
- **SETUP.md**: Complete setup and deployment guide
- **PROJECT_STRUCTURE.md**: Detailed architecture documentation

## Sample Projects to Try

### 1. Simple Calculator
```c
#include <stdio.h>

int main() {
    float a = 10.5, b = 2.5;
    printf("Addition: %.2f\n", a + b);
    printf("Subtraction: %.2f\n", a - b);
    printf("Multiplication: %.2f\n", a * b);
    printf("Division: %.2f\n", a / b);
    return 0;
}
```

### 2. Array Operations
```c
#include <stdio.h>

int main() {
    int arr[] = {5, 2, 8, 1, 9};
    int n = 5;
    int sum = 0;

    for(int i = 0; i < n; i++) {
        sum += arr[i];
    }

    printf("Sum: %d\n", sum);
    printf("Average: %.2f\n", (float)sum / n);
    return 0;
}
```

### 3. String Manipulation
```c
#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "Hello, C99!";
    printf("String: %s\n", str);
    printf("Length: %zu\n", strlen(str));
    printf("First char: %c\n", str[0]);
    return 0;
}
```

## Tips for Best Experience

1. **Use Chrome/Edge** for best Monaco Editor performance
2. **Enable Hardware Acceleration** for smooth animations
3. **Keep Console Open** (F12) to see detailed logs
4. **Save Often** using the Save button
5. **Try Dark Mode** for reduced eye strain

## Known Limitations (Demo Mode)

- Compilation uses shared demo backend (may have rate limits)
- Files are not persisted (reload loses changes)
- No user authentication
- AI chat is UI only (not connected to AI service)
- No file upload/download yet

These limitations are removed when you set up your own backend (see SETUP.md).

## Getting Help

- **Issue**: Check browser console for errors
- **Logs**: Open DevTools > Console
- **Network**: Check DevTools > Network for API calls
- **Documentation**: Read SETUP.md and README.md

## What's Next?

After you're comfortable with the basics:

1. ✅ **Complete Setup**: Follow SETUP.md for full backend configuration
2. 🎨 **Customize**: Modify the glassmorphic design to your taste
3. 🚀 **Deploy**: Host on Vercel, Netlify, or your own server
4. 🤖 **Add AI**: Integrate OpenAI or Anthropic for code assistance
5. 👥 **Collaborate**: Add user accounts and file sharing
6. 📊 **Analytics**: Track usage and performance
7. 🧪 **Test**: Add automated tests for reliability

## Feedback & Contributions

Found a bug? Have a feature request? Want to contribute?
- Check the GitHub repository
- Open an issue or pull request
- Share your experience with others

---

**Enjoy coding with the C99 AI IDE! 🎉**

For detailed documentation, see:
- [README.md](README.md) - Full project overview
- [SETUP.md](SETUP.md) - Complete setup guide
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Architecture details
