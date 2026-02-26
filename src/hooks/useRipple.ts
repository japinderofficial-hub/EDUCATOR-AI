'use client';
import { useCallback } from 'react';

export function useRipple() {
    const createRipple = useCallback((event: React.MouseEvent<HTMLElement>) => {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.className = 'ripple';
        ripple.style.animation = 'ripple-effect 0.6s ease-out';

        button.appendChild(ripple);

        const handleAnimationEnd = () => {
            ripple.removeEventListener('animationend', handleAnimationEnd);
            ripple.remove();
        };
        ripple.addEventListener('animationend', handleAnimationEnd);
    }, []);

    return createRipple;
}

export function useGlowEffect() {
    const createGlow = useCallback((event: React.MouseEvent<HTMLElement>) => {
        const element = event.currentTarget;
        const glow = document.createElement('div');
        const rect = element.getBoundingClientRect();
        
        glow.className = 'glow-effect';
        glow.style.position = 'absolute';
        glow.style.width = '100px';
        glow.style.height = '100px';
        glow.style.borderRadius = '50%';
        glow.style.pointerEvents = 'none';
        glow.style.left = `${event.clientX - rect.left - 50}px`;
        glow.style.top = `${event.clientY - rect.top - 50}px`;
        glow.style.background = 'radial-gradient(circle, rgba(255, 107, 43, 0.4), transparent)';
        glow.style.animation = 'glow-fade 0.8s ease-out';

        element.style.position = 'relative';
        element.appendChild(glow);

        const handleAnimationEnd = () => {
            glow.removeEventListener('animationend', handleAnimationEnd);
            glow.remove();
        };
        glow.addEventListener('animationend', handleAnimationEnd);
    }, []);

    return createGlow;
}

