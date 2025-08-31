'use client';

import React, { useEffect, useRef, useCallback } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const mousePosition = useRef({ x: 0, y: 0 });
  const followerPosition = useRef({ x: 0, y: 0 });
  // Detect mobile device
  const isMobile = typeof window !== 'undefined' && (/Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768);

  const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

  const animate = useCallback(() => {
    if (!dotRef.current || !followerRef.current) return;

    const { x, y } = mousePosition.current;
    
    // Instant dot movement for ultra-responsive feel
    dotRef.current.style.transform = `translate3d(${x - 6}px, ${y - 6}px, 0)`;
    
    // Light follower movement with dynamic offset based on hover state
    followerPosition.current.x = lerp(followerPosition.current.x, x, 0.2);
    followerPosition.current.y = lerp(followerPosition.current.y, y, 0.2);
    
    // Adjust offset based on whether we're in hover state (larger circle)
    const isHovering = followerRef.current.classList.contains('cursor-hover');
    const offset = isHovering ? 40 : 16; // 80px width / 2 = 40px offset when hovering
    
    followerRef.current.style.transform = `translate3d(${followerPosition.current.x - offset}px, ${followerPosition.current.y - offset}px, 0)`;
    
    animationFrameRef.current = requestAnimationFrame(animate);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mousePosition.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseEnter = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    // Check if the target or any of its parents is clickable
    const clickableElement = target.closest('a, button, [role="button"], input, textarea, select, [tabindex], .cursor-pointer');
    
    if (clickableElement) {
      dotRef.current?.classList.add('cursor-hover');
      followerRef.current?.classList.add('cursor-hover');
      
      // Determine appropriate text based on element type
      let actionText = 'CLICK';
      if (clickableElement.tagName === 'A') {
        actionText = 'VIEW';
      } else if (clickableElement.getAttribute('role') === 'button' || clickableElement.tagName === 'BUTTON') {
        actionText = 'CLICK';
      }
      
      // Add action text to follower
      if (followerRef.current && !followerRef.current.querySelector('.cursor-text')) {
        const textElement = document.createElement('span');
        textElement.className = 'cursor-text';
        textElement.textContent = actionText;
        followerRef.current.appendChild(textElement);
      }
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    dotRef.current?.classList.remove('cursor-hover');
    followerRef.current?.classList.remove('cursor-hover');
    
    // Remove click text from follower
    const textElement = followerRef.current?.querySelector('.cursor-text');
    if (textElement) {
      textElement.remove();
    }
  }, []);

  const handleMouseDown = useCallback(() => {
    dotRef.current?.classList.add('cursor-click');
    followerRef.current?.classList.add('cursor-click');
  }, []);

  const handleMouseUp = useCallback(() => {
    dotRef.current?.classList.remove('cursor-click');
    followerRef.current?.classList.remove('cursor-click');
  }, []);

  useEffect(() => {
    // Only show custom cursor on non-mobile devices
    if (isMobile) {
      if (dotRef.current) dotRef.current.style.display = 'none';
      if (followerRef.current) followerRef.current.style.display = 'none';
      // Restore default cursor for mobile
      document.body.style.cursor = '';
      return;
    } else {
      document.body.style.cursor = 'none';
    }

    // Initialize cursor positions to center of screen to avoid corner issue
    const initialX = window.innerWidth / 2;
    const initialY = window.innerHeight / 2;
    mousePosition.current = { x: initialX, y: initialY };
    followerPosition.current = { x: initialX, y: initialY };
    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${initialX - 6}px, ${initialY - 6}px, 0)`;
      dotRef.current.style.display = '';
    }
    if (followerRef.current) {
      followerRef.current.style.transform = `translate3d(${initialX - 16}px, ${initialY - 16}px, 0)`;
      followerRef.current.style.display = '';
    }
    animationFrameRef.current = requestAnimationFrame(animate);
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseEnter, { passive: true });
    document.addEventListener('mouseout', handleMouseLeave, { passive: true });
    document.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseup', handleMouseUp, { passive: true });
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
    };
  }, [animate, handleMouseMove, handleMouseEnter, handleMouseLeave, handleMouseDown, handleMouseUp, isMobile]);

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={followerRef} className="custom-cursor-follower" aria-hidden="true" />
    </>
  );
};

export default CustomCursor;