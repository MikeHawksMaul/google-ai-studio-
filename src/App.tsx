import React, { useState } from 'react';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ThreeZoneHub } from './components/ThreeZoneHub';
import { UserData } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    // Initial dummy data to skip onboarding if needed during dev, 
    // but we start empty for the flow
  });

  const handleOnboardingComplete = (data: UserData) => {
    setUserData(data);
    setIsOnboarded(true);
  };

  return (
    <div className="w-full h-[100dvh] bg-nexus-bg text-nexus-text overflow-hidden relative">
      <AnimatePresence mode="wait">
        {!isOnboarded ? (
          <OnboardingFlow key="onboarding" onComplete={handleOnboardingComplete} />
        ) : (
          <ThreeZoneHub key="main-app" user={userData} />
        )}
      </AnimatePresence>
    </div>
  );
}


