import React, { useEffect, useRef, useState } from 'react';

export const Cursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const moveCursor = (e: MouseEvent) => {
      if (cursor && dot) {
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button') || target.classList.contains('cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => { window.removeEventListener('mousemove', moveCursor); window.removeEventListener('mouseover', handleMouseOver); };
  }, []);

  return (
    <div className="custom-cursor fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] mix-blend-exclusion">
      <div ref={cursorRef} className={`fixed top-0 left-0 w-8 h-8 rounded-full border border-white transition-all duration-300 ease-out -mt-4 -ml-4 ${isHovering ? 'scale-150 bg-white/20 border-orange-500' : 'scale-100 opacity-50'}`} />
      <div ref={dotRef} className="fixed top-0 left-0 w-2 h-2 bg-orange-500 rounded-full -mt-1 -ml-1 transition-transform duration-75 ease-out" />
    </div>
  );
};
