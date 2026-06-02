import React, { useState } from 'react';
import { Mic, Search, Map as MapIcon, Navigation, Eye, User, Briefcase, ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserData } from '../types';

interface ThreeZoneHubProps {
  user: UserData;
}

export function ThreeZoneHub({ user }: ThreeZoneHubProps) {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [command, setCommand] = useState('');

  return (
    <div className="w-full h-full flex flex-col relative bg-nexus-bg text-nexus-text">
      {/* Middle Zone Map Background (Full Screen Behind) */}
      <div className="absolute inset-0 z-0 bg-[#0A0E1A] overflow-hidden">
        {/* Map grid simulation */}
        <div 
          className="absolute inset-[0] opacity-30 pointer-events-none" 
          style={{
            backgroundImage: `linear-gradient(rgba(0, 229, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.15) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            transform: 'perspective(1000px) rotateX(60deg) scale(2.5) translateY(-5%)',
            transformOrigin: 'center center'
          }}
        />
        
        {/* Map Pins */}
        <div className="absolute inset-0 max-w-3xl mx-auto pointer-events-none">
          {/* User Pin */}
          <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-nexus-cyan/20 border-2 border-nexus-cyan flex items-center justify-center relative shadow-[0_0_30px_rgba(0,229,255,0.4)] backdrop-blur-md">
              <User className="w-5 h-5 text-nexus-cyan relative z-10" />
              <div className="absolute inset-0 rounded-full border border-nexus-cyan animate-ping opacity-50" style={{ animationDuration: '3s' }} />
            </div>
            <div className="w-10 h-3 bg-nexus-cyan/20 rounded-[50%] blur-sm mt-2" />
          </div>

          {/* Job Pin */}
          <div className="absolute top-[35%] left-[30%] flex flex-col items-center opacity-80 pointer-events-auto cursor-pointer hover:scale-110 transition-transform">
            <div className="w-10 h-10 rounded-full bg-nexus-purple/20 border border-nexus-purple flex items-center justify-center backdrop-blur-md shadow-[0_0_15px_rgba(167,139,250,0.3)]">
              <Briefcase className="w-4 h-4 text-nexus-purple" />
            </div>
            <span className="text-[10px] font-medium mt-1 text-white/70">Task</span>
          </div>

          {/* Shop Pin */}
          <div className="absolute top-[65%] right-[25%] flex flex-col items-center opacity-80 pointer-events-auto cursor-pointer hover:scale-110 transition-transform">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 border border-yellow-500/50 flex items-center justify-center backdrop-blur-md shadow-[0_0_15px_rgba(234,179,8,0.3)]">
              <ShoppingBag className="w-4 h-4 text-yellow-500" />
            </div>
            <span className="text-[10px] font-medium mt-1 text-white/70">Shop</span>
          </div>
          
           {/* Friend Pin */}
           <div className="absolute top-[45%] right-[20%] flex flex-col items-center opacity-80 pointer-events-auto cursor-pointer hover:scale-110 transition-transform">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/30 flex items-center justify-center backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
            </div>
            <span className="text-[10px] font-medium mt-1 text-white/70">Xero</span>
          </div>
        </div>
      </div>

      {/* Main Flex Layout for the 3 Zones overlaying the map background */}
      <div className="relative z-10 w-full h-full flex flex-col pointer-events-none">
        
        {/* Top Zone (10%) */}
        <div className="h-[12%] min-h-[80px] w-full pt-safe flex items-end justify-center px-4 pb-2 pointer-events-auto">
          <div className="w-full max-w-2xl relative rounded-[999px] p-[1px] group cursor-text">
            {/* Animated border gradient */}
            <div className="absolute inset-0 rounded-[999px] bg-gradient-to-r from-nexus-cyan via-nexus-purple to-nexus-cyan opacity-40 group-hover:opacity-100 transition-opacity" style={{ backgroundSize: '200% auto', animation: 'gradient-shift 4s linear infinite' }} />
            
            <div 
              className="relative w-full h-12 bg-nexus-bg/80 backdrop-blur-xl rounded-[999px] flex items-center px-5 gap-3 cursor-text" 
              onClick={() => setIsOverlayOpen(true)}
            >
              <span className="text-nexus-cyan"><Search className="w-5 h-5" /></span>
              <input 
                readOnly
                placeholder="Ask HURS anything..." 
                className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 font-medium pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Middle Zone (80%) - Invisible flex wrapper to push the bottom bar down, containing camera controls */}
        <div className="flex-1 w-full relative pointer-events-none">
          {/* Camera Buttons (Top Right) */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 pointer-events-auto">
            <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-colors border-white/10" aria-label="Top-down view">
              <MapIcon className="w-4 h-4 text-white/70" />
            </button>
            <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-colors border-white/10" aria-label="Third-person view">
              <Navigation className="w-4 h-4 text-white/70" />
            </button>
            <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-white/10 transition-colors border-white/10" aria-label="First-person view">
              <Eye className="w-4 h-4 text-white/70" />
            </button>
          </div>
        </div>

        {/* Bottom Zone (10%) */}
        <div className="h-[12%] min-h-[90px] w-full pb-safe flex items-start justify-center px-4 pt-2 pointer-events-auto">
          <div className="w-full max-w-2xl relative rounded-[999px] focus-within:ring-2 focus-within:ring-nexus-cyan/50 transition-all">
            <div className="relative w-full h-14 bg-white/5 backdrop-blur-xl rounded-[999px] flex items-center px-5 gap-3 border border-white/10">
              <input 
                placeholder="Message HURS or anyone..." 
                className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 font-medium"
              />
              <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-nexus-cyan hover:text-nexus-bg transition-colors shrink-0">
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Overlay for Search / Tasks / HURS commands */}
      <AnimatePresence>
        {isOverlayOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute inset-0 z-50 bg-[#0A0E1A]/95 backdrop-blur-3xl flex flex-col pt-safe pb-safe"
          >
            <div className="px-4 py-4 flex items-center gap-4 border-b border-white/10 mt-2">
             <div className="relative flex-1 p-[1px] rounded-[999px] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-nexus-cyan to-nexus-purple opacity-50" />
                <div className="relative bg-nexus-bg rounded-[999px] px-4 py-3 flex items-center gap-3">
                  <span className="text-nexus-cyan"><Search className="w-5 h-5" /></span>
                  <input 
                    autoFocus
                    value={command}
                    onChange={e => setCommand(e.target.value)}
                    placeholder="Ask HURS anything..." 
                    className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 font-medium"
                  />
                </div>
              </div>
              <button 
                onClick={() => setIsOverlayOpen(false)}
                className="w-12 h-12 rounded-full glass-card border-none bg-white/5 flex items-center justify-center shrink-0 hover:bg-white/10 text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 hide-scrollbar max-w-2xl mx-auto w-full">
              <div className="space-y-3">
                <h3 className="text-xs font-medium text-white/40 uppercase tracking-widest px-2">Quick Commands</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Open Shop', 'Show Profile', 'Find Work Nearby', 'System Settings', 'Scan Biometrics', 'View Inventory'].map(cmd => (
                    <button key={cmd} className="glass-card p-4 flex flex-col gap-2 items-start hover:border-nexus-cyan/30 transition-colors border-white/5 text-left group">
                      <span className="text-sm font-medium text-white/90 group-hover:text-nexus-cyan transition-colors">{cmd}</span>
                      <span className="text-[10px] text-white/40">Say "{cmd.toLowerCase()}"</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6 border-nexus-cyan/20 bg-nexus-cyan/5 rounded-[24px]">
                 <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-nexus-cyan/20 flex items-center justify-center shrink-0 border border-nexus-cyan/30">
                       <span className="w-2.5 h-2.5 rounded-full bg-nexus-cyan shadow-[0_0_10px_rgba(0,229,255,0.8)] animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-base font-medium text-white mb-2">HURS is actively listening</h4>
                      <p className="text-sm text-white/60 leading-relaxed">
                        Speak or type any command. I can manage your tokens, alter your avatar's appearance, set waypoints on the world map, or connect you with local opportunities.
                      </p>
                    </div>
                 </div>
              </div>

              {/* Avatar Context placeholder in overlay */}
              <div className="glass-card p-4 flex items-center gap-4 mt-8 border-white/5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-nexus-purple/20 to-nexus-cyan/20 p-[1px]">
                  <div className="w-full h-full bg-nexus-card rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white/40" />
                  </div>
                </div>
                <div>
                  <div className="text-white font-medium">{user.firstName || 'Traveler'} {user.lastName}</div>
                  <div className="text-[10px] text-white/40 font-mono mt-0.5">@{user.gamertag || 'unknown'} â STATUS: ACTIVE</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
