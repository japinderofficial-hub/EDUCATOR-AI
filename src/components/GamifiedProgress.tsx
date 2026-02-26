'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BADGES } from '@/lib/constants';
import { Flame, Trophy, Target, Star, Crown, Gem, Sparkles } from 'lucide-react';

export default function GamifiedProgress() {
    const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

    const userLevel = 12;
    const xp = 2450;
    const nextLevelXp = 3000;
    const streak = 12;
    const totalPoints = 15600;
    const rank = 'Gold Scholar';

    const unlockedBadges = ['first-login', 'streak-7', 'quiz-ace', 'concept-master', 'speed-learner', 'night-owl'];

    const leaderboard = [
        { name: 'Aarav S.', xp: 18200, avatar: '🧑‍💻' },
        { name: 'Priya K.', xp: 17800, avatar: '👩‍🔬' },
        { name: 'You', xp: totalPoints, avatar: '⭐', isUser: true },
        { name: 'Rohit M.', xp: 14200, avatar: '🧑‍🎓' },
        { name: 'Sneha P.', xp: 13100, avatar: '👩‍💻' },
    ];

    return (
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', overflowY: 'auto' }}>
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>Achievements</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Track your learning journey</p>
            </div>

            {/* Level Card */}
            <div className="glass-card" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,107,43,0.06)', filter: 'blur(30px)' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{
                        width: '56px', height: '56px', borderRadius: '16px',
                        background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-orange))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '24px', fontWeight: 900, color: 'white',
                        boxShadow: 'var(--glow-saffron)',
                    }}>
                        {userLevel}
                    </div>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Crown size={14} color="#f59e0b" />
                            <span style={{ fontSize: '12px', color: '#f59e0b', fontWeight: 600 }}>{rank}</span>
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Level {userLevel}</h3>
                    </div>
                    <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                        <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--accent-saffron)' }}>{totalPoints.toLocaleString()}</div>
                        <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Total XP</div>
                    </div>
                </div>
                <div style={{ marginBottom: '6px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{xp} / {nextLevelXp} XP</span>
                    <span style={{ fontSize: '11px', color: 'var(--accent-saffron)', fontWeight: 600 }}>{Math.round((xp / nextLevelXp) * 100)}%</span>
                </div>
                <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(xp / nextLevelXp) * 100}%` }}
                        transition={{ delay: 0.3, duration: 1.2 }}
                        style={{ height: '100%', borderRadius: '3px', background: 'var(--gradient-saffron)' }}
                    />
                </div>
            </div>

            {/* Streak */}
            <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ fontSize: '36px', lineHeight: 1 }}
                >
                    🔥
                </motion.div>
                <div>
                    <div style={{ fontSize: '24px', fontWeight: 800 }}>{streak} Days</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Current streak • Best: 21 days</div>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '2px' }}>
                    {Array.from({ length: 7 }, (_, i) => (
                        <div key={i} style={{
                            width: '8px', height: '24px', borderRadius: '4px',
                            background: i < 5 ? 'var(--accent-saffron)' : 'rgba(255,255,255,0.05)',
                            opacity: i < 5 ? 0.5 + i * 0.1 : 1,
                        }} />
                    ))}
                </div>
            </div>

            {/* Badges */}
            <div>
                <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Trophy size={14} color="var(--accent-saffron)" /> Badges ({unlockedBadges.length}/{BADGES.length})
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                    {BADGES.map((badge) => {
                        const isUnlocked = unlockedBadges.includes(badge.id);
                        return (
                            <motion.div
                                key={badge.id}
                                whileHover={{ scale: 1.1, y: -4 }}
                                onMouseEnter={() => setHoveredBadge(badge.id)}
                                onMouseLeave={() => setHoveredBadge(null)}
                                style={{
                                    position: 'relative',
                                    aspectRatio: '1',
                                    borderRadius: '12px',
                                    background: isUnlocked ? 'rgba(255,107,43,0.08)' : 'rgba(255,255,255,0.02)',
                                    border: `1px solid ${isUnlocked ? 'rgba(255,107,43,0.2)' : 'rgba(255,255,255,0.04)'}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '20px',
                                    cursor: 'pointer',
                                    filter: isUnlocked ? 'none' : 'grayscale(1) opacity(0.3)',
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                {badge.icon}
                                {hoveredBadge === badge.id && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)',
                                            background: 'var(--bg-primary)', border: '1px solid var(--glass-border)',
                                            borderRadius: '8px', padding: '6px 10px', whiteSpace: 'nowrap', zIndex: 10,
                                            fontSize: '10px', fontWeight: 500, color: 'var(--text-secondary)',
                                        }}
                                    >
                                        {badge.name}
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Mini Leaderboard */}
            <div>
                <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Star size={14} color="var(--accent-blue)" /> Leaderboard
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {leaderboard.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            style={{
                                padding: '10px 14px', borderRadius: '10px',
                                background: (p as { isUser?: boolean }).isUser ? 'rgba(255,107,43,0.08)' : 'var(--bg-secondary)',
                                border: `1px solid ${(p as { isUser?: boolean }).isUser ? 'rgba(255,107,43,0.2)' : 'var(--glass-border)'}`,
                                display: 'flex', alignItems: 'center', gap: '10px',
                            }}
                        >
                            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', width: '20px' }}>#{i + 1}</span>
                            <span style={{ fontSize: '16px' }}>{p.avatar}</span>
                            <span style={{ fontSize: '13px', fontWeight: (p as { isUser?: boolean }).isUser ? 700 : 500, flex: 1, color: (p as { isUser?: boolean }).isUser ? 'var(--accent-saffron)' : 'var(--text-primary)' }}>{p.name}</span>
                            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>{p.xp.toLocaleString()} XP</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
