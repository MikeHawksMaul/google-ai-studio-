import React from 'react';
import { motion } from 'motion/react';
import { Zap, Sparkles, Shirt, Box } from 'lucide-react';

export function ShopTab() {
  const categories = [
    { id: 'outfits', label: 'Outfits', icon: Shirt },
    { id: 'accessories', label: 'Accessories', icon: Box },
    { id: 'boosts', label: 'Boosts', icon: Zap },
    { id: 'cosmetics', label: 'Cosmetics', icon: Sparkles },
  ];

  const items = [
    { id: 1, name: 'Cyber Jacket v2', price: 850, type: 'Apparel', rarity: 'Rare', bg: 'from-orange-500/20' },
    { id: 2, name: 'Neon Kicks', price: 420, type: 'Footwear', rarity: 'Uncommon', bg: 'from-cyan-500/20' },
    { id: 3, name: '2x Token Boost', price: 150, type: 'Utility', rarity: 'Common', bg: 'from-purple-500/20' },
    { id: 4, name: 'Holo Visor', price: 1200, type: 'Headwear', rarity: 'Legendary', bg: 'from-yellow-500/20' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full w-full max-w-md mx-auto px-4 pt-12 pb-32 overflow-y-auto hide-scrollbar space-y-6"
    >
      <div className="flex flex-col gap-2 relative z-10">
        <h1 className="text-3xl font-display font-medium text-white tracking-tight">Market</h1>
        
        {/* Balance Card */}
        <div className="glass-card p-5 mt-2 bg-gradient-to-br from-nexus-card border-nexus-cyan/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-nexus-cyan/10 blur-[40px] rounded-full translate-x-1/2 -translate-y-1/2" />
          
          <div className="flex justify-between items-center relative z-10">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/50 mb-1">Current Balance</p>
              <div className="flex items-center gap-2 text-3xl font-display text-white">
                <Zap className="w-6 h-6 text-nexus-cyan fill-nexus-cyan" />
                1,240
              </div>
            </div>
            
            <button className="bg-nexus-cyan/10 text-nexus-cyan px-4 py-2 rounded-full text-xs font-medium border border-nexus-cyan/20 flex items-center gap-1 hover:bg-nexus-cyan/20 transition-colors">
              Get Tokens
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 pt-2 -mx-4 px-4 snap-x">
        {categories.map((cat) => (
          <button 
            key={cat.id}
            className="glass-card flex-shrink-0 w-[100px] h-[100px] flex flex-col items-center justify-center gap-2 border-white/5 hover:border-nexus-cyan/30 hover:bg-white/[0.05] transition-all snap-start"
          >
            <cat.icon className="w-6 h-6 text-white/60" />
            <span className="text-[11px] font-medium text-white/80">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Store Front */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-medium text-white/60 uppercase tracking-widest px-1">Featured Drops</h3>
        
        <div className="grid grid-cols-2 gap-4">
          {items.map((item) => (
            <div key={item.id} className="glass-card overflow-hidden flex flex-col border-white/5 group hover:border-nexus-cyan/30 transition-all cursor-pointer">
              <div className={`h-32 bg-gradient-to-br ${item.bg} to-transparent flex items-center justify-center p-4 relative`}>
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-[4px] bg-black/40 backdrop-blur-sm border border-white/10 text-[9px] uppercase tracking-wider text-white/70">
                  {item.rarity}
                </div>
                {/* Placeholder graphic */}
                <div className="w-16 h-16 opacity-50 bg-black/20 rounded-xl" />
              </div>
              <div className="p-3">
                <p className="text-[10px] text-white/40 uppercase mb-0.5">{item.type}</p>
                <h4 className="text-sm font-medium text-white/90 mb-3">{item.name}</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-nexus-cyan text-sm font-medium font-mono">
                    <Zap className="w-3.5 h-3.5 fill-nexus-cyan" />
                    {item.price}
                  </div>
                  <button className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-nexus-cyan group-hover:text-nexus-bg transition-colors">
                    <span className="text-lg leading-none -mt-0.5">+</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
