'use client';

import React, { useEffect, useRef } from 'react';
const CustomCursor = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const positionRef = useRef({ x: 0, y: 0 });
    const frameRef = useRef<number | null>(null);
  
    useEffect(() => {
      const render = () => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(calc(${positionRef.current.x}px - 50%), calc(${positionRef.current.y}px - 50%), 0)`;
        }
        frameRef.current = requestAnimationFrame(render);
      };
  
      const onMouseMove = (e: MouseEvent) => {
        positionRef.current = { x: e.clientX, y: e.clientY };
      };
  
      frameRef.current = requestAnimationFrame(render);
      window.addEventListener('mousemove', onMouseMove, { passive: true });
  
      return () => {
        if (frameRef.current) {
          cancelAnimationFrame(frameRef.current);
        }
        window.removeEventListener('mousemove', onMouseMove);
      };
    }, []);
  
    return <div ref={cursorRef} className="custom-cursor" />;
  };
  
  export default CustomCursor;