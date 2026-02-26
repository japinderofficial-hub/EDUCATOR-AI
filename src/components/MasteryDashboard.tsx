'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { STUDY_TOPICS } from '@/lib/constants';
import { TrendingUp, Target, Zap, Award, ChevronRight, Info } from 'lucide-react';

function ProgressRing({ progress, size = 80, strokeWidth = 6, color = '#ff6b2b' }: {
    progress: number; size?: number; strokeWidth?: number; color?: string;
}) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const [offset, setOffset] = useState(circumference);

    useEffect(() => {
        const timer = setTimeout(() => {
            setOffset(circumference - (progress / 100) * circumference);
        }, 300);
        return () => clearTimeout(timer);
    }, [progress, circumference]);

    return (
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
            <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth={strokeWidth}
            />
            <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{
                    transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    filter: `drop-shadow(0 0 6px ${color}40)`,
                }}
            />
        </svg>
    );
}

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = value;
        const duration = 1500;
        const stepTime = 16;
        const steps = Math.ceil(duration / stepTime);
        const increment = (end - start) / steps;

        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                start = end;
                clearInterval(timer);
            }
            setCount(Math.floor(start));
        }, stepTime);

        return () => clearInterval(timer);
    }, [value]);

    return <span>{count}{suffix}</span>;
}

export default function MasteryDashboard() {
    const overallMastery = 68;
    const topicsLearned = 24;
    const hoursStudied = 156;
    const [showAllTopics, setShowAllTopics] = useState(false);
    const visibleTopics = showAllTopics ? STUDY_TOPICS : STUDY_TOPICS.slice(0, 6);
    const currentStreak = 12;

    return (
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', overflowY: 'auto' }}>
            {/* Header */}
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>
                    Mastery Dashboard
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    Your personalized learning progress
                </p>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
            }}>
                {[
                    { label: 'Overall Mastery', value: overallMastery, suffix: '%', icon: Target, color: '#ff6b2b', gradient: 'var(--gradient-saffron)' },
                    { label: 'Topics Learned', value: topicsLearned, suffix: '', icon: TrendingUp, color: '#3b82f6', gradient: 'var(--gradient-blue)' },
                    { label: 'Hours Studied', value: hoursStudied, suffix: 'h', icon: Zap, color: '#a855f7', gradient: 'var(--gradient-purple)' },
                    { label: 'Day Streak', value: currentStreak, suffix: '🔥', icon: Award, color: '#10b981', gradient: 'var(--gradient-green)' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card"
                        style={{
                            padding: '16px',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            right: '-20px',
                            width: '60px',
                            height: '60px',
                            borderRadius: '50%',
                            background: stat.color,
                            opacity: 0.06,
                            filter: 'blur(20px)',
                        }} />
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <stat.icon size={14} color={stat.color} />
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>
                                {stat.label}
                            </span>
                        </div>
                        <div style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.5px' }}>
                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Overall Progress Ring */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="glass-card"
                style={{
                    padding: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '24px',
                }}
            >
                <div style={{ position: 'relative' }}>
                    <ProgressRing progress={overallMastery} size={100} strokeWidth={8} />
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                    }}>
                        <span style={{ fontSize: '22px', fontWeight: 800 }}>{overallMastery}%</span>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Mastery</span>
                    </div>
                </div>
                <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                        Exam Readiness
                    </h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '12px' }}>
                        You&apos;re making great progress! Focus on weak areas like Thermodynamics and Quantum Mechanics to boost your score.
                    </p>
                    <div style={{
                        height: '6px',
                        borderRadius: '3px',
                        background: 'rgba(255,255,255,0.05)',
                        overflow: 'hidden',
                    }}>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${overallMastery}%` }}
                            transition={{ delay: 0.6, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                            style={{
                                height: '100%',
                                borderRadius: '3px',
                                background: 'var(--gradient-saffron)',
                            }}
                        />
                    </div>
                </div>
            </motion.div>

            {/* Topic Mastery List */}
            <div>
                <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', marginBottom: '12px',
                }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 600 }}>
                        Topic Mastery
                    </h3>
                    <button
                        onClick={() => setShowAllTopics(prev => !prev)}
                        style={{
                        fontSize: '12px', color: 'var(--accent-saffron)',
                        background: 'transparent', border: 'none',
                        cursor: 'pointer', fontFamily: 'Inter', fontWeight: 500,
                        display: 'flex', alignItems: 'center', gap: '4px',
                    }}>
                        {showAllTopics ? 'Show Less' : 'View All'} <ChevronRight size={12} />
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {visibleTopics.map((topic, i) => {
                        const getColor = (mastery: number) => {
                            if (mastery >= 80) return '#10b981';
                            if (mastery >= 60) return '#f59e0b';
                            if (mastery >= 40) return '#ff6b2b';
                            return '#ef4444';
                        };

                        return (
                            <motion.div
                                key={topic.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + i * 0.05 }}
                                style={{
                                    padding: '12px 16px',
                                    background: 'var(--bg-secondary)',
                                    borderRadius: '10px',
                                    border: '1px solid var(--glass-border)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,107,43,0.2)';
                                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,107,43,0.03)';
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--glass-border)';
                                    (e.currentTarget as HTMLElement).style.background = 'var(--bg-secondary)';
                                }}
                            >
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        display: 'flex', justifyContent: 'space-between',
                                        alignItems: 'center', marginBottom: '6px',
                                    }}>
                                        <span style={{ fontSize: '13px', fontWeight: 600 }}>
                                            {topic.name}
                                        </span>
                                        <span style={{
                                            fontSize: '12px', fontWeight: 700,
                                            color: getColor(topic.mastery),
                                        }}>
                                            {topic.mastery}%
                                        </span>
                                    </div>
                                    <div style={{
                                        height: '4px', borderRadius: '2px',
                                        background: 'rgba(255,255,255,0.05)',
                                        overflow: 'hidden',
                                    }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${topic.mastery}%` }}
                                            transition={{ delay: 0.7 + i * 0.05, duration: 1, ease: [0.4, 0, 0.2, 1] }}
                                            style={{
                                                height: '100%',
                                                borderRadius: '2px',
                                                background: getColor(topic.mastery),
                                            }}
                                        />
                                    </div>
                                    <div style={{
                                        display: 'flex', gap: '12px', marginTop: '4px',
                                    }}>
                                        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                                            {topic.sessions} sessions
                                        </span>
                                        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                                            Last: {topic.lastStudied}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
