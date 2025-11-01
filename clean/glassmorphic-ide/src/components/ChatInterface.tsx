import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Bot, User, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Welcome to Glassmorphic IDE! I\'m here to help you with C programming. Ask me about syntax, debugging, or best practices.',
      timestamp: new Date()
    },
    {
      id: '2',
      type: 'assistant',
      content: 'Some things I can help with:\n• C syntax and semantics\n• Debugging common errors\n• Code optimization tips\n• Programming best practices',
      timestamp: new Date()
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    
    // Simulate assistant typing and response
    setIsTyping(true);
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'I understand your question. While I can provide general C programming guidance, for detailed code analysis and compilation results, please use the integrated C99 compiler in the terminal below. This chat interface is designed to help with learning and best practices.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="h-full flex flex-col glass-card">
      {/* Chat Header */}
      <motion.div 
        className="p-lg border-b border-[var(--glass-border)]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center"
            whileHover={{ scale: 1.1, rotateY: 15 }}
          >
            <MessageCircle className="w-5 h-5 text-purple-400" />
          </motion.div>
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">AI Assistant</h3>
            <p className="text-xs text-[var(--text-secondary)]">C Programming Helper</p>
          </div>
        </div>
        
        <div className="mt-4 h-px bg-gradient-to-r from-purple-400 to-transparent opacity-50" />
      </motion.div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-lg space-y-6">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <motion.div
                  className={`w-10 h-10 rounded-full glass-card flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' ? 'bg-[var(--accent-primary)]' : 'bg-purple-500/20'
                  }`}
                  whileHover={{ scale: 1.1 }}
                >
                  {message.type === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-purple-400" />
                  )}
                </motion.div>

                {/* Message Bubble */}
                <motion.div
                  className={`chat-bubble ${message.type === 'user' ? 'user' : 'assistant'}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line mb-3">
                    {message.content}
                  </p>
                  <p className={`text-xs opacity-70 ${
                    message.type === 'user' ? 'text-white/70' : 'text-[var(--text-secondary)]'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex justify-start"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center bg-purple-500/20">
                  <Bot className="w-5 h-5 text-purple-400" />
                </div>
                <div className="chat-bubble assistant">
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 bg-purple-400 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-purple-400 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 bg-purple-400 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <motion.div 
        className="p-lg border-t border-[var(--glass-border)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about C programming..."
              className="w-full px-4 py-3 glass-card border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] text-sm placeholder-[var(--text-secondary)]"
              disabled={isTyping}
            />
            <motion.div
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
              animate={{ opacity: inputValue ? 1 : 0.5 }}
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
            </motion.div>
          </div>
          
          <motion.button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className={`p-3 rounded-lg transition-all duration-200 ${
              inputValue.trim() && !isTyping
                ? 'btn-primary'
                : 'glass-card opacity-50 cursor-not-allowed'
            }`}
            whileHover={inputValue.trim() && !isTyping ? { scale: 1.05 } : {}}
            whileTap={inputValue.trim() && !isTyping ? { scale: 0.95 } : {}}
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
        
        <p className="text-xs text-[var(--text-secondary)] mt-3 text-center">
          Press Enter to send • General C programming guidance
        </p>
      </motion.div>
    </div>
  );
};

export default ChatInterface;