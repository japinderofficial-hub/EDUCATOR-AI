'use client';

import React, { useState, useEffect, useCallback, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Zap, BookOpen, Brain, Users } from 'lucide-react';
import { useCursorTrail } from '@/hooks/useCursorGlow';

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    opacity: number;
    hue: number;
}

interface LandingPageProps {
    onGetStarted: () => void;
}

// Memoized Logo Component
const LogoSection = memo(() => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '48px',
            }}
        >
            <motion.div
                animate={{
                    rotate: [0, 360],
                    boxShadow: [
                        '0 0 20px rgba(255,107,43,0.3)',
                        '0 0 40px rgba(255,107,43,0.5)',
                        '0 0 20px rgba(255,107,43,0.3)',
                    ],
                }}
                transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, boxShadow: { duration: 2, repeat: Infinity } }}
                style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '18px',
                    background: 'linear-gradient(135deg, #ff6b2b, #ff8c42)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Sparkles size={32} color="white" />
            </motion.div>
            <div>
                <h2 style={{
                    fontSize: '28px',
                    fontWeight: 900,
                    letterSpacing: '-1px',
                    fontFamily: 'Montserrat, sans-serif',
                }}>
                    <span style={{
                        background: 'linear-gradient(135deg, #ff6b2b, #ff8c42, #fbbf24)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>AMD</span>
                    <span style={{ color: '#f1f5f9' }}> AI</span>
                </h2>
                <p style={{ fontSize: '11px', color: '#64748b', letterSpacing: '2px', textTransform: 'uppercase' }}>
                    Education Platform
                </p>
            </div>
        </motion.div>
    );
});
LogoSection.displayName = 'LogoSection';

// Memoized Feature Card Component
const FeatureCard = memo(({ feat, index }: { feat: any; index: number }) => {
    const colors = ['#ff6b2b', '#3b82f6', '#a855f7', '#10b981'];
    const bgColors = [
        'rgba(255,107,43,0.12)',
        'rgba(59,130,246,0.12)',
        'rgba(168,85,247,0.12)',
        'rgba(16,185,129,0.12)',
    ];

    return (
        <motion.div
            whileHover={{
                scale: 1.05,
                borderColor: 'rgba(255,107,43,0.3)',
                boxShadow: '0 8px 32px rgba(255,107,43,0.1)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + index * 0.1 }}
            style={{
                padding: '20px 28px',
                borderRadius: '16px',
                background: 'rgba(15,20,40,0.6)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                cursor: 'default',
                transition: 'all 0.3s ease',
                minWidth: '200px',
            }}
        >
            <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: bgColors[index],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
                <feat.icon size={20} color={colors[index]} />
            </div>
            <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9' }}>
                    {feat.label}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                    {feat.desc}
                </div>
            </div>
        </motion.div>
    );
});
FeatureCard.displayName = 'FeatureCard';

// Memoized CTA Buttons Component
const CTAButtons = memo(({ onGetStarted, onLearnMore }: { onGetStarted: () => void; onLearnMore: () => void }) => {
    const [isHovering, setIsHovering] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{ display: 'flex', gap: '16px', marginBottom: '80px', flexWrap: 'wrap', justifyContent: 'center' }}
        >
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onClick={onGetStarted}
                className="enhanced-btn"
                style={{
                    padding: '16px 40px',
                    borderRadius: '14px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #ff6b2b, #ff8c42)',
                    color: 'white',
                    fontSize: '16px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontFamily: 'Inter, sans-serif',
                    boxShadow: '0 0 20px rgba(255,107,43,0.3)',
                    transition: 'all 0.3s ease',
                }}
            >
                Get Started
                <motion.div animate={{ x: isHovering ? 5 : 0 }} transition={{ duration: 0.2 }}>
                    <ArrowRight size={18} />
                </motion.div>
            </motion.button>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={onLearnMore}
                style={{
                    padding: '16px 40px',
                    borderRadius: '14px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.03)',
                    backdropFilter: 'blur(10px)',
                    color: '#f1f5f9',
                    fontSize: '16px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    transition: 'all 0.3s ease',
                }}
            >
                Learn More
            </motion.button>
        </motion.div>
    );
});
CTAButtons.displayName = 'CTAButtons';

export default function LandingPage({ onGetStarted }: LandingPageProps) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [particles, setParticles] = useState<Particle[]>([]);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>(0);
    const particlesRef = useRef<Particle[]>([]);
    const mousePosRef = useRef({ x: 0, y: 0 });
    const trails = useCursorTrail();
    const featuresRef = useRef<HTMLDivElement>(null);

    // Initialize particles - HEAVY OPTIMIZATION
    useEffect(() => {
        const initialParticles: Particle[] = [];
        for (let i = 0; i < 60; i++) {
            initialParticles.push({
                id: i,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.1,
                hue: Math.random() * 60 + 15,
            });
        }
        particlesRef.current = initialParticles;
    }, []);

    // Canvas particle animation - OPTIMIZED
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let resizeTimeout: NodeJS.Timeout;
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();

        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(resize, 150);
        };
        window.addEventListener('resize', handleResize);

        let lastTime = Date.now();
        const animate = () => {
            const now = Date.now();
            const deltaTime = (now - lastTime) / 1000;
            lastTime = now;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const mx = mousePosRef.current.x;
            const my = mousePosRef.current.y;

            particlesRef.current.forEach(p => {
                const dx = mx - p.x;
                const dy = my - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const pull = Math.max(0, 1 - dist / 400) * 0.02;

                p.x += p.speedX + dx * pull;
                p.y += p.speedY + dy * pull;

                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.opacity})`;
                ctx.fill();

                particlesRef.current.forEach(p2 => {
                    const d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
                    if (d < 120 && p.id < p2.id) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `hsla(25, 100%, 65%, ${0.08 * (1 - d / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            clearTimeout(resizeTimeout);
            cancelAnimationFrame(animationRef.current);
        };
    }, []);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
        mousePosRef.current = { x: e.clientX, y: e.clientY };
    }, []);

    const handleLearnMore = useCallback(() => {
        featuresRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, []);

    const features = [
        { icon: Brain, label: 'AI-Powered Tutoring', desc: 'Learn at your own pace' },
        { icon: BookOpen, label: '200+ Courses', desc: 'Comprehensive curriculum' },
        { icon: Zap, label: 'Instant Feedback', desc: 'Real-time assessments' },
        { icon: Users, label: '50K+ Students', desc: 'Global community' },
    ];

    return (
        <div
            onMouseMove={handleMouseMove}
            style={{
                position: 'fixed',
                inset: 0,
                background: '#050810',
                overflow: 'hidden',
                cursor: 'default',
                zIndex: 1000,
            }}
        >
            {/* Particle Canvas */}
            <canvas
                ref={canvasRef}
                style={{ position: 'absolute', inset: 0, zIndex: 0 }}
            />

            {/* Animated gradient orbs that follow cursor */}
            <motion.div
                animate={{
                    x: mousePos.x * 0.05 - 150,
                    y: mousePos.y * 0.05 - 150,
                }}
                transition={{ type: 'spring', damping: 30, stiffness: 80 }}
                style={{
                    position: 'absolute',
                    width: '600px',
                    height: '600px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,107,43,0.15) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    top: '10%',
                    left: '10%',
                    zIndex: 1,
                    pointerEvents: 'none',
                }}
            />

            <motion.div
                animate={{
                    x: -mousePos.x * 0.03 + 100,
                    y: -mousePos.y * 0.03 + 100,
                }}
                transition={{ type: 'spring', damping: 30, stiffness: 60 }}
                style={{
                    position: 'absolute',
                    width: '500px',
                    height: '500px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    bottom: '5%',
                    right: '10%',
                    zIndex: 1,
                    pointerEvents: 'none',
                }}
            />

            <motion.div
                animate={{
                    x: mousePos.x * 0.02,
                    y: mousePos.y * 0.02,
                }}
                transition={{ type: 'spring', damping: 25, stiffness: 50 }}
                style={{
                    position: 'absolute',
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
                    filter: 'blur(50px)',
                    top: '40%',
                    left: '50%',
                    zIndex: 1,
                    pointerEvents: 'none',
                }}
            />

            {/* Grid overlay that reacts to cursor */}
            <div style={{
                position: 'absolute',
                inset: 0,
                zIndex: 2,
                pointerEvents: 'none',
                backgroundImage: `
                    linear-gradient(rgba(255,107,43,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,107,43,0.03) 1px, transparent 1px)
                `,
                backgroundSize: '80px 80px',
                maskImage: `radial-gradient(circle 500px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,0.6) 0%, transparent 100%)`,
                WebkitMaskImage: `radial-gradient(circle 500px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,0.6) 0%, transparent 100%)`,
            }} />

            {/* Cursor Trails */}
            <AnimatePresence>
                {trails.map(trail => (
                    <motion.div
                        key={trail.id}
                        initial={{ opacity: 0.6, scale: 1 }}
                        animate={{ opacity: 0, scale: 0.5 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            position: 'fixed',
                            left: trail.x,
                            top: trail.y,
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(255, 107, 43, 0.8), rgba(255, 107, 43, 0.2))',
                            pointerEvents: 'none',
                            transform: 'translate(-50%, -50%)',
                            zIndex: 3,
                        }}
                    />
                ))}
            </AnimatePresence>

            {/* Main content */}
            <div style={{
                position: 'relative',
                zIndex: 10,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px',
            }}>
                <LogoSection />

                {/* Hero text */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    style={{
                        fontSize: 'clamp(32px, 6vw, 72px)',
                        fontWeight: 900,
                        textAlign: 'center',
                        lineHeight: 1.1,
                        maxWidth: '900px',
                        marginBottom: '24px',
                        fontFamily: 'Montserrat, sans-serif',
                        letterSpacing: '-2px',
                    }}
                >
                    <span style={{ color: '#f1f5f9' }}>Next-Gen </span>
                    <span style={{
                        background: 'linear-gradient(135deg, #ff6b2b, #ff8c42, #fbbf24)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>AI Education</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    style={{
                        fontSize: '18px',
                        color: '#94a3b8',
                        textAlign: 'center',
                        maxWidth: '600px',
                        lineHeight: 1.7,
                        marginBottom: '48px',
                    }}
                >
                    Personalized learning powered by advanced AI that adapts to your unique style, pace, and goals
                </motion.p>

                <CTAButtons onGetStarted={onGetStarted} onLearnMore={handleLearnMore} />

                {/* Feature cards */}
                <motion.div
                    ref={featuresRef}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                    style={{
                        display: 'flex',
                        gap: '20px',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        maxWidth: '900px',
                    }}
                >
                    {features.map((feat, i) => (
                        <FeatureCard key={i} feat={feat} index={i} />
                    ))}
                </motion.div>
            </div>

            {/* Bottom gradient fade */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '120px',
                background: 'linear-gradient(transparent, #050810)',
                zIndex: 5,
                pointerEvents: 'none',
            }} />

            {/* Bottom text */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                style={{
                    position: 'absolute',
                    bottom: '24px',
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    zIndex: 10,
                    fontSize: '12px',
                    color: '#475569',
                }}
            >
                Powered by Advanced AI • Built for the next generation of learners
            </motion.div>
        </div>
    );
}
