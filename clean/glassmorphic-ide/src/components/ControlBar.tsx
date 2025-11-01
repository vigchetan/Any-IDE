import React from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Save, 
  Plus, 
  Sun, 
  Moon, 
  Settings, 
  FolderOpen,
  Cpu,
  Loader2
} from 'lucide-react';

interface ControlBarProps {
  onNewFile: () => void;
  onSaveFile: () => void;
  onCompileRun: () => void;
  onToggleTheme: () => void;
  isDarkMode: boolean;
  isCompiling: boolean;
  activeFileName?: string;
}

const ControlBar: React.FC<ControlBarProps> = ({
  onNewFile,
  onSaveFile,
  onCompileRun,
  onToggleTheme,
  isDarkMode,
  isCompiling,
  activeFileName
}) => {
  return (
    <div className="control-bar">
      {/* Left Section - Logo and File Info */}
      <div className="flex items-center gap-lg">
        <motion.div 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent-primary)] to-purple-600 flex items-center justify-center">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-display font-bold text-xl text-[var(--text-primary)]">
            Glassmorphic IDE
          </h1>
        </motion.div>
        
        {activeFileName && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-[var(--text-secondary)] text-sm"
          >
            <FolderOpen className="w-4 h-4" />
            <span>{activeFileName}</span>
          </motion.div>
        )}
      </div>

      {/* Center Section - Main Actions */}
      <div className="flex items-center gap-3">
        <motion.button
          className="control-button flex items-center gap-2"
          onClick={onNewFile}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New</span>
        </motion.button>

        <motion.button
          className="control-button flex items-center gap-2"
          onClick={onSaveFile}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Save className="w-4 h-4" />
          <span className="hidden sm:inline">Save</span>
        </motion.button>

        <motion.button
          className={`btn-primary flex items-center gap-2 px-4 py-3 ${isCompiling ? 'opacity-75 cursor-not-allowed' : ''}`}
          onClick={onCompileRun}
          disabled={isCompiling}
          whileHover={!isCompiling ? { scale: 1.05 } : {}}
          whileTap={!isCompiling ? { scale: 0.95 } : {}}
        >
          {isCompiling ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">
            {isCompiling ? 'Compiling...' : 'Compile & Run'}
          </span>
        </motion.button>
      </div>

      {/* Right Section - Settings and Theme */}
      <div className="flex items-center gap-3">
        <motion.button
          className="control-button p-3"
          onClick={onToggleTheme}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <motion.div
            initial={false}
            animate={{ rotate: isDarkMode ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-blue-400" />
            )}
          </motion.div>
        </motion.button>

        <motion.button
          className="control-button p-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default ControlBar;