# C99 AI IDE Project Structure

This document describes the complete structure of the C99 AI IDE project.

## Directory Overview

```
clean/
├── README.md                      # Main project documentation
├── SETUP.md                       # Complete setup guide
├── PROJECT_STRUCTURE.md           # This file
│
├── glassmorphic-ide/              # Frontend IDE Application
│   ├── src/                       # Source code
│   │   ├── components/            # React components
│   │   │   ├── ChatInterface.tsx  # AI chat sidebar
│   │   │   ├── CodeEditor.tsx     # Monaco editor wrapper
│   │   │   ├── ControlBar.tsx     # Top toolbar
│   │   │   ├── ErrorBoundary.tsx  # Error handling
│   │   │   ├── FileExplorer.tsx   # File tree sidebar
│   │   │   └── Terminal.tsx       # Output terminal
│   │   │
│   │   ├── hooks/                 # Custom React hooks
│   │   │   └── use-mobile.tsx     # Mobile detection
│   │   │
│   │   ├── lib/                   # Utility libraries
│   │   │   ├── supabase.ts        # Supabase client
│   │   │   └── utils.ts           # Helper functions
│   │   │
│   │   ├── App.css                # Application styles
│   │   ├── App.tsx                # Main app component
│   │   ├── index.css              # Global styles
│   │   ├── main.tsx               # App entry point
│   │   └── vite-env.d.ts          # Vite type definitions
│   │
│   ├── public/                    # Static assets
│   │   └── use.txt                # Placeholder file
│   │
│   ├── .env                       # Environment variables (with working credentials)
│   ├── .env.example               # Environment template
│   ├── .gitignore                 # Git ignore rules
│   ├── .npmrc                     # npm configuration
│   ├── components.json            # shadcn/ui config
│   ├── eslint.config.js           # ESLint configuration
│   ├── index.html                 # HTML entry point
│   ├── package.json               # Dependencies & scripts
│   ├── pnpm-lock.yaml             # Lock file
│   ├── postcss.config.js          # PostCSS configuration
│   ├── README.md                  # Frontend readme
│   ├── tailwind.config.js         # Tailwind CSS config
│   ├── tsconfig.app.json          # App TypeScript config
│   ├── tsconfig.json              # Base TypeScript config
│   ├── tsconfig.node.json         # Node TypeScript config
│   └── vite.config.ts             # Vite build config
│
└── supabase/                      # Backend Functions
    └── functions/
        ├── c99-compiler/          # GCC-based compilation
        │   └── index.ts           # Direct GCC compilation
        │
        └── c99-compiler-judge0/   # Judge0 API compilation (recommended)
            └── index.ts           # Judge0 integration
```

## Component Descriptions

### Frontend Components

#### 1. **App.tsx** (Main Application)
- **Purpose**: Root component orchestrating the entire IDE
- **State Management**:
  - File system management
  - Active file tracking
  - Theme state (light/dark)
  - Terminal output
  - Compilation status
- **Key Functions**:
  - `createNewFile()`: Create new C files
  - `saveFile()`: Save file changes
  - `compileAndRun()`: Compile and execute code
  - `updateFileContent()`: Update editor content
  - `toggleTheme()`: Switch between themes
- **Dependencies**: All child components, Supabase client, Framer Motion

#### 2. **CodeEditor.tsx** (Monaco Editor)
- **Purpose**: Provide code editing capabilities
- **Features**:
  - Syntax highlighting for C99
  - Auto-completion
  - Line numbers
  - Bracket matching
  - Error highlighting
- **Monaco Configuration**:
  - Language: C
  - Theme: vs-dark / vs-light
  - Options: minimap, folding, word wrap
- **Props**:
  - `file`: Current file to edit
  - `onContentChange`: Callback for content updates

#### 3. **FileExplorer.tsx** (File Tree)
- **Purpose**: Display and manage project files
- **Features**:
  - Hierarchical folder structure
  - File selection
  - Visual active file indicator
  - Glassmorphic styling
- **Data Structure**: Recursive tree of File objects
- **Props**:
  - `files`: Array of file/folder objects
  - `activeFile`: Currently selected file
  - `onFileSelect`: Callback for file selection

#### 4. **Terminal.tsx** (Output Panel)
- **Purpose**: Display compilation and execution results
- **Features**:
  - Scrollable output
  - Formatted compilation messages
  - Color-coded success/error messages
  - Session tracking
  - Loading state during compilation
- **Props**:
  - `output`: Terminal text content
  - `isCompiling`: Compilation status flag

#### 5. **ChatInterface.tsx** (AI Chat)
- **Purpose**: Provide AI assistance interface
- **Features**:
  - Message display
  - User input field
  - Glassmorphic styling
  - Message history
- **Future Enhancements**:
  - OpenAI/Anthropic integration
  - Code suggestions
  - Error explanation
- **Props**: None (self-contained)

#### 6. **ControlBar.tsx** (Toolbar)
- **Purpose**: Main action bar with common controls
- **Buttons**:
  - New File: Create empty C file
  - Save: Save current file
  - Compile & Run: Execute compilation
  - Theme Toggle: Switch light/dark mode
- **Status Indicators**:
  - Active file name
  - Compilation loading state
  - Theme indicator
- **Props**:
  - `onNewFile`: New file callback
  - `onSaveFile`: Save callback
  - `onCompileRun`: Compile callback
  - `onToggleTheme`: Theme toggle callback
  - `isDarkMode`: Current theme state
  - `isCompiling`: Compilation state
  - `activeFileName`: Current file name

#### 7. **ErrorBoundary.tsx** (Error Handler)
- **Purpose**: Catch and display React errors gracefully
- **Features**:
  - Error catching
  - Error message display
  - Reset functionality
  - Prevents full app crashes

### Utility Libraries

#### lib/supabase.ts
- **Purpose**: Supabase client configuration
- **Exports**:
  - `supabase`: Configured Supabase client
  - `isSupabaseConfigured()`: Check if credentials exist
- **Environment Variables**:
  - `VITE_SUPABASE_URL`: Project URL
  - `VITE_SUPABASE_ANON_KEY`: Anonymous key

#### lib/utils.ts
- **Purpose**: Helper utilities
- **Exports**:
  - `cn()`: Class name merger (clsx + tailwind-merge)
- **Usage**: Conditional Tailwind classes

### Backend Functions

#### c99-compiler-judge0/index.ts
- **Purpose**: C99 compilation via Judge0 API
- **API**: RapidAPI Judge0
- **Process**:
  1. Receive C code from frontend
  2. Validate code length (max 10,000 chars)
  3. Base64 encode source code
  4. Submit to Judge0 API
  5. Parse results (compilation + execution)
  6. Return formatted response
- **Fallback**: Mock results if API unavailable
- **Compiler Options**: `-Wall -Wextra -std=c99`
- **Language ID**: 50 (C GCC 9.2.0)
- **CORS**: Enabled for all origins
- **Error Handling**: Comprehensive try-catch with fallbacks

#### c99-compiler/index.ts
- **Purpose**: Direct GCC compilation on server
- **Requirements**: GCC installed on Supabase edge function
- **Process**:
  1. Receive C code from frontend
  2. Write to temporary file (`/tmp/source_<uuid>.c`)
  3. Compile with GCC
  4. Execute compiled binary
  5. Capture stdout/stderr
  6. Clean up temporary files
  7. Return results
- **Security**:
  - 5-second execution timeout
  - Temporary file isolation
  - Automatic cleanup
- **Compiler Flags**: `-std=c99 -Wall -Wextra`
- **CORS**: Enabled for all origins

## Data Flow

### Compilation Flow

```
User clicks "Compile & Run"
    ↓
App.tsx: compileAndRun()
    ↓
Supabase client invokes function
    ↓
Backend (c99-compiler-judge0 or c99-compiler)
    ↓
Judge0 API or GCC
    ↓
Compilation results
    ↓
Backend formats response
    ↓
Frontend receives results
    ↓
Terminal.tsx displays output
```

### File Management Flow

```
User selects file in FileExplorer
    ↓
App.tsx: setActiveFile()
    ↓
CodeEditor receives new file prop
    ↓
Monaco Editor loads content
    ↓
User edits code
    ↓
CodeEditor: onContentChange()
    ↓
App.tsx: updateFileContent()
    ↓
File state updated
```

## Configuration Files

### package.json
- **Scripts**:
  - `dev`: Start Vite dev server
  - `build`: Build for production
  - `lint`: Run ESLint
  - `preview`: Preview production build
- **Key Dependencies**:
  - React 18.3.1
  - TypeScript 5.6.2
  - Vite 6.0.1
  - Monaco Editor 4.7.0
  - Supabase JS 2.78.0
  - Tailwind CSS 3.4.16
  - Framer Motion 12.23.24

### vite.config.ts
- **Plugins**: React plugin
- **Build Options**: Target modern browsers
- **Dev Server**: Hot module replacement

### tailwind.config.js
- **Content**: Scan src/**/*.tsx
- **Theme**: Custom glassmorphic colors
- **Plugins**: tailwindcss-animate

### tsconfig.json
- **Target**: ES2020
- **Module**: ESNext
- **JSX**: React JSX
- **Strict Mode**: Enabled

## Environment Variables

### Required for Frontend
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Optional for Backend
```env
RAPIDAPI_KEY=your_rapidapi_key  # Only for Judge0 (optional)
```

## Build Output

### Development
- Hot module replacement
- Source maps
- Fast refresh
- Port: 5173

### Production
- Minified JavaScript
- Optimized CSS
- Code splitting
- Gzip compression
- Output: `dist/` directory

## Browser APIs Used

- **localStorage**: Theme persistence, file caching
- **fetch**: API calls to Supabase
- **WebGL**: Three.js 3D effects (optional)
- **ResizeObserver**: Responsive panels
- **IntersectionObserver**: Lazy loading

## Performance Optimizations

1. **Code Splitting**: Monaco Editor lazy loaded
2. **Memoization**: React.memo on heavy components
3. **Virtual Scrolling**: For large terminal output
4. **Debouncing**: Editor change events
5. **Asset Optimization**: Image compression, lazy loading

## Security Features

1. **Input Validation**: Code length limits
2. **Execution Timeout**: 5-second max
3. **Temporary Files**: Isolated compilation environment
4. **CORS Headers**: Controlled access
5. **Environment Variables**: Secrets management
6. **No Eval**: No dynamic code execution in frontend

## Future Enhancements

1. **User Authentication**: Supabase Auth
2. **File Persistence**: Database storage
3. **Real-time Collaboration**: Supabase Realtime
4. **More Languages**: Python, JavaScript, Rust
5. **AI Integration**: OpenAI/Anthropic API
6. **Debugging**: GDB integration
7. **Version Control**: Git integration
8. **Syntax Themes**: More Monaco themes
9. **Extensions**: Plugin system
10. **Mobile Support**: Touch-optimized UI

## Testing Strategy

### Unit Tests (Future)
- Component rendering
- Utility functions
- State management

### Integration Tests (Future)
- Compilation flow
- File operations
- Theme switching

### E2E Tests (Future)
- Complete user workflows
- Cross-browser testing

## Deployment Checklist

- [ ] Build passes (`pnpm run build`)
- [ ] Environment variables configured
- [ ] Supabase functions deployed
- [ ] CORS configured correctly
- [ ] Domain configured (if custom)
- [ ] SSL certificate active
- [ ] Performance testing done
- [ ] Error tracking setup (optional)
- [ ] Analytics configured (optional)

## Monitoring & Debugging

### Frontend
- React DevTools
- Browser console
- Network tab (API calls)
- localStorage inspection

### Backend
- Supabase function logs
- Error tracking
- API response times
- Rate limit monitoring

## Resources

- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/
- **Monaco Editor**: https://microsoft.github.io/monaco-editor/
- **Supabase**: https://supabase.com/docs
- **Judge0**: https://ce.judge0.com/
- **Tailwind CSS**: https://tailwindcss.com/
- **TypeScript**: https://www.typescriptlang.org/

---

Last Updated: 2025-11-01
