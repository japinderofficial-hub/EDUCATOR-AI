'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
    User, Mail, Calendar, Award, BookOpen, Settings,
    LogOut, ChevronRight, Shield, Bell, Moon, Heart,
    Camera, Edit2, Zap, Star
} from 'lucide-react';
import { Translations } from '@/lib/translations';

interface ProfilePageProps {
    user: {
        name: string;
        email: string;
        avatar?: string;
        joinedDate: string;
        level: number;
        xp: number;
        courses: number;
        certificates: number;
    };
    t: Translations;
    onLogout: () => void;
    onBack: () => void;
}

interface MenuItem {
    label: string;
    icon: any;
    color: string;
    value?: string;
    toggle?: boolean;
}

interface MenuGroup {
    title: string;
    items: MenuItem[];
}

export default function ProfilePage({ user, t, onLogout, onBack }: ProfilePageProps) {
    const [displayName, setDisplayName] = useState(user.name);
    const [avatarUrl, setAvatarUrl] = useState<string | null>(user.avatar ?? null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleEditName = () => {
        const nextName = window.prompt(t.editProfile, displayName);
        if (nextName && nextName.trim()) {
            setDisplayName(nextName.trim());
        }
    };

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                setAvatarUrl(reader.result);
            }
        };
        reader.readAsDataURL(file);
    };

    const stats = [
        { label: t.level, value: user.level, icon: Zap, color: '#ff6b2b' },
        { label: t.totalXP, value: user.xp.toLocaleString(), icon: Star, color: '#f59e0b' },
        { label: t.coursesEnrolled, value: user.courses, icon: BookOpen, color: '#3b82f6' },
        { label: t.certificatesEarned, value: user.certificates, icon: Award, color: '#10b981' },
    ];

    const menuGroups: MenuGroup[] = [
        {
            title: t.accountSettings,
            items: [
                { label: t.editProfile, icon: User, color: '#64748b' },
                { label: t.email, value: user.email, icon: Mail, color: '#64748b' },
                { label: t.notificationSettings, icon: Bell, color: '#64748b' },
            ]
        },
        {
            title: t.privacySettings,
            items: [
                { label: t.privacySettings, icon: Shield, color: '#64748b' },
                { label: t.darkMode, icon: Moon, color: '#64748b', toggle: true },
            ]
        }
    ];

    return (
        <div style={{
            height: '100%',
            overflowY: 'auto',
            padding: '40px',
            background: 'var(--bg-primary)',
            position: 'relative',
        }}>
            {/* Back Button */}
            <motion.button
                whileHover={{ x: -10 }}
                onClick={onBack}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--accent-saffron)',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginBottom: '32px',
                    fontFamily: 'Inter',
                }}
            >
                <div style={{ transform: 'rotate(180deg)', display: 'flex' }}>
                    <ChevronRight size={18} />
                </div>
                {t.back}
            </motion.button>

            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                {/* Header Section */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '32px',
                    marginBottom: '48px',
                    position: 'relative'
                }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '32px',
                            background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-purple))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '48px',
                            fontWeight: 800,
                            color: 'white',
                            boxShadow: 'var(--glow-saffron)',
                            overflow: 'hidden',
                        }}>
                            {avatarUrl ? (
                                <img
                                    src={avatarUrl}
                                    alt={displayName}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            ) : (
                                displayName[0].toUpperCase()
                            )}
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleAvatarClick}
                            style={{
                                position: 'absolute',
                                bottom: '-8px',
                                right: '-8px',
                                width: '36px',
                                height: '36px',
                                borderRadius: '12px',
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--glass-border)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                                boxShadow: 'var(--glass-shadow)',
                            }}
                        >
                            <Camera size={18} />
                        </motion.button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            style={{ display: 'none' }}
                        />
                    </div>

                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-1px' }}>
                                {displayName}
                            </h1>
                            <motion.button
                                whileHover={{ color: 'var(--accent-saffron)' }}
                                onClick={handleEditName}
                                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                            >
                                <Edit2 size={18} />
                            </motion.button>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginBottom: '12px' }}>
                            {user.email}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '14px' }}>
                                <Calendar size={14} />
                                {t.joinedDate} {user.joinedDate}
                            </div>
                        </div>
                    </div>

                    <div style={{ marginLeft: 'auto' }}>
                        <motion.button
                            whileHover={{ scale: 1.02, background: 'rgba(239, 68, 68, 0.1)' }}
                            whileTap={{ scale: 0.98 }}
                            onClick={onLogout}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '12px 24px',
                                borderRadius: '14px',
                                background: 'rgba(239, 68, 68, 0.05)',
                                border: '1px solid rgba(239, 68, 68, 0.2)',
                                color: '#ef4444',
                                fontSize: '14px',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                fontFamily: 'Inter',
                            }}
                        >
                            <LogOut size={18} />
                            {t.logout}
                        </motion.button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '20px',
                    marginBottom: '48px'
                }}>
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card"
                            style={{ padding: '24px', textAlign: 'center' }}
                        >
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '14px',
                                background: `${stat.color}15`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 16px',
                                color: stat.color,
                            }}>
                                <stat.icon size={24} />
                            </div>
                            <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                                {stat.value}
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Settings Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
                    {menuGroups.map((group, i) => (
                        <div key={i}>
                            <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '20px', paddingLeft: '4px' }}>
                                {group.title}
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {group.items.map((item, j) => (
                                    <motion.div
                                        key={j}
                                        whileHover={{ x: 5, background: 'rgba(255,255,255,0.03)' }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '16px 20px',
                                            borderRadius: '16px',
                                            background: 'var(--bg-secondary)',
                                            border: '1px solid var(--glass-border)',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <div style={{ color: item.color }}>
                                                <item.icon size={20} />
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                                    {item.label}
                                                </div>
                                                {item.value && (
                                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                                                        {item.value}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        {item.toggle ? (
                                            <div style={{
                                                width: '40px',
                                                height: '24px',
                                                borderRadius: '12px',
                                                background: 'var(--accent-saffron)',
                                                position: 'relative',
                                            }}>
                                                <div style={{
                                                    position: 'absolute',
                                                    right: '4px',
                                                    top: '4px',
                                                    width: '16px',
                                                    height: '16px',
                                                    borderRadius: '50%',
                                                    background: 'white',
                                                }} />
                                            </div>
                                        ) : (
                                            <ChevronRight size={16} color="var(--text-muted)" />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

