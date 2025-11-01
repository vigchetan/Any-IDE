import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Play, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

interface TerminalProps {
  output: string;
  isCompiling: boolean;
}

const Terminal: React.FC<TerminalProps> = ({ output, isCompiling }) => {
  const outputRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new output arrives
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  const formatOutput = (text: string) => {
    return text.split('\n').map((line, index) => {
      let className = 'terminal-line';
      let icon = null;

      // Apply different styles based on content
      if (line.includes('✅')) {
        className += ' text-green-400';
        icon = <CheckCircle className="w-3 h-3 mr-2 flex-shrink-0" />;
      } else if (line.includes('❌')) {
        className += ' text-red-400';
        icon = <AlertCircle className="w-3 h-3 mr-2 flex-shrink-0" />;
      } else if (line.includes('Compiling')) {
        className += ' text-blue-400';
        icon = <Play className="w-3 h-3 mr-2 flex-shrink-0" />;
      } else if (line.includes('===')) {
        className += ' text-yellow-400 font-semibold';
      } else if (line.includes('Output:') || line.includes('Error:')) {
        className += ' text-cyan-400 font-medium';
      } else if (line.includes('Session ID:')) {
        className += ' text-purple-400 text-xs';
      } else {
        className += ' text-green-300';
      }

      return (
        <motion.div
          key={index}
          className={className}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: index * 0.02 }}
        >
          <div className="flex items-start">
            {icon}
            <span className="font-mono text-sm leading-relaxed whitespace-pre-wrap">
              {line}
            </span>
          </div>
        </motion.div>
      );
    });
  };

  return (
    <div className="h-full flex flex-col terminal">
      {/* Terminal Header */}
      <motion.div 
        className="flex items-center justify-between p-lg border-b border-[var(--glass-border)]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            className="w-10 h-10 rounded-lg glass-card flex items-center justify-center"
            whileHover={{ scale: 1.1, rotateY: 15 }}
          >
            <TerminalIcon className="w-5 h-5 text-green-400" />
          </motion.div>
          <div>
            <h3 className="font-semibold text-green-400">Terminal</h3>
            <p className="text-xs text-green-300/70">C99 Compiler Output</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {isCompiling && (
            <motion.div 
              className="flex items-center gap-3 px-4 py-2 rounded-full glass-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
              <span className="text-sm text-blue-400 font-medium">Compiling...</span>
            </motion.div>
          )}
          
          {/* Terminal Status Dots */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400/70"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400/70"></div>
            <div className="w-3 h-3 rounded-full bg-green-400/70"></div>
          </div>
        </div>
      </motion.div>

      {/* Terminal Output */}
      <div 
        ref={outputRef}
        className="flex-1 p-md overflow-y-auto custom-scrollbar bg-black/20"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {/* Terminal Prompt */}
          <motion.div 
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-green-400 font-mono text-sm">$</span>
            <span className="text-green-300 font-mono text-sm">glassmorphic-ide</span>
            <motion.div
              className="w-2 h-4 bg-green-400 ml-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.div>

          {/* Output Content */}
          <div className="space-y-2">
            {formatOutput(output)}
          </div>
          
          {/* Loading Animation for Compilation */}
          {isCompiling && (
            <motion.div
              className="flex items-center gap-3 mt-6 text-blue-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 className="w-5 h-5" />
              </motion.div>
              <span className="font-mono text-sm">Processing C99 compilation...</span>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Terminal Footer */}
      <motion.div 
        className="flex items-center justify-between px-lg py-3 border-t border-[var(--glass-border)] bg-black/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-6 text-sm text-green-300/70">
          <span>Ready</span>
          <span>•</span>
          <span>C99 Compiler</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-green-300/70">
          <span>Lines: {output.split('\n').length}</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Terminal;