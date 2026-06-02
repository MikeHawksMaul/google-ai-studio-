import React from 'react';
import { Home, Map as MapIcon, Cpu, User, ShoppingBag } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const tabs: { id: Tab; icon: React.FC<any>; label: string }[] = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'map', icon: MapIcon, label: 'Map' },
    { id: 'hurs', icon: Cpu, label: 'HURS' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'shop', icon: ShoppingBag, label: 'Shop' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full pb-safe pt-2 px-4 shadow-[0_-10px_40px_rgba(10,14,26,0.8)] z-50">
      <div className="glass-nav rounded-[24px] mb-4 mx-auto max-w-md px-2 py-2 flex items-center justify-between relative overflow-hidden">
        {/* Nav background indicator */}
        <div 
          className="absolute inset-y-2 w-16 bg-white/10 rounded-[18px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            left: `calc(${tabs.findIndex(t => t.id === currentTab) * 20}% + 8px)`,
            transform: 'translateX(5%)'
          }}
        />
        
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative z-10 flex flex-col items-center justify-center w-16 h-14"
            >
              <Icon 
                className={`w-6 h-6 transition-all duration-300 ${
                  isActive 
                    ? 'text-nexus-cyan drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]' 
                    : 'text-white/40 group-hover:text-white/70'
                }`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-[10px] mt-1 font-medium transition-all duration-300 ${
                isActive ? 'text-nexus-cyan' : 'text-transparent'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
