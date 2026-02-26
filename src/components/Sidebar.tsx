'use client';

import React, { useState, useMemo, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LANGUAGES } from '@/lib/constants';
import { getTranslations } from '@/lib/translations';
import {
    Brain, BookOpen, Calendar, BarChart3, Shield, Award,
    LogOut, Search, Bell, Globe,
    ChevronDown, X, Sparkles, Menu, Mic, MicOff
} from 'lucide-react';

interface SidebarProps {
    activePanel: string;
    setActivePanel: (panel: string) => void;
    collapsed: boolean;
    setCollapsed: (c: boolean) => void;
    language: string;
}

// Memoized NavItem Component
const NavItem = memo(({ item, isActive, collapsed, onClick }: any) => (
    <motion.button
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`sidebar-item ${isActive ? 'active' : ''}`}
        style={{
            border: 'none',
            background: isActive ? 'rgba(255,107,43,0.1)' : 'transparent',
            fontFamily: 'Inter',
            justifyContent: collapsed ? 'center' : 'flex-start',
            padding: collapsed ? '12px' : '12px 16px',
        }}
    >
        <item.icon size={18} color={isActive ? item.color : undefined} />
        {!collapsed && (
            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
            >
                {item.label}
            </motion.span>
        )}
    </motion.button>
));
NavItem.displayName = 'NavItem';

const LogoSection = memo(({ collapsed }: { collapsed: boolean }) => (
    <div style={{ 
        padding: collapsed ? '20px 14px' : '20px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        borderBottom: '1px solid var(--glass-border)' 
    }}>
        <motion.div
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            style={{
                width: '40px', 
                height: '40px', 
                borderRadius: '12px',
                background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-orange))',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: 'var(--glow-saffron)', 
                flexShrink: 0,
            }}
        >
            <Sparkles size={20} color="white" />
        </motion.div>
        {!collapsed && (
            <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
            >
                <h1 style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '-0.5px' }}>
                    <span className="gradient-text">AMD</span>
                    <span style={{ color: 'var(--text-primary)' }}> AI</span>
                </h1>
                <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '-2px' }}>Education Platform</p>
            </motion.div>
        )}
    </div>
));
LogoSection.displayName = 'LogoSection';

export default function Sidebar({ activePanel, setActivePanel, collapsed, setCollapsed, language }: SidebarProps) {
    const t = useMemo(() => getTranslations(language), [language]);

    const NAV_ITEMS = useMemo(() => [
        { id: 'tutor', label: t.aiTutor, icon: Brain, color: '#ff6b2b' },
        { id: 'mastery', label: t.mastery, icon: BarChart3, color: '#3b82f6' },
        { id: 'assignments', label: t.analyzer, icon: BookOpen, color: '#a855f7' },
        { id: 'planner', label: t.planner, icon: Calendar, color: '#10b981' },
        { id: 'integrity', label: t.integrity, icon: Shield, color: '#ec4899' },
        { id: 'achievements', label: t.achievements, icon: Award, color: '#f59e0b' },
    ], [t]);

    return (
        <motion.div
            animate={{ width: collapsed ? '68px' : '220px' }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{
                height: '100vh',
                background: 'var(--bg-secondary)',
                borderRight: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                zIndex: 10,
                flexShrink: 0,
                overflow: 'hidden',
            }}
        >
            <LogoSection collapsed={collapsed} />

            {/* Nav */}
            <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {NAV_ITEMS.map(item => (
                    <NavItem
                        key={item.id}
                        item={item}
                        isActive={activePanel === item.id}
                        collapsed={collapsed}
                        onClick={() => setActivePanel(item.id)}
                    />
                ))}
            </nav>

            {/* Collapse toggle */}
            <div style={{ padding: '12px 10px', borderTop: '1px solid var(--glass-border)' }}>
                <motion.button
                    whileHover={{ x: 2 }}
                    onClick={() => setCollapsed(!collapsed)}
                    className="sidebar-item"
                    style={{
                        border: 'none', 
                        background: 'transparent', 
                        fontFamily: 'Inter', 
                        width: '100%',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        padding: collapsed ? '12px' : '12px 16px',
                    }}
                >
                    <Menu size={18} />
                    {!collapsed && <span>{t.collapse}</span>}
                </motion.button>
            </div>
        </motion.div>
    );
}

// Memoized Language Dropdown
const LanguageDropdown = memo(({ langOpen, setLangOpen, language, setLanguage, currentLang, t }: any) => (
    <div style={{ position: 'relative' }}>
        <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setLangOpen(!langOpen)}
            style={{
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                padding: '8px 14px', 
                borderRadius: '10px',
                background: 'var(--bg-secondary)', 
                border: '1px solid var(--glass-border)',
                cursor: 'pointer', 
                color: 'var(--text-primary)',
                fontFamily: 'Inter', 
                fontSize: '12px', 
                fontWeight: 500,
                transition: 'all 0.3s ease',
            }}
        >
            <Globe size={14} color="var(--accent-blue)" />
            {currentLang?.nativeName || 'English'}
            <motion.div animate={{ rotate: langOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronDown size={12} color="var(--text-muted)" />
            </motion.div>
        </motion.button>
        <AnimatePresence>
            {langOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    style={{
                        position: 'absolute', 
                        top: '100%', 
                        right: 0, 
                        marginTop: '8px',
                        width: '200px', 
                        maxHeight: '300px', 
                        overflowY: 'auto',
                        background: 'var(--bg-secondary)', 
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px', 
                        padding: '6px', 
                        zIndex: 100,
                        boxShadow: 'var(--glass-shadow)',
                    }}
                >
                    {LANGUAGES.map(lang => (
                        <motion.button
                            key={lang.code}
                            whileHover={{ x: 4, background: 'rgba(255,107,43,0.1)' }}
                            onClick={() => { 
                                setLanguage(lang.code); 
                                setLangOpen(false); 
                            }}
                            style={{
                                width: '100%', 
                                padding: '8px 12px', 
                                borderRadius: '8px',
                                background: language === lang.code ? 'rgba(255,107,43,0.1)' : 'transparent',
                                border: 'none', 
                                cursor: 'pointer',
                                display: 'flex', 
                                justifyContent: 'space-between',
                                fontFamily: 'Inter', 
                                fontSize: '12px',
                                color: language === lang.code ? 'var(--accent-saffron)' : 'var(--text-primary)',
                                transition: 'all 0.2s',
                            }}
                        >
                            <span>{lang.name}</span>
                            <span style={{ color: 'var(--text-muted)' }}>{lang.nativeName}</span>
                        </motion.button>
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    </div>
));
LanguageDropdown.displayName = 'LanguageDropdown';

export const TopBar = memo(({
    language,
    setLanguage,
    voiceEnabled,
    setVoiceEnabled,
    onAvatarClick,
    userName
}: {
    language: string;
    setLanguage: (l: string) => void;
    voiceEnabled: boolean;
    setVoiceEnabled: (v: boolean) => void;
    onAvatarClick: () => void;
    userName: string;
}) => {
    const [langOpen, setLangOpen] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);
    const t = useMemo(() => getTranslations(language), [language]);
    const currentLang = useMemo(() => LANGUAGES.find(l => l.code === language), [language]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                height: '60px',
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 24px',
                gap: '16px',
                background: 'linear-gradient(135deg, rgba(10, 14, 26, 0.7), rgba(15, 20, 40, 0.5))',
                backdropFilter: 'blur(20px)',
                zIndex: 10,
            }}
        >
            {/* Search */}
            <div style={{ flex: 1, maxWidth: '400px', position: 'relative' }}>
                <motion.div
                    animate={{ scale: searchFocused ? 1.05 : 1 }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '100%',
                    }}
                >
                    <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', zIndex: 2 }} />
                    <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                        style={{
                            width: '100%',
                            padding: '10px 14px 10px 38px',
                            background: 'var(--bg-secondary)',
                            border: `2px solid ${searchFocused ? 'rgba(255,107,43,0.3)' : 'var(--glass-border)'}`,
                            borderRadius: '10px',
                            color: 'var(--text-primary)',
                            fontFamily: 'Inter',
                            fontSize: '13px',
                            outline: 'none',
                            transition: 'all 0.3s ease',
                        }}
                    />
                </motion.div>
            </div>

            <div style={{ flex: 1 }} />

            {/* Language Toggle */}
            <LanguageDropdown
                langOpen={langOpen}
                setLangOpen={setLangOpen}
                language={language}
                setLanguage={setLanguage}
                currentLang={currentLang}
                t={t}
            />

            {/* Voice Toggle */}
            <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                style={{
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '10px',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    background: voiceEnabled ? 'rgba(255,107,43,0.1)' : 'var(--bg-secondary)',
                    border: `1px solid ${voiceEnabled ? 'rgba(255,107,43,0.3)' : 'var(--glass-border)'}`,
                    cursor: 'pointer',
                    color: voiceEnabled ? 'var(--accent-saffron)' : 'var(--text-muted)',
                    transition: 'all 0.3s ease',
                    boxShadow: voiceEnabled ? '0 0 12px rgba(255,107,43,0.2)' : 'none',
                }}
            >
                {voiceEnabled ? <Mic size={16} /> : <MicOff size={16} />}
            </motion.button>

            {/* Notifications */}
            <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                style={{
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '10px',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    background: 'var(--bg-secondary)', 
                    border: '1px solid var(--glass-border)',
                    cursor: 'pointer', 
                    color: 'var(--text-muted)', 
                    position: 'relative',
                    transition: 'all 0.3s ease',
                }}
            >
                <Bell size={16} />
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                        position: 'absolute', 
                        top: '6px', 
                        right: '6px',
                        width: '8px', 
                        height: '8px', 
                        borderRadius: '50%',
                        background: 'var(--accent-saffron)',
                        boxShadow: '0 0 8px rgba(255,107,43,0.5)',
                    }} 
                />
            </motion.button>

            {/* Avatar */}
            <motion.div
                whileHover={{ scale: 1.1, boxShadow: 'var(--glow-saffron)' }}
                whileTap={{ scale: 0.95 }}
                onClick={onAvatarClick}
                style={{
                    width: '36px', 
                    height: '36px', 
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-purple))',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontSize: '14px', 
                    fontWeight: 700, 
                    color: 'white', 
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s ease',
                }}
            >
                {userName[0].toUpperCase()}
            </motion.div>
        </motion.div>
    );
});
TopBar.displayName = 'TopBar';
