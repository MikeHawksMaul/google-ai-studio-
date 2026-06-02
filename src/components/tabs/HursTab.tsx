import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mic, Send, Cpu } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'hurs';
  text: string;
}

export function HursTab() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'hurs',
      text: "I'm HURS, your universal protocol companion. I monitor your biometrics, track your opportunities, and manage your Life Tokens. What do you need right now?"
    }
  ]);
  const [input, setInput] = useState('');

  const suggestions = [
    "How am I doing today?",
    "Find me work nearby",
    "Plan my day"
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    
    // Fake HURS response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'hurs',
        text: "Analyzing your current metrics and location variables..."
      }]);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col h-[calc(100vh-100px)] w-full max-w-md mx-auto relative pt-10"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pb-4 border-b border-white/5">
        <div className="w-10 h-10 rounded-full bg-nexus-cyan/10 border border-nexus-cyan/30 flex items-center justify-center relative shadow-[0_0_15px_rgba(0,229,255,0.2)]">
          <Cpu className="w-5 h-5 text-nexus-cyan" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full shadow-[0_0_5px_rgba(74,222,128,1)]" />
        </div>
        <div>
          <h2 className="font-display font-medium text-lg tracking-wide text-white">HURS</h2>
          <p className="text-[10px] uppercase text-nexus-cyan tracking-widest font-mono">OS ONLINE</p>
        </div>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 hide-scrollbar">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] rounded-[16px] p-4 text-sm ${
                msg.sender === 'user' 
                  ? 'bg-nexus-cyan text-nexus-bg rounded-br-sm' 
                  : 'glass-card border-white/5 rounded-bl-sm text-white/90'
              }`}
            >
              <p className="leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-4 pb-4 flex gap-2 overflow-x-auto hide-scrollbar">
          {suggestions.map((text, i) => (
            <button
              key={i}
              onClick={() => setInput(text)}
              className="glass-card px-4 py-2 text-xs whitespace-nowrap rounded-full border-nexus-cyan/20 text-nexus-cyan hover:bg-nexus-cyan/10 transition-colors"
            >
              {text}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-4 pt-0">
        <div className="glass-card p-1.5 flex items-center gap-2 rounded-full backdrop-blur-xl bg-black/40 border-white/10 focus-within:border-nexus-cyan/50 transition-colors">
          <input
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-sm px-4 h-10 text-white placeholder:text-white/30"
            placeholder="Command HURS..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          {input.trim() ? (
            <button 
              onClick={handleSend}
              className="w-10 h-10 rounded-full bg-nexus-cyan flex items-center justify-center text-nexus-bg shrink-0 shadow-[0_0_10px_rgba(0,229,255,0.4)]"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          ) : (
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 shrink-0 hover:bg-white/10 transition-colors">
              <Mic className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
