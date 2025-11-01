import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Folder, 
  FolderOpen, 
  FileText, 
  ChevronRight, 
  ChevronDown 
} from 'lucide-react';

interface File {
  id: string;
  name: string;
  content: string;
  type: 'file' | 'folder';
  children?: File[];
}

interface FileExplorerProps {
  files: File[];
  activeFile: File | null;
  onFileSelect: (file: File) => void;
}

interface FileItemProps {
  file: File;
  level: number;
  activeFile: File | null;
  onFileSelect: (file: File) => void;
}

const FileItem: React.FC<FileItemProps> = ({ file, level, activeFile, onFileSelect }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const isActive = activeFile?.id === file.id;
  const paddingLeft = level * 24 + 20;

  const handleClick = () => {
    if (file.type === 'folder') {
      setIsExpanded(!isExpanded);
    } else {
      onFileSelect(file);
    }
  };

  return (
    <div>
      <motion.div
        className={`file-item ${isActive ? 'bg-[var(--glass-overlay)]' : ''}`}
        style={{ paddingLeft }}
        onClick={handleClick}
        whileHover={{ 
          x: 4,
          backgroundColor: 'var(--glass-overlay)',
          transition: { duration: 0.2 }
        }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-3 flex-1">
          {file.type === 'folder' && (
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
            </motion.div>
          )}
          
          {file.type === 'folder' ? (
            isExpanded ? (
              <FolderOpen className="w-5 h-5 text-blue-400" />
            ) : (
              <Folder className="w-5 h-5 text-blue-400" />
            )
          ) : (
            <FileText className="w-5 h-5 text-green-400" />
          )}
          
          <span className={`text-sm ${isActive ? 'font-medium text-[var(--accent-primary)]' : 'text-[var(--text-primary)]'}`}>
            {file.name}
          </span>
        </div>
        
        {isActive && (
          <motion.div
            layoutId="activeIndicator"
            className="w-1 h-full bg-[var(--accent-primary)] rounded-l-sm"
            initial={false}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        )}
      </motion.div>

      <AnimatePresence>
        {file.type === 'folder' && isExpanded && file.children && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {file.children.map((child) => (
              <FileItem
                key={child.id}
                file={child}
                level={level + 1}
                activeFile={activeFile}
                onFileSelect={onFileSelect}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FileExplorer: React.FC<FileExplorerProps> = ({ files, activeFile, onFileSelect }) => {
  return (
    <div className="file-tree h-full">
      <motion.div 
        className="p-lg border-b border-[var(--glass-border)]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="font-display font-semibold text-lg text-[var(--text-primary)] mb-3">
          File Explorer
        </h2>
        <div className="h-px bg-gradient-to-r from-[var(--accent-primary)] to-transparent opacity-50" />
      </motion.div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, staggerChildren: 0.1 }}
        >
          {files.map((file) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <FileItem
                file={file}
                level={0}
                activeFile={activeFile}
                onFileSelect={onFileSelect}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* 3D Depth Indicator */}
      <div className="absolute bottom-4 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[var(--glass-border)] to-transparent opacity-30" />
    </div>
  );
};

export default FileExplorer;