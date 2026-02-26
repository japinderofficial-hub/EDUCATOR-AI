'use client';
import { useEffect, useRef, useCallback, useState } from 'react';

interface CursorTrail {
  id: string;
  x: number;
  y: number;
  timestamp: number;
  opacity: number;
}

export function useCursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef(Date.now());

  const animate = useCallback(() => {
    const now = Date.now();
    const deltaTime = (now - lastTimeRef.current) / 1000;
    lastTimeRef.current = now;

    const dx = mousePos.current.x - currentPos.current.x;
    const dy = mousePos.current.y - currentPos.current.y;
    
    // Smooth easing with velocity
    const easing = Math.min(0.15 * (60 * deltaTime), 1);
    currentPos.current.x += dx * easing;
    currentPos.current.y += dy * easing;
    
    // Track velocity for blur effects
    velocityRef.current.x = dx * easing;
    velocityRef.current.y = dy * easing;

    if (glowRef.current) {
      glowRef.current.style.left = `${currentPos.current.x}px`;
      glowRef.current.style.top = `${currentPos.current.y}px`;
    }

    animationRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  return glowRef;
}

export function useCursorTrail() {
  const [trails, setTrails] = useState<CursorTrail[]>([]);
  const lastTimeRef = useRef(Date.now());
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      const now = Date.now();
      if (now - lastTimeRef.current > 25) {
        setTrails(prev => {
          const updated = [...prev, {
            id: `${now}-${Math.random()}`,
            x: e.clientX,
            y: e.clientY,
            timestamp: now,
            opacity: 0.6
          }];
          
          // Keep only last 15 trails
          return updated.slice(-15);
        });
        lastTimeRef.current = now;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const animate = () => {
      setTrails(prev => 
        prev
          .map(trail => ({
            ...trail,
            opacity: trail.opacity * 0.92
          }))
          .filter(trail => trail.opacity > 0.01)
      );
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animationIdRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationIdRef.current !== null) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  return trails;
}

export function useParallaxTilt(intensity: number = 0.5) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * intensity;
      const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * -intensity;

      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    };

    const handleMouseLeave = () => {
      el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)';
      el.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.320, 1)';
    };

    const handleMouseEnter = () => {
      el.style.transition = 'transform 0.1s ease';
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    el.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      el.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [intensity]);

  return elementRef;
}

export function useMagneticHover(strength: number = 0.3) {
  const elementRef = useRef<HTMLElement>(null);
  const prevPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      prevPos.current.x = x * strength;
      prevPos.current.y = y * strength;
      
      el.style.transform = `translate(${prevPos.current.x}px, ${prevPos.current.y}px) scale(1.05)`;
    };

    const handleMouseLeave = () => {
      el.style.transform = 'translate(0, 0) scale(1)';
      el.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    };

    const handleMouseEnter = () => {
      el.style.transition = 'transform 0.15s ease';
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    el.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      el.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [strength]);

  return elementRef;
}
