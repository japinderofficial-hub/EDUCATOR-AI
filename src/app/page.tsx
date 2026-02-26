'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar, { TopBar } from '@/components/Sidebar';
import AITutor from '@/components/AITutor';
import MasteryDashboard from '@/components/MasteryDashboard';
import AssignmentAnalyzer from '@/components/AssignmentAnalyzer';
import StudyPlanner from '@/components/StudyPlanner';
import IntegritySystem from '@/components/IntegritySystem';
import GamifiedProgress from '@/components/GamifiedProgress';
import LandingPage from '@/components/LandingPage';
import AuthPage from '@/components/AuthPage';
import ProfilePage from '@/components/ProfilePage';
import { getTranslations } from '@/lib/translations';

type AppStage = 'landing' | 'auth' | 'main' | 'profile';

// Memoized RightSidebar Component with better performance
const RightSidebar = React.memo(({ t }: { t: any }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      style={{ 
        width: '280px', 
        overflow: 'auto', 
        padding: '20px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '16px', 
        background: 'rgba(10, 14, 26, 0.3)',
        borderLeft: '1px solid var(--glass-border)',
      }}
    >
      <div>
        <h3 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {t.quickStats}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { label: t.todaysStudyTime, value: '2h 34m', color: '#ff6b2b', icon: '⏱️' },
            { label: t.conceptsMastered, value: '3 new', color: '#10b981', icon: '✅' },
            { label: t.questionsAsked, value: '12', color: '#3b82f6', icon: '💬' },
            { label: t.streak, value: '12 days 🔥', color: '#f59e0b', icon: '🔥' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, x: 4 }}
              style={{ 
                padding: '12px 14px', 
                borderRadius: '10px', 
                background: 'var(--bg-secondary)', 
                border: '1px solid var(--glass-border)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                cursor: 'default',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '14px' }}>{stat.icon}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{stat.label}</span>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: stat.color }}>{stat.value}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        style={{ 
          padding: '16px', 
          borderRadius: 'var(--radius)', 
          background: 'linear-gradient(135deg, rgba(255,107,43,0.08), rgba(168,85,247,0.08))', 
          border: '1px solid rgba(255,107,43,0.15)',
          cursor: 'default',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span style={{ fontSize: '14px' }}>💡</span>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-saffron)' }}>{t.aiInsight}</span>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: t.insightText }} />
      </motion.div>

      <div>
        <h3 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {t.recentActivity}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            { text: t.completedQuiz, time: '2h ago', icon: '✅' },
            { text: t.askedQuestions, time: '3h ago', icon: '💬' },
            { text: t.earnedBadge, time: '5h ago', icon: '🏆' },
          ].map((a, i) => (
            <motion.div
              key={i}
              whileHover={{ x: 4, opacity: 1 }}
              initial={{ opacity: 0.7 }}
              style={{ 
                padding: '8px 12px', 
                borderRadius: '8px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                fontSize: '11px', 
                color: 'var(--text-secondary)',
                transition: 'all 0.3s ease',
              }}
            >
              <span>{a.icon}</span>
              <span style={{ flex: 1 }}>{a.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

RightSidebar.displayName = 'RightSidebar';

export default function Home() {
  const [stage, setStage] = useState<AppStage>('landing');
  const [activePanel, setActivePanel] = useState('tutor');
  const [collapsed, setCollapsed] = useState(false);
  const [language, setLanguage] = useState('en');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [user, setUser] = useState<{ name: string, email: string } | null>(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lastTimeRef = useRef(Date.now());

  // Get current translations based on selected language
  const t = useMemo(() => getTranslations(language), [language]);

  // Optimized smooth cursor glow follow with requestAnimationFrame
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setGlowPos(prev => {
        const dx = mouseRef.current.x - prev.x;
        const dy = mouseRef.current.y - prev.y;
        const easing = Math.min(0.12 * (60 * deltaTime), 1);
        
        return {
          x: prev.x + dx * easing,
          y: prev.y + dy * easing,
        };
      });
      animRef.current = requestAnimationFrame(animate);
    };
    
    animRef.current = requestAnimationFrame(animate);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  // Memoized callbacks
  const handleLogin = useCallback((email: string, name: string) => {
    setUser({ email, name });
    setStage('main');
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setStage('landing');
  }, []);

  const handleGetStarted = useCallback(() => {
    setStage('auth');
  }, []);

  const handleProfileClick = useCallback(() => {
    setStage('profile');
  }, []);

  const handleBackFromProfile = useCallback(() => {
    setStage('main');
  }, []);

  // Main UI components map - memoized
  const panels = useMemo(() => ({
    mastery: <MasteryDashboard />,
    assignments: <AssignmentAnalyzer />,
    planner: <StudyPlanner />,
    integrity: <IntegritySystem />,
    achievements: <GamifiedProgress />,
  }), []);

  // Flow control based on stage
  return (
    <div className="noise-overlay" style={{ display: 'flex', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      {/* Background elements (always visible or stage-dependent) */}
      {(stage === 'main' || stage === 'profile') && (
        <>
          <div className="grid-bg" />
          <motion.div
            animate={{
              x: glowPos.x * 0.3,
              y: glowPos.y * 0.3,
            }}
            transition={{ type: 'spring', damping: 30, stiffness: 100 }}
            style={{
              position: 'fixed',
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              pointerEvents: 'none',
              zIndex: 1,
              background: `radial-gradient(circle, rgba(255, 107, 43, 0.06) 0%, rgba(59, 130, 246, 0.03) 40%, transparent 70%)`,
              transform: 'translate(-50%, -50%)',
              left: `${glowPos.x}px`,
              top: `${glowPos.y}px`,
            }}
          />
          <motion.div 
            className="orb orb-saffron" 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ width: '300px', height: '300px', top: '10%', left: '20%' }} 
          />
          <motion.div 
            className="orb orb-blue" 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            style={{ width: '250px', height: '250px', top: '60%', right: '10%' }} 
          />
          <motion.div 
            className="orb orb-purple" 
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            style={{ width: '200px', height: '200px', bottom: '20%', left: '40%' }} 
          />
        </>
      )}

      <AnimatePresence mode="wait">
        {stage === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            style={{ width: '100%', height: '100%' }}
          >
            <LandingPage onGetStarted={handleGetStarted} />
          </motion.div>
        )}

        {stage === 'auth' && (
          <motion.div
            key="auth"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            style={{ width: '100%', height: '100%' }}
          >
            <AuthPage t={t} onSignIn={handleLogin} />
          </motion.div>
        )}

        {stage === 'profile' && user && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            style={{ width: '100%', height: '100%', zIndex: 100 }}
          >
            <ProfilePage
              user={{
                ...user,
                joinedDate: 'Feb 2024',
                level: 12,
                xp: 14500,
                courses: 8,
                certificates: 3
              }}
              t={t}
              onLogout={handleLogout}
              onBack={handleBackFromProfile}
            />
          </motion.div>
        )}

        {stage === 'main' && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', width: '100%', height: '100%' }}
          >
            {/* Sidebar */}
            <Sidebar
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              collapsed={collapsed}
              setCollapsed={setCollapsed}
              language={language}
            />

            {/* Main Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 2, minWidth: 0 }}>
              <TopBar
                language={language}
                setLanguage={setLanguage}
                voiceEnabled={voiceEnabled}
                setVoiceEnabled={setVoiceEnabled}
                onAvatarClick={handleProfileClick}
                userName={user?.name || 'User'}
              />

              <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
                <div style={{ flex: 1, borderRight: '1px solid var(--glass-border)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePanel}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                    >
                      {activePanel === 'tutor' ? (
                        <AITutor voiceEnabled={voiceEnabled} language={language} />
                      ) : (
                        panels[activePanel]
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Sidebar - Quick Stats */}
                <RightSidebar t={t} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
