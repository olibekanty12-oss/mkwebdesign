import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/StudioApp';

export const Background: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: any[] = [];
    const particleCount = width < 768 ? 40 : 70;
    const connectionDistance = 140;
    const mouseDistance = 200;
    let mouse = { x: -1000, y: -1000 };

    class Particle {
      x: number; y: number; vx: number; vy: number; size: number; color: string;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.size = Math.random() * 2 + 1;
        const colors = ['rgba(255, 255, 255, ', 'rgba(249, 115, 22, ', 'rgba(139, 92, 246, '];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        const dx = mouse.x - this.x; const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouseDistance) {
          const force = (mouseDistance - distance) / mouseDistance;
          this.vx += (dx / distance) * force * 0.06;
          this.vy += (dy / distance) * force * 0.06;
        }
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 2.5) { this.vx *= 0.95; this.vy *= 0.95; }
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + (isDark ? '0.9)' : '0.8)');
        ctx.fill();
      }
    }

    const init = () => { particles.length = 0; for (let i = 0; i < particleCount; i++) particles.push(new Particle()); };
    let animationFrameId: number;
    const animate = () => {
      if (!ctx) return;
      ctx.fillStyle = isDark ? '#020617' : '#f8fafc';
      ctx.fillRect(0, 0, width, height);
      const gradient = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, width);
      gradient.addColorStop(0, isDark ? 'rgba(139, 92, 246, 0.05)' : 'rgba(249, 115, 22, 0.03)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      particles.forEach(p => { p.update(); p.draw(); });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x; const dy = particles[i].y - particles[j].y;
          if (Math.abs(dx) > connectionDistance || Math.abs(dy) > connectionDistance) continue;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < connectionDistance) {
            ctx.beginPath(); const opacity = 1 - (distance / connectionDistance);
            ctx.strokeStyle = isDark ? `rgba(255, 255, 255, ${opacity * 0.12})` : `rgba(139, 92, 246, ${opacity * 0.15})`;
            ctx.lineWidth = 1; ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    init(); animate();

    let resizeTimeout: number;
    const handleResize = () => { if (resizeTimeout) window.clearTimeout(resizeTimeout); resizeTimeout = window.setTimeout(() => { width = window.innerWidth; height = window.innerHeight; canvas.width = width; canvas.height = height; init(); }, 100); };
    const handleMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const handleTouchMove = (e: TouchEvent) => { if (e.touches.length > 0) { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; } };
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    return () => { window.removeEventListener('resize', handleResize); window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('touchmove', handleTouchMove); cancelAnimationFrame(animationFrameId); };
  }, [isDark]);

  return (
    <div className="fixed inset-0 z-0 transition-colors duration-500">
      <canvas ref={canvasRef} className="block" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
    </div>
  );
};
