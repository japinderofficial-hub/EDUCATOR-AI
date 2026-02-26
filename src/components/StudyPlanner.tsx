'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SAMPLE_SCHEDULE } from '@/lib/constants';
import { Calendar, Clock, Zap, ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function StudyPlanner() {
    const today = new Date();
    const [selectedDay, setSelectedDay] = useState(3); // Thursday
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const readinessScore = 72;

    const heatmapData = [
        [2, 4, 1, 5, 3, 6, 2],
        [3, 5, 7, 4, 6, 3, 1],
        [1, 3, 4, 8, 5, 4, 3],
        [4, 6, 2, 5, 7, 2, 5],
    ];

    const weakTopics = [
        { name: 'Thermodynamics', weakness: 85, color: '#ef4444' },
        { name: 'Quantum Mechanics', weakness: 92, color: '#ef4444' },
        { name: 'Neural Networks', weakness: 72, color: '#f59e0b' },
        { name: 'Organic Chemistry', weakness: 55, color: '#f59e0b' },
        { name: 'Linear Algebra', weakness: 38, color: '#ff6b2b' },
    ];

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const handlePrevMonth = () => {
        setCurrentMonth(prev => {
            if (prev === 0) {
                setCurrentYear(y => y - 1);
                return 11;
            }
            return prev - 1;
        });
    };

    const handleNextMonth = () => {
        setCurrentMonth(prev => {
            if (prev === 11) {
                setCurrentYear(y => y + 1);
                return 0;
            }
            return prev + 1;
        });
    };

    return (
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', overflowY: 'auto' }}>
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>Smart Study Planner</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>AI-optimized schedule with spaced repetition</p>
            </div>

            {/* Calendar Header */}
            <div className="glass-card" style={{ padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <button
                        onClick={handlePrevMonth}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <span style={{ fontSize: '14px', fontWeight: 600 }}>{MONTHS[currentMonth]} {currentYear}</span>
                    <button
                        onClick={handleNextMonth}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
                    {DAYS.map(d => (
                        <div key={d} style={{ textAlign: 'center', fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600, padding: '4px' }}>{d}</div>
                    ))}
                    {Array.from({ length: daysInMonth }, (_, i) => {
                        const day = i + 1;
                        const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                        const isSelected = i % 7 === selectedDay;
                        const hasStudy = [1, 2, 4, 5, 7, 8, 9, 11, 12, 14, 15, 16, 18, 19, 21, 22, 23, 25, 26].includes(day);
                        return (
                            <motion.button
                                key={i}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSelectedDay(i % 7)}
                                style={{
                                    width: '100%', aspectRatio: '1', borderRadius: '8px', border: 'none',
                                    cursor: 'pointer', fontFamily: 'Inter', fontSize: '12px', fontWeight: isToday ? 700 : 500,
                                    background: isToday ? 'linear-gradient(135deg, var(--accent-saffron), var(--accent-orange))' : hasStudy ? 'rgba(255,107,43,0.08)' : 'transparent',
                                    color: isToday ? 'white' : hasStudy ? 'var(--accent-orange)' : 'var(--text-secondary)',
                                    position: 'relative',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}
                            >
                                {day}
                                {hasStudy && !isToday && (
                                    <div style={{ position: 'absolute', bottom: '2px', width: '3px', height: '3px', borderRadius: '50%', background: 'var(--accent-saffron)' }} />
                                )}
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* Daily Schedule */}
            <div>
                <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={14} color="var(--accent-saffron)" /> Today&apos;s Schedule
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {SAMPLE_SCHEDULE.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            style={{
                                padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-secondary)',
                                border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '12px',
                                cursor: 'pointer', transition: 'all 0.3s ease',
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,107,43,0.2)'; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--glass-border)'; }}
                        >
                            <div style={{
                                width: '4px', height: '36px', borderRadius: '2px',
                                background: item.priority === 'high' ? 'var(--accent-saffron)' : item.priority === 'medium' ? 'var(--accent-blue)' : 'var(--text-muted)',
                            }} />
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{item.subject}</span>
                                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.time}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                                    <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{item.topic}</span>
                                    <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Clock size={10} />{item.duration}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Weakness Heatmap */}
            <div>
                <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Zap size={14} color="var(--accent-orange)" /> Weakness Heatmap
                </h3>
                <div className="glass-card" style={{ padding: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '16px' }}>
                        {DAYS.map(d => (
                            <div key={d} style={{ textAlign: 'center', fontSize: '9px', color: 'var(--text-muted)', fontWeight: 600 }}>{d}</div>
                        ))}
                        {heatmapData.flat().map((val, i) => (
                            <motion.div
                                key={i}
                                className="heatmap-cell"
                                whileHover={{ scale: 1.3 }}
                                style={{
                                    aspectRatio: '1', borderRadius: '4px',
                                    background: `rgba(255, 107, 43, ${val * 0.12})`,
                                    border: '1px solid rgba(255,107,43,0.05)',
                                    cursor: 'pointer',
                                }}
                                title={`${val} hours studied`}
                            />
                        ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Less</span>
                        {[0.1, 0.25, 0.4, 0.6, 0.8].map((o, i) => (
                            <div key={i} style={{ width: '10px', height: '10px', borderRadius: '2px', background: `rgba(255,107,43,${o})` }} />
                        ))}
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>More</span>
                    </div>
                </div>
            </div>

            {/* Weak Topics */}
            <div>
                <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>🎯 Focus Areas</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {weakTopics.map((topic, i) => (
                        <div key={i} style={{
                            padding: '10px 14px', borderRadius: '10px',
                            background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        }}>
                            <span style={{ fontSize: '12px', fontWeight: 500 }}>{topic.name}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '60px', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${topic.weakness}%` }}
                                        transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                                        style={{ height: '100%', borderRadius: '2px', background: topic.color }}
                                    />
                                </div>
                                <span style={{ fontSize: '11px', fontWeight: 600, color: topic.color }}>{topic.weakness}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Exam Readiness */}
            <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ position: 'relative', width: '60px', height: '60px' }}>
                    <svg width={60} height={60} style={{ transform: 'rotate(-90deg)' }}>
                        <circle cx={30} cy={30} r={24} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth={5} />
                        <motion.circle cx={30} cy={30} r={24} fill="transparent" stroke="#10b981" strokeWidth={5} strokeLinecap="round" strokeDasharray={150.8} initial={{ strokeDashoffset: 150.8 }} animate={{ strokeDashoffset: 150.8 - (readinessScore / 100) * 150.8 }} transition={{ delay: 0.5, duration: 1.5 }} />
                    </svg>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '14px', fontWeight: 800, color: '#10b981' }}>{readinessScore}%</span>
                    </div>
                </div>
                <div>
                    <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Exam Readiness Score</h4>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>You need ~28 more hours studying weak topics to reach 90% readiness</p>
                </div>
            </div>
        </div>
    );
}
