# C99 AI IDE - Clean Standalone Version

This is a standalone, production-ready C99 AI IDE with glassmorphic design and real C99 compilation capabilities.

## Project Overview

A full-stack online IDE for C99 programming featuring:
- **Glassmorphic Design**: Award-winning glassmorphic + 3D spatial aesthetic
- **Real C99 Compilation**: Backend compilation via Supabase Edge Functions
- **Monaco Editor**: Professional code editing experience
- **Live Terminal Output**: Real-time compilation and execution results
- **AI Chat Interface**: Interactive chat UI for coding assistance
- **File Management**: File explorer with project organization

## Tech Stack

### Frontend
- React 18.3 + TypeScript
- Vite 6.0 (Build tool)
- Monaco Editor (Code editing)
- Tailwind CSS (Styling)
- Framer Motion (Animations)
- Three.js + React Three Fiber (3D effects)
- GSAP (Advanced animations)

### Backend
- Supabase Edge Functions (Deno runtime)
- Judge0 API (C99 compilation via RapidAPI)
- GCC 9.2.0 (Direct compilation option)

## Project Structure

```
clean/
├── glassmorphic-ide/          # Main IDE frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── CodeEditor.tsx    # Monaco editor wrapper
│   │   │   ├── FileExplorer.tsx  # File tree sidebar
│   │   │   ├── Terminal.tsx      # Output terminal
│   │   │   ├── ChatInterface.tsx # AI chat UI
│   │   │   └── ControlBar.tsx    # Top toolbar
│   │   ├── lib/               # Utilities
│   │   │   ├── supabase.ts       # Supabase client
│   │   │   └── utils.ts          # Helper functions
│   │   ├── App.tsx            # Main application
│   │   └── main.tsx           # Entry point
│   ├── public/                # Static assets
│   ├── package.json           # Dependencies
│   ├── vite.config.ts         # Vite configuration
│   ├── tailwind.config.js     # Tailwind configuration
│   └── tsconfig.json          # TypeScript configuration
│
└── supabase/                  # Backend functions
    └── functions/
        ├── c99-compiler-judge0/   # Judge0 API integration
        │   └── index.ts
        └── c99-compiler/          # Direct GCC compilation
            └── index.ts
```

## Getting Started

### Prerequisites
- Node.js 18+ or pnpm
- Supabase account (for backend deployment)

### Frontend Setup

1. Navigate to the IDE directory:
```bash
cd clean/glassmorphic-ide
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Create `.env` file with Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start development server:
```bash
pnpm dev
# or
npm run dev
```

5. Open browser at `http://localhost:5173`

### Backend Setup (Supabase Functions)

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link to your project:
```bash
supabase link --project-ref your-project-ref
```

4. Deploy the compilation function:
```bash
# Deploy Judge0 version (recommended - no server requirements)
supabase functions deploy c99-compiler-judge0

# OR Deploy GCC version (requires GCC on server)
supabase functions deploy c99-compiler
```

5. Update frontend `.env` with your Supabase URL and keys

## Building for Production

```bash
cd clean/glassmorphic-ide
pnpm build
# or
npm run build
```

Output will be in `dist/` directory.

## Features

### 1. File Explorer
- Create and manage C99 source files
- Folder organization
- File selection and navigation
- Glassmorphic sidebar design

### 2. Code Editor
- Monaco Editor with C syntax highlighting
- IntelliSense and auto-completion
- Real-time syntax validation
- Theme support (light/dark)

### 3. Compilation & Execution
- Real C99 compilation (GCC 9.2.0)
- Compiler flags: `-std=c99 -Wall -Wextra`
- Live compilation output
- Program execution with stdin support
- Error messages and debugging info

### 4. Terminal Output
- Real-time compilation status
- Formatted stdout/stderr output
- Execution time tracking
- Session ID tracking

### 5. AI Chat Interface
- Interactive chat UI
- Code assistance interface
- Glassmorphic design
- (Backend AI integration ready)

### 6. Control Bar
- New file creation
- Save file functionality
- Compile & Run button
- Theme toggle (light/dark)
- Active file indicator

## Backend Function Details

### c99-compiler-judge0
Uses Judge0 API for C99 compilation:
- Language: C (GCC 9.2.0)
- Base64 encoded submission
- Compiler options: `-Wall -Wextra -std=c99`
- Automatic fallback to mock results if API unavailable
- CORS enabled for frontend access

### c99-compiler
Direct GCC compilation on server:
- Requires GCC installed on Supabase edge function
- Creates temporary files for compilation
- 5-second execution timeout
- Automatic cleanup of temporary files
- Full stdin/stdout support

## Environment Variables

### Frontend (.env)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Backend (Supabase secrets)
```bash
# For Judge0 version
supabase secrets set RAPIDAPI_KEY=your_rapidapi_key

# No additional secrets needed for GCC version
```

## Key Dependencies

### Frontend
- `@monaco-editor/react`: Code editor
- `@supabase/supabase-js`: Backend integration
- `framer-motion`: Animations
- `@react-three/fiber`: 3D effects
- `tailwindcss`: Styling
- `lucide-react`: Icons

### Backend
- Deno runtime (built-in to Supabase)
- Judge0 API (external service)
- GCC (for direct compilation)

## Design System

The IDE uses a glassmorphic design system with:
- Glass blur effects (`backdrop-filter: blur()`)
- Subtle transparency layers
- 3D depth with shadows
- Smooth animations (60fps target)
- Light and dark theme support
- GPU-accelerated rendering

## Performance

- Initial load: < 2s
- Code compilation: 1-3s (depending on backend)
- Smooth 60fps animations
- Lazy loading of Monaco Editor
- Optimized build size with code splitting

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Compilation not working
- Verify Supabase function is deployed
- Check `.env` has correct Supabase credentials
- Ensure CORS is enabled in Supabase
- Check browser console for errors

### Editor not loading
- Clear browser cache
- Check Monaco Editor is installed: `pnpm list @monaco-editor/react`
- Verify Vite dev server is running

### Theme not persisting
- Check localStorage is enabled in browser
- Clear site data and reload

## License

This is a standalone project extracted from the Any-IDE repository.

## Credits

- Design: Glassmorphic + 3D spatial design system
- Compilation: Judge0 API / GCC compiler
- Editor: Monaco Editor by Microsoft
- Framework: React + Vite
