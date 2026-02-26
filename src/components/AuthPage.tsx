'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Mail, Lock, Eye, EyeOff, ArrowRight, User, Check } from 'lucide-react';
import type { Translations } from '@/lib/translations';

interface AuthPageProps {
    t: Translations;
    onSignIn: (email: string, name: string) => void;
}

export default function AuthPage({ t, onSignIn }: AuthPageProps) {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setNotice('');

        if (!email || !password) {
            setError('Please fill in all required fields.');
            return;
        }

        if (isSignUp) {
            if (!fullName) {
                setError('Please enter your full name.');
                return;
            }
            if (password !== confirmPassword) {
                setError('Passwords do not match.');
                return;
            }
            if (!agreeTerms) {
                setError('Please agree to the Terms of Service.');
                return;
            }
        }

        setIsLoading(true);
        // Simulate auth
        setTimeout(() => {
            setIsLoading(false);
            onSignIn(email, fullName || email.split('@')[0]);
        }, 1500);
    };

    const handleSocialSignIn = (provider: string) => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            onSignIn(`user@${provider}.com`, 'Japinder Kaur');
        }, 1200);
    };

    const handleForgotPassword = useCallback(() => {
        setError('');
        if (!email.trim()) {
            setNotice('');
            setError('Please enter your email to reset your password.');
            return;
        }
        setNotice(`Password reset link sent to ${email}.`);
    }, [email]);

    return (
        <div
            onMouseMove={handleMouseMove}
            style={{
                position: 'fixed',
                inset: 0,
                background: '#050810',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 999,
            }}
        >
            {/* Animated background */}
            <motion.div
                animate={{
                    x: mousePos.x * 0.02 - 100,
                    y: mousePos.y * 0.02 - 100,
                }}
                transition={{ type: 'spring', damping: 30, stiffness: 60 }}
                style={{
                    position: 'absolute',
                    width: '600px',
                    height: '600px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,107,43,0.1) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    top: '5%',
                    left: '15%',
                    pointerEvents: 'none',
                }}
            />
            <motion.div
                animate={{
                    x: -mousePos.x * 0.015 + 50,
                    y: -mousePos.y * 0.015 + 50,
                }}
                transition={{ type: 'spring', damping: 30, stiffness: 50 }}
                style={{
                    position: 'absolute',
                    width: '500px',
                    height: '500px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    bottom: '10%',
                    right: '15%',
                    pointerEvents: 'none',
                }}
            />

            {/* Grid */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(255,107,43,0.02) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,107,43,0.02) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
                pointerEvents: 'none',
            }} />

            {/* Auth Card */}
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                style={{
                    width: '440px',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    background: 'rgba(15,20,40,0.8)',
                    backdropFilter: 'blur(40px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '24px',
                    padding: '40px',
                    position: 'relative',
                    zIndex: 10,
                    boxShadow: '0 20px 80px rgba(0,0,0,0.5)',
                }}
            >
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', justifyContent: 'center' }}>
                    <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        style={{
                            width: '48px', height: '48px', borderRadius: '14px',
                            background: 'linear-gradient(135deg, #ff6b2b, #ff8c42)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 0 20px rgba(255,107,43,0.3)',
                        }}
                    >
                        <Sparkles size={24} color="white" />
                    </motion.div>
                    <div>
                        <h2 style={{ fontSize: '22px', fontWeight: 900, letterSpacing: '-0.5px', fontFamily: 'Montserrat' }}>
                            <span style={{
                                background: 'linear-gradient(135deg, #ff6b2b, #ff8c42)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}>AMD</span>
                            <span style={{ color: '#f1f5f9' }}> AI</span>
                        </h2>
                    </div>
                </div>

                {/* Title */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={isSignUp ? 'signup' : 'signin'}
                        initial={{ opacity: 0, x: isSignUp ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isSignUp ? -20 : 20 }}
                        transition={{ duration: 0.3 }}
                        style={{ textAlign: 'center', marginBottom: '28px' }}
                    >
                        <h3 style={{
                            fontSize: '24px', fontWeight: 800, color: '#f1f5f9',
                            letterSpacing: '-0.5px', marginBottom: '8px',
                        }}>
                            {isSignUp ? t.createAccount : t.welcomeBack}
                        </h3>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>
                            {isSignUp ? t.signUp + ' to start learning' : t.signIn + ' to continue your journey'}
                        </p>
                    </motion.div>
                </AnimatePresence>

                {/* Social Sign-in */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                    {[
                        { name: 'Google', color: '#4285F4', icon: '🔵', label: t.signInWithGoogle },
                        { name: 'GitHub', color: '#333', icon: '⚫', label: t.signInWithGithub },
                        { name: 'Microsoft', color: '#00A4EF', icon: '🟦', label: t.signInWithMicrosoft },
                    ].map(provider => (
                        <motion.button
                            key={provider.name}
                            whileHover={{ scale: 1.02, borderColor: 'rgba(255,107,43,0.3)' }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSocialSignIn(provider.name.toLowerCase())}
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255,255,255,0.08)',
                                background: 'rgba(255,255,255,0.03)',
                                color: '#f1f5f9',
                                fontSize: '13px',
                                fontWeight: 600,
                                cursor: isLoading ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px',
                                fontFamily: 'Inter',
                                transition: 'all 0.3s ease',
                                opacity: isLoading ? 0.5 : 1,
                            }}
                        >
                            <span style={{ fontSize: '16px' }}>{provider.icon}</span>
                            {provider.label}
                        </motion.button>
                    ))}
                </div>

                {/* Divider */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '24px',
                }}>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                    <span style={{ fontSize: '12px', color: '#64748b' }}>{t.orContinueWith}</span>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {/* Full Name (sign up only) */}
                    <AnimatePresence>
                        {isSignUp && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <label style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px', display: 'block' }}>
                                    {t.fullName}
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <User size={16} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={e => setFullName(e.target.value)}
                                        placeholder="Japinder Kaur"
                                        style={{
                                            width: '100%',
                                            padding: '12px 14px 12px 42px',
                                            background: 'rgba(10,14,26,0.8)',
                                            border: '1px solid rgba(255,255,255,0.08)',
                                            borderRadius: '12px',
                                            color: '#f1f5f9',
                                            fontSize: '14px',
                                            fontFamily: 'Inter',
                                            outline: 'none',
                                            transition: 'all 0.3s ease',
                                            boxSizing: 'border-box',
                                        }}
                                        onFocus={e => e.target.style.borderColor = 'rgba(255,107,43,0.4)'}
                                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Email */}
                    <div>
                        <label style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px', display: 'block' }}>
                            {t.emailAddress}
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={16} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                style={{
                                    width: '100%',
                                    padding: '12px 14px 12px 42px',
                                    background: 'rgba(10,14,26,0.8)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '12px',
                                    color: '#f1f5f9',
                                    fontSize: '14px',
                                    fontFamily: 'Inter',
                                    outline: 'none',
                                    transition: 'all 0.3s ease',
                                    boxSizing: 'border-box',
                                }}
                                onFocus={e => e.target.style.borderColor = 'rgba(255,107,43,0.4)'}
                                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8' }}>{t.password}</label>
                            {!isSignUp && (
                                <button
                                    type="button"
                                    onClick={handleForgotPassword}
                                    style={{
                                    background: 'none', border: 'none', color: '#ff6b2b',
                                    fontSize: '12px', cursor: 'pointer', fontFamily: 'Inter',
                                    }}
                                >
                                    {t.forgotPassword}
                                </button>
                            )}
                        </div>
                        <div style={{ position: 'relative' }}>
                            <Lock size={16} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '12px 42px 12px 42px',
                                    background: 'rgba(10,14,26,0.8)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '12px',
                                    color: '#f1f5f9',
                                    fontSize: '14px',
                                    fontFamily: 'Inter',
                                    outline: 'none',
                                    transition: 'all 0.3s ease',
                                    boxSizing: 'border-box',
                                }}
                                onFocus={e => e.target.style.borderColor = 'rgba(255,107,43,0.4)'}
                                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', color: '#64748b', cursor: 'pointer',
                                    padding: 0,
                                }}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password (sign up only) */}
                    <AnimatePresence>
                        {isSignUp && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <label style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px', display: 'block' }}>
                                    {t.confirmPassword}
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Lock size={16} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={e => setConfirmPassword(e.target.value)}
                                        placeholder="••••••••"
                                        style={{
                                            width: '100%',
                                            padding: '12px 14px 12px 42px',
                                            background: 'rgba(10,14,26,0.8)',
                                            border: '1px solid rgba(255,255,255,0.08)',
                                            borderRadius: '12px',
                                            color: '#f1f5f9',
                                            fontSize: '14px',
                                            fontFamily: 'Inter',
                                            outline: 'none',
                                            transition: 'all 0.3s ease',
                                            boxSizing: 'border-box',
                                        }}
                                        onFocus={e => e.target.style.borderColor = 'rgba(255,107,43,0.4)'}
                                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Terms checkbox (sign up) */}
                    <AnimatePresence>
                        {isSignUp && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setAgreeTerms(!agreeTerms)}
                                    style={{
                                        width: '20px', height: '20px', borderRadius: '6px',
                                        border: `1px solid ${agreeTerms ? '#ff6b2b' : 'rgba(255,255,255,0.15)'}`,
                                        background: agreeTerms ? 'rgba(255,107,43,0.2)' : 'transparent',
                                        cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        transition: 'all 0.2s ease',
                                        flexShrink: 0,
                                    }}
                                >
                                    {agreeTerms && <Check size={12} color="#ff6b2b" />}
                                </button>
                                <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                                    {t.agreeTerms}{' '}
                                    <a href="#" style={{ color: '#ff6b2b', textDecoration: 'none' }}>{t.termsOfService}</a>
                                    {' & '}
                                    <a href="#" style={{ color: '#ff6b2b', textDecoration: 'none' }}>{t.privacyPolicy}</a>
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Error */}
                    <AnimatePresence>
                        {notice && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                style={{
                                    padding: '10px 14px',
                                    borderRadius: '10px',
                                    background: 'rgba(16,185,129,0.1)',
                                    border: '1px solid rgba(16,185,129,0.2)',
                                    color: '#10b981',
                                    fontSize: '12px',
                                }}
                            >
                                {notice}
                            </motion.div>
                        )}
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                style={{
                                    padding: '10px 14px',
                                    borderRadius: '10px',
                                    background: 'rgba(239,68,68,0.1)',
                                    border: '1px solid rgba(239,68,68,0.2)',
                                    color: '#ef4444',
                                    fontSize: '12px',
                                }}
                            >
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Submit */}
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(255,107,43,0.3)' }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isLoading}
                        style={{
                            width: '100%',
                            padding: '14px',
                            borderRadius: '12px',
                            border: 'none',
                            background: isLoading
                                ? 'rgba(255,107,43,0.4)'
                                : 'linear-gradient(135deg, #ff6b2b, #ff8c42)',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: 700,
                            cursor: isLoading ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            fontFamily: 'Inter',
                            marginTop: '4px',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 0 20px rgba(255,107,43,0.2)',
                        }}
                    >
                        {isLoading ? (
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                style={{
                                    width: '18px', height: '18px', borderRadius: '50%',
                                    border: '2px solid transparent', borderTopColor: 'white',
                                }}
                            />
                        ) : (
                            <>
                                {isSignUp ? t.signUp : t.signIn}
                                <ArrowRight size={16} />
                            </>
                        )}
                    </motion.button>
                </form>

                {/* Toggle sign in / sign up */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '20px',
                    fontSize: '13px',
                    color: '#64748b',
                }}>
                    {isSignUp ? t.alreadyHaveAccount : t.dontHaveAccount}{' '}
                    <button
                        onClick={() => { setIsSignUp(!isSignUp); setError(''); }}
                        style={{
                            background: 'none', border: 'none', color: '#ff6b2b',
                            cursor: 'pointer', fontWeight: 700, fontSize: '13px',
                            fontFamily: 'Inter',
                        }}
                    >
                        {isSignUp ? t.signIn : t.signUp}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
