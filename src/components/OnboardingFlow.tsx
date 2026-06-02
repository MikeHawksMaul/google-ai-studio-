import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserData } from '../types';
import { OnboardingStep } from './OnboardingStep';
import { Sparkles, User } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (data: UserData) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<UserData>({});

  const updateData = (updates: Partial<UserData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const next = () => setStep((s) => s + 1);

  const steps = [
    // Step 0: Welcome / Sign up
    <OnboardingStep
      key="welcome"
      title="Access PE-Nexus."
      subtitle="Enter your credentials to begin."
      onNext={next}
      nextDisabled={!data.email || !data.password}
    >
      <div className="space-y-4">
        <input
          type="email"
          placeholder="Email address"
          className="glass-input"
          value={data.email || ''}
          onChange={(e) => updateData({ email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Passcode"
          className="glass-input"
          value={data.password || ''}
          onChange={(e) => updateData({ password: e.target.value })}
        />
      </div>
    </OnboardingStep>,
    // Step 1: Name
    <OnboardingStep
      key="name"
      title="What is your name?"
      subtitle="For our records."
      onNext={next}
      nextDisabled={!data.firstName || !data.lastName}
    >
      <div className="space-y-4">
        <input
          type="text"
          placeholder="First Name"
          className="glass-input"
          value={data.firstName || ''}
          onChange={(e) => updateData({ firstName: e.target.value })}
        />
        <input
          type="text"
          placeholder="Last Name"
          className="glass-input"
          value={data.lastName || ''}
          onChange={(e) => updateData({ lastName: e.target.value })}
        />
      </div>
    </OnboardingStep>,
    // Step 2: Gamertag
    <OnboardingStep
      key="gamertag"
      title="Choose an alias."
      subtitle="What should we call you in the world?"
      onNext={next}
      nextDisabled={!data.gamertag}
    >
      <input
        type="text"
        placeholder="@gamertag"
        className="glass-input"
        value={data.gamertag || ''}
        onChange={(e) => updateData({ gamertag: e.target.value })}
      />
    </OnboardingStep>,
    // Step 3: DOB
    <OnboardingStep
      key="dob"
      title="When were you born?"
      subtitle="Your local time origin."
      onNext={next}
      nextDisabled={!data.dob}
    >
      <input
        type="date"
        className="glass-input format-date"
        value={data.dob || ''}
        onChange={(e) => updateData({ dob: e.target.value })}
      />
    </OnboardingStep>,
    // Step 4: Sex
    <OnboardingStep
      key="sex"
      title="Biological origin."
      subtitle="Sex assigned at birth."
      onNext={next}
      nextDisabled={!data.sex}
    >
      <div className="space-y-3">
        {['Male', 'Female', 'Intersex'].map((option) => (
          <button
            key={option}
            onClick={() => updateData({ sex: option })}
            className={`w-full text-left px-5 py-4 rounded-[12px] border transition-all ${
              data.sex === option
                ? 'bg-nexus-cyan/10 border-nexus-cyan text-nexus-cyan shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                : 'bg-white/5 border-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </OnboardingStep>,
    // Step 5: Gender
    <OnboardingStep
      key="gender"
      title="Gender identity."
      subtitle="How you present in the world."
      onNext={next}
      nextDisabled={!data.gender}
    >
      <input
        type="text"
        placeholder="Identity"
        className="glass-input"
        value={data.gender || ''}
        onChange={(e) => updateData({ gender: e.target.value })}
      />
    </OnboardingStep>,
    // Step 6: Height
    <OnboardingStep
      key="height"
      title="Physical dimensions."
      subtitle="Your height."
      onNext={next}
      nextDisabled={!data.height}
    >
      <div className="relative">
        <input
          type="number"
          placeholder="175"
          className="glass-input pr-12"
          value={data.height || ''}
          onChange={(e) => updateData({ height: e.target.value })}
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40">cm</span>
      </div>
    </OnboardingStep>,
    // Step 7: Weight
    <OnboardingStep
      key="weight"
      title="Physical mass."
      subtitle="Your weight."
      onNext={next}
      nextDisabled={!data.weight}
    >
      <div className="relative">
        <input
          type="number"
          placeholder="70"
          className="glass-input pr-12"
          value={data.weight || ''}
          onChange={(e) => updateData({ weight: e.target.value })}
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40">kg</span>
      </div>
    </OnboardingStep>,
    // Step 8: Ethnicity
    <OnboardingStep
      key="ethnicity"
      title="Ancestry."
      subtitle="Your heritage and origins."
      onNext={next}
      nextDisabled={!data.ethnicity}
    >
      <input
        type="text"
        placeholder="Ethnicity / Heritage"
        className="glass-input"
        value={data.ethnicity || ''}
        onChange={(e) => updateData({ ethnicity: e.target.value })}
      />
    </OnboardingStep>,
    // Step 9: Language
    <OnboardingStep
      key="language"
      title="Primary language."
      subtitle="How you communicate."
      onNext={next}
      nextDisabled={!data.language}
    >
      <input
        type="text"
        placeholder="e.g. English"
        className="glass-input"
        value={data.language || ''}
        onChange={(e) => updateData({ language: e.target.value })}
      />
    </OnboardingStep>,
    // Step 10: Avatar Preview
    <motion.div
      key="avatar-preview"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col h-full w-full max-w-md mx-auto px-6 py-12"
    >
      <div className="flex-1 flex flex-col justify-center items-center text-center">
        <div className="w-64 h-64 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
          <div className="absolute inset-0 rounded-full shadow-[0_0_50px_rgba(0,229,255,0.2)] animate-pulse" />
          <User className="w-24 h-24 text-white/20" />
        </div>
        <h2 className="text-3xl font-display font-medium mb-2">Subject Created.</h2>
        <p className="text-white/60 mb-8">@{data.gamertag}</p>
        <button
          onClick={() => onComplete(data)}
          className="glass-button-primary w-full flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Enter PE-Nexus
        </button>
      </div>
    </motion.div>
  ];

  return (
    <div className="h-screen w-full bg-nexus-bg flex flex-col overflow-hidden relative">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-nexus-cyan/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-nexus-purple/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />
      
      {/* Progress track */}
      {step < steps.length - 1 && (
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5 z-10">
          <motion.div 
            className="h-full bg-gradient-to-r from-nexus-cyan to-nexus-purple"
            initial={{ width: 0 }}
            animate={{ width: `${(step / (steps.length - 2)) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        {steps[step]}
      </AnimatePresence>
    </div>
  );
}
