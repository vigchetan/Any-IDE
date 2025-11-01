import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Code, FileText, Zap } from 'lucide-react';

interface File {
  id: string;
  name: string;
  content: string;
  type: 'file' | 'folder';
  children?: File[];
}

interface CodeEditorProps {
  file: File | null;
  onContentChange: (content: string) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ file, onContentChange }) => {
  const editorRef = useRef<any>(null);
  const [isEditorReady, setIsEditorReady] = useState(false);

  function handleEditorDidMount(editor: any) {
    editorRef.current = editor;
    setIsEditorReady(true);

    // Configure editor theme
    editor.updateOptions({
      theme: document.documentElement.classList.contains('dark') ? 'vs-dark' : 'vs-light',
      fontSize: 14,
      fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, monospace",
      lineNumbers: 'on',
      minimap: { enabled: true },
      scrollBeyondLastLine: false,
      wordWrap: 'on',
      automaticLayout: true,
      suggestOnTriggerCharacters: true,
      acceptSuggestionOnEnter: 'on',
      tabCompletion: 'on',
      quickSuggestions: true,
      formatOnPaste: true,
      formatOnType: true,
    });
  }

  // Update theme when dark mode changes
  useEffect(() => {
    if (isEditorReady && editorRef.current) {
      const isDark = document.documentElement.classList.contains('dark');
      editorRef.current.updateOptions({
        theme: isDark ? 'vs-dark' : 'vs-light'
      });
    }
  }, [isEditorReady]);

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      onContentChange(value);
    }
  };

  if (!file) {
    return (
      <div className="h-full flex items-center justify-center glass-card m-sm">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="w-20 h-20 mx-auto mb-6 rounded-full glass-card flex items-center justify-center"
            whileHover={{ 
              scale: 1.1,
              rotateY: 15,
              transition: { duration: 0.3 }
            }}
          >
            <Code className="w-10 h-10 text-[var(--accent-primary)]" />
          </motion.div>
          <h3 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-4">
            Welcome to Glassmorphic IDE
          </h3>
          <p className="text-[var(--text-secondary)] max-w-md mb-6">
            Select a file from the explorer to start coding, or create a new C file to begin your project.
          </p>
          <motion.div 
            className="flex justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span>C99 Standard</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <FileText className="w-4 h-4 text-green-400" />
              <span>Syntax Highlighting</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Editor Header */}
      <motion.div 
        className="flex items-center justify-between p-lg border-b border-[var(--glass-border)] glass-blur-subtle"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            className="w-10 h-10 rounded-lg glass-card flex items-center justify-center"
            whileHover={{ scale: 1.1, rotateY: 15 }}
          >
            <FileText className="w-5 h-5 text-green-400" />
          </motion.div>
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">{file.name}</h3>
            <p className="text-xs text-[var(--text-secondary)]">C99 Source File</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <motion.div 
            className="px-4 py-2 rounded-full glass-card text-sm font-medium"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-[var(--accent-primary)]">●</span>
            <span className="ml-2 text-[var(--text-secondary)]">C99</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Monaco Editor */}
      <motion.div 
        className="flex-1 monaco-editor-glass"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Editor
          height="100%"
          language="c"
          value={file.content}
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          options={{
            theme: document.documentElement.classList.contains('dark') ? 'vs-dark' : 'vs-light',
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, monospace",
            lineNumbers: 'on',
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            automaticLayout: true,
            suggestOnTriggerCharacters: true,
            acceptSuggestionOnEnter: 'on',
            tabCompletion: 'on',
            quickSuggestions: true,
            formatOnPaste: true,
            formatOnType: true,
            renderWhitespace: 'selection',
            bracketPairColorization: {
              enabled: true
            },
            guides: {
              bracketPairs: true,
              indentation: true
            }
          }}
        />
      </motion.div>
      
      {/* Status Bar */}
      <motion.div 
        className="flex items-center justify-between px-lg py-3 border-t border-[var(--glass-border)] glass-blur-subtle"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-6 text-sm text-[var(--text-secondary)]">
          <span>Lines: {file.content.split('\n').length}</span>
          <span>Characters: {file.content.length}</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
          <span>UTF-8</span>
          <span>•</span>
          <span>C99</span>
        </div>
      </motion.div>
    </div>
  );
};

export default CodeEditor;