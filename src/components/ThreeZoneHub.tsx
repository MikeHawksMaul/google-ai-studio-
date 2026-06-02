import React, { useState, useEffect } from 'react';
import { Mic, ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import { UserData } from '../types';

interface ThreeZoneHubProps {
  user: UserData;
}

export function ThreeZoneHub({ user }: ThreeZoneHubProps) {
  const [bottomPlaceholder, setBottomPlaceholder] = useState('HURS is listening...');
  
  const handleEasterEgg = () => {
    setBottomPlaceholder('I see you.');
    setTimeout(() => {
      setBottomPlaceholder('HURS is listening...');
    }, 3000);
  };

  return (
    <div className="w-full h-full flex flex-col relative bg-nexus-bg text-nexus-text">
      
      {/* Middle Zone Map Background (Full Screen Behind) */}
      <div className="absolute inset-0 z-0 bg-[#0A0D14] overflow-hidden">
        {/* Abstract Stylized SVG World Map Placeholder / Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0D14] via-[#111625] to-[#0A0D14]" />
        
        {/* Subtle glowing grid for map vibe */}
        <div 
          className="absolute inset-[0] opacity-20 pointer-events-none" 
          style={{
            backgroundImage: `linear-gradient(rgba(0, 229, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            transform: 'perspective(1000px) rotateX(45deg) scale(2.5) translateY(-20%)',
            transformOrigin: 'center top'
          }}
        />

        {/* Floating Pin Markers (San Antonio Area pseudo-positions) */}
        <div className="absolute inset-0 max-w-3xl mx-auto pointer-events-none perspective-[1000px]">
          
          <MapPin top="45%" left="48%" label="Work" delay={0} />
          <MapPin top="38%" left="55%" label="Shop" delay={0.2} />
          <MapPin top="52%" left="60%" label="Community" delay={0.4} />
          <MapPin top="60%" left="45%" label="Coaches" delay={0.6} />
          <MapPin top="48%" left="35%" label="Events" delay={0.8} />

        </div>
      </div>

      {/* Foreground Zones Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between pointer-events-none">
        
        {/* Top Zone (~10%) */}
        <div className="w-full pt-safe flex items-end justify-center px-4 pb-4 pointer-events-auto shrink-0 mt-4 h-[10%] min-h-[70px]">
          <div className="w-full max-w-2xl relative">
            <div className="relative w-full h-12 bg-white/5 backdrop-blur-xl rounded-[999px] flex items-center px-2 gap-3 border border-white/10 shadow-lg">
              {/* Left side HURS avatar */}
              <button 
                onClick={handleEasterEgg}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-nexus-cyan to-nexus-purple flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-transform active:scale-95 cursor-pointer"
              >
                <div className="w-7 h-7 bg-nexus-bg rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-nexus-cyan animate-pulse shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
                </div>
              </button>
              
              <input 
                placeholder="Ask HURS anything..." 
                className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 font-sans text-sm"
              />
              
              {/* Right side Mic */}
              <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-white/50 hover:text-nexus-cyan transition-colors">
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Middle Zone Spacer (~75%) */}
        <div className="flex-1 w-full" />

        {/* Bottom Zone (~15%) */}
        <div className="w-full pb-safe flex flex-col items-center justify-end px-4 pointer-events-auto h-[15%] min-h-[140px] mb-4">
          <div className="w-full max-w-2xl flex flex-col gap-3">
            
            {/* Quick Action Chips */}
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1 px-1">
              {['Find work', 'Open shop', 'Today\'s plan'].map(action => (
                <button 
                  key={action}
                  className="px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/80 text-xs font-medium whitespace-nowrap hover:bg-white/10 hover:border-nexus-cyan/30 transition-all cursor-pointer"
                >
                  {action}
                </button>
              ))}
            </div>

            {/* Chat Bar */}
            <div className="relative w-full min-h-[56px] bg-white/5 backdrop-blur-xl rounded-[24px] flex items-end p-2 border border-white/10 shadow-2xl focus-within:border-nexus-cyan/40 transition-colors">
              <textarea 
                placeholder={bottomPlaceholder}
                className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 font-sans text-sm resize-none py-3 px-3 h-[44px] max-h-[120px]"
                rows={1}
              />
              <button className="w-10 h-10 rounded-full bg-nexus-cyan text-nexus-bg flex flex-col items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,229,255,0.3)] hover:scale-105 active:scale-95 transition-all outline-none">
                <ArrowUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Subcomponent for the Map Pins
function MapPin({ top, left, label, delay }: { top: string, left: string, label: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + delay, duration: 0.8 }}
      className="absolute flex flex-col items-center opacity-90 pointer-events-auto cursor-pointer group"
      style={{ top, left }}
    >
      <div className="w-4 h-4 rounded-full bg-nexus-cyan/80 flex items-center justify-center relative shadow-[0_0_15px_rgba(0,229,255,0.6)] group-hover:scale-125 transition-transform">
         <div className="absolute inset-0 rounded-full border border-nexus-cyan animate-ping opacity-70" style={{ animationDuration: '2s' }} />
         <div className="w-1.5 h-1.5 bg-white rounded-full z-10" />
      </div>
      <span className="text-[10px] font-medium mt-1 text-white pb-1 px-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {label}
      </span>
    </motion.div>
  );
}
