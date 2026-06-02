import React from 'react';
import { motion } from 'motion/react';
import { UserData } from '../../types';
import { Activity, Heart, Bookmark, Settings, ShieldCheck, ChevronRight } from 'lucide-react';

interface ProfileTabProps {
  user: UserData;
}

export function ProfileTab({ user }: ProfileTabProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full w-full max-w-md mx-auto px-4 pt-12 pb-32 overflow-y-auto hide-scrollbar space-y-6"
    >
      {/* Header / Avatar */}
      <div className="flex flex-col items-center justify-center pt-4">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-nexus-cyan/20 to-nexus-purple/20 border border-white/10 p-1 mb-4 shadow-[0_0_30px_rgba(0,229,255,0.1)]">
          <div className="w-full h-full rounded-full bg-nexus-card overflow-hidden flex items-center justify-center">
             <span className="text-white/20 text-xs font-mono">AVATAR</span>
          </div>
        </div>
        <h1 className="text-2xl font-display font-medium text-white mb-1">
          {user.firstName} {user.lastName}
        </h1>
        <div className="flex items-center gap-2 text-nexus-cyan text-sm">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-mono">@{user.gamertag || 'traveler'}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="glass-card p-4 flex flex-col gap-1">
          <span className="text-[10px] text-white/40 uppercase tracking-widest">Height</span>
          <span className="text-xl font-display text-white">{user.height || '--'} <span className="text-sm text-white/50">cm</span></span>
        </div>
        <div className="glass-card p-4 flex flex-col gap-1">
          <span className="text-[10px] text-white/40 uppercase tracking-widest">Weight</span>
          <span className="text-xl font-display text-white">{user.weight || '--'} <span className="text-sm text-white/50">kg</span></span>
        </div>
      </div>

      {/* Biometrics Connections */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-white/60 uppercase tracking-widest mb-1 px-1">Biometrics Sync</h3>
        
        <div className="glass-card divide-y divide-white/5 overflow-hidden border-white/5">
          <div className="flex items-center justify-between p-4 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <Heart className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/90">Apple Health</p>
                <p className="text-xs text-green-400 font-mono mt-0.5">Connected</p>
              </div>
            </div>
            <div className="w-10 h-6 bg-green-400/20 rounded-full flex items-center p-0.5 border border-green-400/30">
               <div className="w-5 h-5 bg-green-400 rounded-full ml-auto shadow-[0_0_10px_rgba(74,222,128,0.6)]" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/70">Whoop</p>
                <p className="text-xs text-white/30 font-mono mt-0.5">Not connected</p>
              </div>
            </div>
            <div className="w-10 h-6 bg-white/5 rounded-full flex items-center p-0.5 border border-white/10">
               <div className="w-5 h-5 bg-white/20 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Utilities */}
      <div className="space-y-3 pt-2">
        <div className="glass-card divide-y divide-white/5 border-white/5 py-1">
          <button className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors">
             <div className="flex items-center gap-3">
                <Bookmark className="w-5 h-5 text-white/50" />
                <span className="text-sm text-white/90">Saved Experiences</span>
             </div>
             <ChevronRight className="w-5 h-5 text-white/20" />
          </button>
          
          <button className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors">
             <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-white/50" />
                <span className="text-sm text-white/90">System Settings</span>
             </div>
             <ChevronRight className="w-5 h-5 text-white/20" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
