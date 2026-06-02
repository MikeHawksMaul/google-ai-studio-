import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserData } from '../../types';
import { Cloud, MapPin, Zap, ChevronRight, Play } from 'lucide-react';

interface HomeTabProps {
  user: UserData;
}

export function HomeTab({ user }: HomeTabProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex flex-col h-full w-full max-w-md mx-auto px-4 pt-12 pb-32 overflow-y-auto hide-scrollbar space-y-6"
    >
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-display font-medium text-white tracking-tight">
            Good evening,<br/>
            <span className="text-nexus-cyan">{user.firstName || 'Traveler'}</span>
          </h1>
        </div>
        <div className="flex flex-col items-end">
          <div className="glass-card px-3 py-1 flex items-center gap-1.5 rounded-full backdrop-blur-md bg-nexus-card/40 border-white/5">
            <Zap className="w-3.5 h-3.5 text-nexus-cyan fill-nexus-cyan/20" />
            <span className="text-sm font-mono font-medium text-white/90">1,240</span>
          </div>
          <span className="text-[10px] text-white/40 mt-1 mr-2 uppercase tracking-wider">Life Tokens</span>
        </div>
      </div>

      {/* Live Data Row */}
      <div className="flex gap-3">
        <div className="glass-card p-3 flex-1 flex flex-col justify-between aspect-[2/1]">
          <div className="flex justify-between items-start">
            <MapPin className="w-4 h-4 text-white/40" />
            <span className="text-xs font-medium text-white/60">LCO</span>
          </div>
          <span className="font-mono text-sm tracking-wide text-white/90">37.77° N, -122.42° W</span>
        </div>
        
        <div className="glass-card p-3 flex-1 flex flex-col justify-between aspect-[2/1]">
          <div className="flex justify-between items-start">
             <Cloud className="w-4 h-4 text-white/40" />
             <span className="text-xs font-medium text-white/60">SFO</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-xl font-display font-medium">16°</span>
            <span className="text-xs text-white/40">Clear</span>
          </div>
        </div>
      </div>

      {/* Avatar Card */}
      <div className="glass-card p-1 aspect-square relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-nexus-cyan/5 to-nexus-purple/5" />
        
        {/* Placeholder 3D container */}
        <div className="w-full h-full rounded-[16px] bg-black/40 flex items-center justify-center relative shadow-inner">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 bg-white/5 rounded-[40px] blur-xl" />
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-32 h-48 bg-white/10 rounded-[30px] border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] flex items-center justify-center"
          >
            <span className="text-white/20 text-xs tracking-widest font-mono rotate-90">AVATAR_RENDER</span>
          </motion.div>
        </div>

        {/* Floating overlay stats */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-xs">
          <div className="glass-card px-3 py-1.5 rounded-full flex items-center gap-2 border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
            <span className="font-mono tracking-wider text-white/80">SYNCED</span>
          </div>
          <div className="glass-card px-3 py-1.5 rounded-full border-white/5">
            <span className="font-mono text-white/80">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
          </div>
        </div>
      </div>

      {/* What's Next from HURS */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-nexus-cyan">
           <Cpu className="w-4 h-4" />
           <span className="font-medium tracking-wide">HURS Suggests</span>
        </div>
        
        <div className="space-y-2">
          <div className="glass-card p-4 flex items-center gap-4 group cursor-pointer hover:bg-white/[0.08] transition-colors">
             <div className="w-10 h-10 rounded-full bg-nexus-cyan/10 flex items-center justify-center text-nexus-cyan">
               <MapPin className="w-5 h-5" />
             </div>
             <div className="flex-1">
               <h4 className="text-sm font-medium">Gig nearby: Deliveries</h4>
               <p className="text-xs text-white/50 mt-0.5">2.4 miles away â $+80 / 2hrs</p>
             </div>
             <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
          </div>

          <div className="glass-card p-4 flex items-center gap-4 group cursor-pointer hover:bg-white/[0.08] transition-colors">
             <div className="w-10 h-10 rounded-full bg-nexus-purple/10 flex items-center justify-center text-nexus-purple">
               <Play className="w-5 h-5 ml-1" />
             </div>
             <div className="flex-1">
               <h4 className="text-sm font-medium">Listen: Daily Prime</h4>
               <p className="text-xs text-white/50 mt-0.5">10 min guided alignment</p>
             </div>
             <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
