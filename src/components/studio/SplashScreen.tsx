import React, { useEffect, useState } from 'react';

export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setIsAnimating(true), 100);
    const timer = setTimeout(() => { setIsVisible(false); onComplete(); }, 3000);
    return () => { clearTimeout(timer); clearTimeout(startTimer); };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 transition-opacity duration-700 ease-in-out">
      <div className={`relative flex flex-col items-center transition-all duration-1000 ease-out ${isAnimating ? 'scale-110 opacity-100' : 'scale-75 opacity-0'}`}>
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-violet-600 rounded-full opacity-50 blur-xl group-hover:opacity-75 animate-pulse-slow"></div>
          <img 
            src="/images/logo.png" 
            alt="Logo Animation" 
            className={`relative h-32 w-auto object-contain transition-transform duration-[2000ms] ${isAnimating ? 'rotate-[360deg]' : 'rotate-0'}`}
          />
        </div>
        <div className="mt-8 overflow-hidden">
          <h1 className="font-heading text-4xl font-bold tracking-tighter text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-violet-500">Studio</span>
          </h1>
          <div className={`h-1 bg-gradient-to-r from-orange-500 to-violet-500 mt-2 transition-all duration-[2000ms] ease-in-out ${isAnimating ? 'w-full' : 'w-0'}`}></div>
        </div>
      </div>
    </div>
  );
};
