import React, { useEffect, useRef } from 'react';

export const ParallaxFloatingItems: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const prismRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const scrollYRef = useRef(0);
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => { scrollYRef.current = window.scrollY; };
    window.addEventListener('scroll', handleScroll, { passive: true });
    const update = () => {
      const scrollY = scrollYRef.current;
      const windowHeight = window.innerHeight;
      if (ringRef.current) { ringRef.current.style.transform = `translateY(${scrollY * 0.2}px) rotateX(${60 + scrollY * 0.05}deg) rotateZ(${scrollY * 0.1}deg)`; }
      if (cardRef.current) { const opacity = Math.max(0, 1 - scrollY / (windowHeight * 1.5)); cardRef.current.style.opacity = opacity.toString(); cardRef.current.style.transform = `translateY(${-scrollY * 0.3}px) rotate(${-10 + scrollY * 0.02}deg) translateZ(50px)`; }
      if (prismRef.current) { prismRef.current.style.transform = `translateY(${-scrollY * 0.15}px) rotateX(${scrollY * 0.1}deg) rotateY(${scrollY * 0.1}deg)`; }
      if (lineRef.current) { lineRef.current.style.transform = `translateY(${-scrollY * 0.5}px)`; }
      rafIdRef.current = requestAnimationFrame(update);
    };
    update();
    return () => { window.removeEventListener('scroll', handleScroll); cancelAnimationFrame(rafIdRef.current); };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden perspective-2000 hardware-accelerated">
      <div ref={ringRef} className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-orange-500/20 dark:border-violet-500/20 preserve-3d will-change-transform">
        <div className="absolute inset-0 rounded-full border-t-2 border-orange-500/50 dark:border-violet-500/50 blur-[1px]"></div>
        <div className="absolute inset-[20%] rounded-full border border-orange-500/10 dark:border-orange-500/10 animate-pulse-slow"></div>
      </div>
      <div ref={cardRef} className="absolute top-[60%] left-[5%] md:left-[10%] p-4 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-white/20 dark:border-white/10 rounded-lg shadow-xl will-change-transform">
        <div className="flex items-center gap-2 mb-2 border-b border-white/10 pb-2">
          <div className="w-2 h-2 rounded-full bg-red-500"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
        <div className="space-y-1 font-mono text-[10px] text-slate-600 dark:text-slate-400">
          <div className="flex gap-2"><span className="text-violet-500">const</span> <span>future</span> = <span className="text-orange-500">new Vision()</span>;</div>
          <div className="flex gap-2"><span className="text-violet-500">await</span> <span>future.init();</span></div>
        </div>
      </div>
      <div ref={prismRef} className="absolute top-[80%] right-[15%] w-0 h-0 preserve-3d will-change-transform">
        <div className="absolute top-0 left-0 -ml-[50px] -mt-[40px] w-0 h-0 border-l-[50px] border-r-[50px] border-b-[86px] border-l-transparent border-r-transparent border-b-orange-500/10 dark:border-b-violet-500/10"></div>
      </div>
      <div ref={lineRef} className="absolute left-[10%] w-[1px] bg-gradient-to-b from-transparent via-orange-500/20 to-transparent will-change-transform" style={{ top: 0, height: '200vh' }}></div>
    </div>
  );
};
