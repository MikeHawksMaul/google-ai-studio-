import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserData } from '../types';
import { Sparkles } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (data: UserData) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [colors, setColors] = useState({ c1: '#00E5FF', c2: '#A78BFA', c3: '#FF0055' });
  
  useEffect(() => {
    const randomize = () => {
      const getHex = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
      setColors({ c1: getHex(), c2: getHex(), c3: getHex() });
    };
    randomize();
    const iv = setInterval(randomize, 6000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="h-screen w-full bg-nexus-bg flex flex-col overflow-hidden relative">
      {/* Background ambient glow */}
      <motion.div 
        animate={{ background: `radial-gradient(circle at 100% 0%, ${colors.c1}25 0%, transparent 50%)` }}
        transition={{ duration: 6, ease: "linear" }}
        className="absolute top-0 right-0 w-[800px] h-[800px] -translate-y-1/3 translate-x-1/3 pointer-events-none blur-[120px]" 
      />
      <motion.div 
        animate={{ background: `radial-gradient(circle at 0% 100%, ${colors.c2}25 0%, transparent 50%)` }}
        transition={{ duration: 6, ease: "linear" }}
        className="absolute bottom-0 left-0 w-[600px] h-[600px] translate-y-1/3 -translate-x-1/3 pointer-events-none blur-[120px]" 
      />
      <motion.div 
        animate={{ background: `radial-gradient(circle at 50% 50%, ${colors.c3}15 0%, transparent 60%)` }}
        transition={{ duration: 6, ease: "linear" }}
        className="absolute top-1/2 left-1/2 w-[1000px] h-[1000px] -translate-y-1/2 -translate-x-1/2 pointer-events-none blur-[150px]" 
      />
      
      <AnimatePresence mode="wait">
        <motion.div
          key="welcome"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col h-full w-full max-w-md mx-auto px-6 py-12 relative z-10"
        >
          <div className="flex-1 flex flex-col justify-center items-center text-center">
            {/* Logo Placeholder */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-nexus-cyan to-nexus-purple p-[2px] mb-8 shadow-[0_0_50px_rgba(0,229,255,0.3)]">
              <div className="w-full h-full bg-nexus-bg rounded-xl flex items-center justify-center">
                <span className="text-2xl font-display font-bold bg-gradient-to-r from-nexus-cyan to-nexus-purple bg-clip-text text-transparent">PE</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display font-medium mb-4 tracking-tight text-white">
              PE-Nexus
            </h1>
            <p className="text-white/60 text-lg mb-12 font-sans max-w-[240px]">
              PE-Nexus is where every body grows.
            </p>
            
            <button
              onClick={() => onComplete({
                firstName: 'Traveler',
                gamertag: 'traveler'
              })}
              className="glass-button-primary w-full flex items-center justify-center gap-2 max-w-[280px]"
            >
              <Sparkles className="w-5 h-5" />
              Enter PE-Nexus
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
