import React from 'react';
import { motion } from 'motion/react';
import { Map, MapPin, LocateFixed, Eye } from 'lucide-react';

export function MapTab() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full w-full relative bg-nexus-bg flex flex-col"
    >
      {/* Search Bar / Header */}
      <div className="absolute top-12 left-4 right-4 z-10 flex gap-2 max-w-md mx-auto w-[calc(100%-2rem)]">
        <div className="glass-card flex-1 px-4 py-3 flex items-center gap-3">
          <Map className="w-5 h-5 text-nexus-cyan" />
          <input 
            type="text" 
            placeholder="Search Earth-twin..."
            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-white/40"
          />
        </div>
        <button className="glass-card w-12 flex items-center justify-center hover:bg-white/10 transition-colors">
          <LocateFixed className="w-5 h-5 text-white/80" />
        </button>
      </div>

      {/* 3D Map Placeholder Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-nexus-bg via-[#0F172A] to-nexus-bg overflow-hidden flex items-center justify-center">
        {/* Simple grid to simulate a digital world */}
        <div 
          className="absolute inset-[0] opacity-20 pointer-events-none" 
          style={{
            backgroundImage: `linear-gradient(rgba(0, 229, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.2) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            transform: 'perspective(1000px) rotateX(60deg) scale(2)',
            transformOrigin: 'center center'
          }}
        />
        
        {/* Map elements placeholder */}
        <div className="w-full h-full relative max-w-3xl">
          {/* Main User Pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-nexus-cyan/20 border-2 border-nexus-cyan flex items-center justify-center relative overflow-hidden backdrop-blur-md shadow-[0_0_30px_rgba(0,229,255,0.4)]">
              <div className="w-2 h-2 bg-nexus-cyan rounded-full animate-ping" />
            </div>
            <div className="w-8 h-4 bg-nexus-cyan/20 rounded-[50%] blur-sm mt-1" />
          </div>

          {/* Other Pins */}
          <div className="absolute top-[30%] left-[20%] flex flex-col items-center opacity-70">
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md">
              <span className="text-[10px]">Job</span>
            </div>
          </div>

          <div className="absolute top-[60%] right-[25%] flex flex-col items-center opacity-70">
            <div className="w-8 h-8 rounded-full bg-nexus-purple/20 border border-nexus-purple flex items-center justify-center backdrop-blur-md">
              <span className="text-[10px]">User</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Menu */}
      <div className="absolute bottom-32 left-4 right-4 z-10 max-w-md mx-auto w-[calc(100%-2rem)] flex flex-col gap-3">
        <div className="flex gap-2 mb-2 overflow-x-auto hide-scrollbar pb-2">
          {['Gigs', 'Users', 'Places', 'Events'].map(filter => (
            <button key={filter} className="glass-card px-4 py-2 text-xs rounded-full whitespace-nowrap hover:bg-white/10 border-white/5">
              {filter}
            </button>
          ))}
        </div>
        
        <button className="glass-button-primary w-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.4)]">
          <Eye className="w-5 h-5" />
          Enter World
        </button>
      </div>
    </motion.div>
  );
}
