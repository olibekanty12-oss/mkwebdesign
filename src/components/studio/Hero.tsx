import React, { useEffect, useRef } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '@/StudioApp';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const mousePos = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const { left, top, width, height } = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        mousePos.current = { x, y };
      }
    };
    const animate = () => {
      const targetX = mousePos.current.x * 20;
      const targetY = mousePos.current.y * -20;
      currentRotation.current.x += (targetX - currentRotation.current.x) * 0.1;
      currentRotation.current.y += (targetY - currentRotation.current.y) * 0.1;
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateY(${currentRotation.current.x}deg) rotateX(${currentRotation.current.y}deg)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', handleMouseMove);
    animate();
    return () => { window.removeEventListener('mousemove', handleMouseMove); cancelAnimationFrame(rafId.current); };
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-[70vh] md:min-h-[85vh] flex items-center pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-10 dark:opacity-20 mix-blend-screen pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-11 items-center z-10 w-full">
        <div className="space-y-5 relative">
          <Reveal>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm shadow-[0_0_10px_rgba(249,115,22,0.1)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
              </span>
              <span className="text-xs font-mono font-medium text-orange-600 dark:text-orange-400 tracking-wide">{t.hero.version}</span>
            </div>
          </Reveal>
          <div className="min-h-[114px] sm:min-h-[171px] md:min-h-[247px]">
            <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white break-words">
              {t.hero.title} <br />
              <span className="block mt-2 overflow-hidden whitespace-nowrap border-r-2 sm:border-r-4 border-orange-500 animate-typewriter text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-violet-500 to-orange-400 w-0 pb-1 sm:pb-2">
                {t.hero.digital}
              </span>
            </h1>
          </div>
          <Reveal delay={0}>
            <div className="inline-block bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-3.5 rounded-2xl shadow-xl transform hover:scale-[1.02] transition-transform duration-300 mb-3.5">
              <h2 className="text-base md:text-lg font-heading font-bold italic leading-tight">{t.hero.subtitle}</h2>
            </div>
            <div className="bg-orange-500 text-white px-5 py-4 rounded-2xl shadow-lg shadow-orange-500/30 max-w-xl transform hover:scale-[1.02] transition-transform duration-300">
              <p className="text-sm sm:text-base leading-relaxed font-medium break-words">
                <strong className="block text-white font-black text-lg mb-0.5 uppercase tracking-wide">{t.hero.missionTitle}</strong>
                {t.hero.missionDesc}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-3.5 pt-3.5">
              <a href="#examples" className="group relative px-7 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-black font-bold font-mono text-sm rounded-xl hover:bg-orange-500 dark:hover:bg-orange-400 transition-all flex items-center justify-center overflow-hidden shadow-lg shadow-orange-500/10 w-full sm:w-auto btn-shimmer">
                <span className="relative z-10 flex items-center">{t.hero.viewProjects}<ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                <div className="absolute inset-0 bg-orange-500 dark:bg-orange-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
              </a>
              <a href="#services" className="group px-7 py-3.5 bg-transparent text-slate-900 dark:text-white font-mono text-sm font-bold border border-slate-300 dark:border-white/20 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition-all flex items-center justify-center backdrop-blur-sm w-full sm:w-auto rounded-xl">
                <Terminal className="mr-2 w-4 h-4" />{t.hero.ourServices}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="relative hidden lg:flex justify-center perspective-1000">
          <div ref={cardRef} className="relative w-72 h-72 xl:w-80 xl:h-80 transition-transform ease-out preserve-3d will-change-transform">
            <div className="absolute inset-0 border border-orange-500/30 rounded-full animate-pulse-slow"></div>
            <div className="absolute inset-4 bg-white/60 dark:bg-slate-900/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl shadow-2xl shadow-orange-500/10 flex items-center justify-center overflow-hidden group">
              <img src="/images/impact.png" alt="MK Impact" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 via-slate-900/40 to-transparent"></div>
              <span className="relative z-10 font-heading font-black text-8xl xl:text-9xl text-white group-hover:text-orange-500 transition-colors drop-shadow-2xl">MK</span>
              <div className="absolute inset-0 p-6 font-mono text-xs text-white/50 flex flex-col justify-between pointer-events-none z-20">
                <div>{`import { Disrupt } from 'mk-studio';`}</div>
                <div className="text-right">const ROI = 'unlimited';</div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 px-6 py-4 bg-white dark:bg-slate-950 border border-orange-500/30 shadow-[0_10px_30px_rgba(249,115,22,0.15)] rounded font-mono text-xs text-orange-600 dark:text-orange-400 animate-float">
              {t.hero.devMode}
            </div>
            <div className="absolute -bottom-4 -left-8 px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-bold font-heading text-xl rounded shadow-xl animate-float-delayed">
              {t.hero.impact}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
