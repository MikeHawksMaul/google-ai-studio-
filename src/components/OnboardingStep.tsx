import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { ChevronRight } from 'lucide-react';

interface StepProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onNext: () => void;
  nextDisabled?: boolean;
}

export function OnboardingStep({ title, subtitle, children, onNext, nextDisabled = false }: StepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col h-full w-full max-w-md mx-auto px-6 pt-12 pb-8"
    >
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-3xl md:text-4xl font-display font-medium mb-2 tracking-tight text-nexus-text">
          {title}
        </h2>
        {subtitle && (
          <p className="text-white/60 text-lg mb-10 font-sans">
            {subtitle}
          </p>
        )}
        
        <div className="w-full">
          {children}
        </div>
      </div>

      <div className="mt-auto pt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={nextDisabled}
          className={cn(
            "flex items-center justify-center w-14 h-14 rounded-full transition-all duration-300",
            nextDisabled 
              ? "bg-white/5 text-white/30 cursor-not-allowed" 
              : "bg-nexus-cyan text-nexus-bg shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)]"
          )}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </motion.div>
  );
}
