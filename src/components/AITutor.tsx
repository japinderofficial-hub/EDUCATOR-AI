'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Brain, BookOpen, Calendar, BarChart3, Shield, Mic, Globe,
    Send, Sparkles, ChevronDown, ChevronRight, Lightbulb,
    MessageSquare, Zap, Target, Award, TrendingUp, Clock,
    Volume2, VolumeX, ToggleLeft, ToggleRight, Copy, ThumbsUp,
    ThumbsDown, RefreshCw, BookMarked
} from 'lucide-react';
import { useRipple } from '@/hooks/useRipple';
import { generateResponse } from '@/lib/responseGenerator';

interface Message {
    id: string;
    role: 'user' | 'ai';
    content: string;
    timestamp: Date;
    type?: 'text' | 'step' | 'hint' | 'evaluation';
    steps?: StepContent[];
    isStreaming?: boolean;
}

interface StepContent {
    title: string;
    content: string;
    isExpanded?: boolean;
}

const SAMPLE_CONVERSATIONS: Message[] = [
    {
        id: '1',
        role: 'user',
        content: 'Explain the concept of derivatives in calculus with examples',
        timestamp: new Date(Date.now() - 300000),
        type: 'text'
    },
    {
        id: '2',
        role: 'ai',
        content: '',
        timestamp: new Date(Date.now() - 290000),
        type: 'step',
        steps: [
            {
                title: '🎯 Concept Overview',
                content: 'A derivative represents the **rate of change** of a function. Think of it as measuring how fast something is changing at any given point.\n\n**Real-world analogy:** If your position is a function of time, the derivative gives you your velocity — how fast you\'re moving at each instant.',
                isExpanded: true,
            },
            {
                title: '📐 Mathematical Definition',
                content: 'The derivative of f(x) is defined as:\n\n**f\'(x) = lim(h→0) [f(x+h) - f(x)] / h**\n\nThis is called the "limit definition" of a derivative. It measures the slope of the tangent line to the curve at point x.',
                isExpanded: true,
            },
            {
                title: '✨ Basic Rules',
                content: '• **Power Rule:** d/dx(xⁿ) = nxⁿ⁻¹\n• **Constant Rule:** d/dx(c) = 0\n• **Sum Rule:** d/dx(f+g) = f\' + g\'\n• **Product Rule:** d/dx(fg) = f\'g + fg\'\n• **Chain Rule:** d/dx(f(g(x))) = f\'(g(x)) · g\'(x)',
                isExpanded: false,
            },
            {
                title: '💡 Worked Example',
                content: '**Find the derivative of f(x) = 3x² + 2x - 5**\n\nUsing the power rule:\n• d/dx(3x²) = 6x\n• d/dx(2x) = 2\n• d/dx(-5) = 0\n\n**f\'(x) = 6x + 2** ✅\n\nAt x=1: f\'(1) = 6(1) + 2 = 8\nThis means the function is increasing at a rate of 8 units per unit change in x.',
                isExpanded: false,
            },
            {
                title: '🧠 Check Your Understanding',
                content: '**Try these:**\n1. Find d/dx(x³ + 4x)\n2. Find d/dx(5x⁴ - 2x² + 1)\n3. What does f\'(x) = 0 tell you about the graph?\n\n*Toggle Explain Mode for step-by-step solutions.*',
                isExpanded: false,
            }
        ]
    }
];

interface AITutorProps {
    voiceEnabled: boolean;
    language: string;
}

export default function AITutor({ voiceEnabled, language }: AITutorProps) {
    const [messages, setMessages] = useState<Message[]>(SAMPLE_CONVERSATIONS);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [explainMode, setExplainMode] = useState(true);
    const [isRecording, setIsRecording] = useState(false);
    const [messageFeedback, setMessageFeedback] = useState<Record<string, 'up' | 'down' | null>>({});
    const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({
        '2-0': true,
        '2-1': true,
    });
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);
    const createRipple = useRipple();

    // Voice Synthesis logic
    const speak = (text: string) => {
        if (!voiceEnabled || !text) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language;
        const voices = window.speechSynthesis.getVoices();
        const voice = voices.find(v => v.lang.startsWith(language));
        if (voice) utterance.voice = voice;
        window.speechSynthesis.speak(utterance);
    };

    // Speech Recognition setup
    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = language;

            recognition.onresult = (event: any) => {
                let transcript = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }
                setInput(transcript);
            };

            recognition.onerror = () => setIsRecording(false);
            recognition.onend = () => setIsRecording(false);
            recognitionRef.current = recognition;
        }
    }, [language]);

    const toggleRecording = () => {
        if (!recognitionRef.current) return;
        if (isRecording) {
            recognitionRef.current.stop();
        } else {
            recognitionRef.current.start();
            setIsRecording(true);
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const toggleStep = (messageId: string, stepIndex: number) => {
        const key = `${messageId}-${stepIndex}`;
        setExpandedSteps(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const getMessageText = (message: Message) => {
        if (message.content) return message.content;
        if (message.steps && message.steps.length > 0) {
            return message.steps.map(step => `${step.title}\n${step.content}`).join('\n\n');
        }
        return '';
    };

    const regenerateFromMessage = (messageId: string) => {
        const idx = messages.findIndex(m => m.id === messageId);
        const userMessage = [...messages].slice(0, idx).reverse().find(m => m.role === 'user');
        if (!userMessage) return;

        setIsTyping(true);
        setTimeout(() => {
            const responseSteps = generateResponse(userMessage.content);
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                content: '',
                timestamp: new Date(),
                type: 'step',
                steps: responseSteps,
            };

            setMessages(prev => [...prev, aiMessage]);

            if (voiceEnabled) {
                const speechText = responseSteps.map(s => s.title + ". " + s.content).join(". ");
                speak(speechText);
            }

            const newExpanded: Record<string, boolean> = {};
            responseSteps.forEach((step, stepIdx) => {
                if (stepIdx < 3 || step.isExpanded) {
                    newExpanded[`${aiMessage.id}-${stepIdx}`] = true;
                }
            });
            setExpandedSteps(prev => ({ ...prev, ...newExpanded }));
            setIsTyping(false);
        }, 1200);
    };

    const handleMessageAction = async (action: string, message: Message) => {
        if (action === 'Copy') {
            const text = getMessageText(message);
            if (!text) return;
            try {
                await navigator.clipboard.writeText(text);
            } catch {
                window.alert('Copy failed. Please try again.');
            }
            return;
        }

        if (action === 'Helpful') {
            setMessageFeedback(prev => ({ ...prev, [message.id]: 'up' }));
            return;
        }

        if (action === 'Not helpful') {
            setMessageFeedback(prev => ({ ...prev, [message.id]: 'down' }));
            return;
        }

        if (action === 'Regenerate') {
            regenerateFromMessage(message.id);
            return;
        }

        if (action === 'Save') {
            const text = getMessageText(message);
            if (!text) return;
            const existing = JSON.parse(localStorage.getItem('amd-ai-saved') || '[]');
            existing.push({ id: message.id, content: text, ts: Date.now() });
            localStorage.setItem('amd-ai-saved', JSON.stringify(existing));
        }
    };

    const handleSend = () => {
        if (!input.trim()) return;

        if (isRecording && recognitionRef.current) {
            recognitionRef.current.stop();
        }

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date(),
            type: 'text'
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Generate detailed, topic-aware AI response
        const queryText = input;
        setTimeout(() => {
            const responseSteps = generateResponse(queryText);
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                content: '',
                timestamp: new Date(),
                type: 'step',
                steps: responseSteps,
            };

            setMessages(prev => [...prev, aiMessage]);

            // Speak the AI response if global voice is enabled
            if (voiceEnabled) {
                const speechText = responseSteps.map(s => s.title + ". " + s.content).join(". ");
                speak(speechText);
            }

            // Auto-expand the first 3 sections for detailed view
            const newExpanded: Record<string, boolean> = {};
            responseSteps.forEach((step, idx) => {
                if (idx < 3 || step.isExpanded) {
                    newExpanded[`${aiMessage.id}-${idx}`] = true;
                }
            });
            setExpandedSteps(prev => ({ ...prev, ...newExpanded }));
            setIsTyping(false);
        }, 1800);
    };

    const suggestedQuestions = [
        "Explain integration by parts",
        "What are Newton's laws?",
        "Help me understand recursion",
        "Solve: 2x² + 3x - 5 = 0"
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Header */}
            <div style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(10, 14, 26, 0.5)',
                backdropFilter: 'blur(10px)',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-orange))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <Brain size={20} color="white" />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                            AI Tutor
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{
                                width: '6px', height: '6px', borderRadius: '50%',
                                background: '#10b981',
                                boxShadow: '0 0 8px rgba(16, 185, 129, 0.5)'
                            }} />
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                                Online • Adaptive Mode
                            </span>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* Explain Mode Toggle */}
                    <button
                        onClick={() => setExplainMode(!explainMode)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            padding: '6px 12px', borderRadius: '8px',
                            background: explainMode ? 'rgba(255, 107, 43, 0.1)' : 'transparent',
                            border: `1px solid ${explainMode ? 'rgba(255, 107, 43, 0.3)' : 'var(--glass-border)'}`,
                            cursor: 'pointer', color: explainMode ? 'var(--accent-saffron)' : 'var(--text-muted)',
                            fontSize: '12px', fontFamily: 'Inter', fontWeight: 500,
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <Lightbulb size={14} />
                        Explain Mode
                        {explainMode ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                    </button>

                    {/* Global Voice Status Indicator */}
                    <div
                        title={voiceEnabled ? "Voice Enabled (Global Setting)" : "Voice Disabled (Global Setting)"}
                        style={{
                            width: '36px', height: '36px', borderRadius: '10px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: voiceEnabled ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                            border: `1px solid ${voiceEnabled ? 'rgba(59, 130, 246, 0.3)' : 'var(--glass-border)'}`,
                            color: voiceEnabled ? 'var(--accent-blue)' : 'var(--text-muted)',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                    </div>
                </div>
            </div>

            {/* Messages Area */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
            }}>
                <AnimatePresence mode="popLayout">
                    {messages.map((message) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            style={{
                                display: 'flex',
                                justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                            }}
                        >
                            {message.role === 'user' ? (
                                <div style={{
                                    maxWidth: '70%',
                                    padding: '14px 18px',
                                    borderRadius: '16px 16px 4px 16px',
                                    background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-orange))',
                                    color: 'white',
                                    fontSize: '14px',
                                    lineHeight: '1.6',
                                    fontWeight: 500,
                                }}>
                                    {message.content}
                                </div>
                            ) : (
                                <div style={{ maxWidth: '85%', display: 'flex', gap: '12px' }}>
                                    <div style={{
                                        width: '32px', height: '32px', borderRadius: '10px',
                                        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0, border: '1px solid rgba(59, 130, 246, 0.2)',
                                    }}>
                                        <Sparkles size={16} color="#60a5fa" />
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {message.steps?.map((step, idx) => {
                                            const isExpanded = expandedSteps[`${message.id}-${idx}`] ?? step.isExpanded;
                                            return (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    style={{
                                                        background: 'var(--bg-secondary)',
                                                        border: '1px solid var(--glass-border)',
                                                        borderRadius: '12px',
                                                        overflow: 'hidden',
                                                        transition: 'border-color 0.3s ease',
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255, 107, 43, 0.2)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--glass-border)';
                                                    }}
                                                >
                                                    <button
                                                        onClick={() => toggleStep(message.id, idx)}
                                                        style={{
                                                            width: '100%', padding: '12px 16px',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                                            background: 'transparent', border: 'none',
                                                            cursor: 'pointer', color: 'var(--text-primary)',
                                                            fontFamily: 'Inter', fontSize: '13px', fontWeight: 600,
                                                        }}
                                                    >
                                                        <span>{step.title}</span>
                                                        <motion.div
                                                            animate={{ rotate: isExpanded ? 90 : 0 }}
                                                            transition={{ duration: 0.2 }}
                                                        >
                                                            <ChevronRight size={14} color="var(--text-muted)" />
                                                        </motion.div>
                                                    </button>
                                                    <AnimatePresence>
                                                        {isExpanded && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                transition={{ duration: 0.3 }}
                                                                style={{ overflow: 'hidden' }}
                                                            >
                                                                <div style={{
                                                                    padding: '0 16px 14px',
                                                                    fontSize: '13px',
                                                                    lineHeight: '1.8',
                                                                    color: 'var(--text-secondary)',
                                                                    whiteSpace: 'pre-line',
                                                                }}>
                                                                    {step.content.split('**').map((part, i) =>
                                                                        i % 2 === 1
                                                                            ? <strong key={i} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{part}</strong>
                                                                            : <span key={i}>{part}</span>
                                                                    )}
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </motion.div>
                                            );
                                        })}
                                        {/* Action buttons */}
                                        <div style={{ display: 'flex', gap: '8px', paddingTop: '4px' }}>
                                            {[
                                                { icon: Copy, label: 'Copy' },
                                                { icon: ThumbsUp, label: 'Helpful' },
                                                { icon: ThumbsDown, label: 'Not helpful' },
                                                { icon: RefreshCw, label: 'Regenerate' },
                                                { icon: BookMarked, label: 'Save' },
                                            ].map(({ icon: Icon, label }) => (
                                                (() => {
                                                    const isUp = label === 'Helpful' && messageFeedback[message.id] === 'up';
                                                    const isDown = label === 'Not helpful' && messageFeedback[message.id] === 'down';
                                                    const activeColor = isUp ? 'var(--accent-saffron)' : isDown ? '#ef4444' : 'var(--text-muted)';
                                                    const activeBorder = isUp ? 'rgba(255,107,43,0.4)' : isDown ? 'rgba(239,68,68,0.4)' : 'transparent';
                                                    return (
                                                <button
                                                    key={label}
                                                    title={label}
                                                    onClick={() => handleMessageAction(label, message)}
                                                    style={{
                                                        width: '28px', height: '28px', borderRadius: '6px',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        background: 'transparent', border: `1px solid ${activeBorder}`,
                                                        cursor: 'pointer', color: activeColor,
                                                        transition: 'all 0.2s ease',
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                                                        (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        (e.currentTarget as HTMLElement).style.background = 'transparent';
                                                        (e.currentTarget as HTMLElement).style.color = activeColor;
                                                    }}
                                                >
                                                    <Icon size={13} />
                                                </button>
                                                    );
                                                })()
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                <AnimatePresence>
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '12px',
                                padding: '12px 16px',
                            }}
                        >
                            <div style={{
                                width: '32px', height: '32px', borderRadius: '10px',
                                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '1px solid rgba(59, 130, 246, 0.2)',
                            }}>
                                <Sparkles size={16} color="#60a5fa" />
                            </div>
                            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                <div className="typing-dot" />
                                <div className="typing-dot" />
                                <div className="typing-dot" />
                            </div>
                            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                Analyzing & preparing response...
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            <div style={{
                padding: '8px 20px',
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
            }}>
                {suggestedQuestions.map((q, i) => (
                    <motion.button
                        key={i}
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setInput(q)}
                        style={{
                            padding: '6px 14px',
                            borderRadius: '20px',
                            background: 'rgba(255, 107, 43, 0.06)',
                            border: '1px solid rgba(255, 107, 43, 0.15)',
                            color: 'var(--accent-orange)',
                            fontSize: '12px',
                            fontFamily: 'Inter',
                            fontWeight: 500,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <span style={{ marginRight: '4px' }}>✨</span> {q}
                    </motion.button>
                ))}
            </div>

            {/* Input Area */}
            <div style={{
                padding: '16px 20px',
                borderTop: '1px solid var(--glass-border)',
                background: 'rgba(10, 14, 26, 0.5)',
                backdropFilter: 'blur(10px)',
            }}>
                <div style={{
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'flex-end',
                }}>
                    <div style={{
                        flex: 1,
                        position: 'relative',
                    }}>
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            placeholder={isRecording ? "Listening..." : "Ask me anything about your studies..."}
                            rows={1}
                            style={{
                                width: '100%',
                                padding: '14px 48px 14px 20px',
                                background: isRecording ? 'rgba(59, 130, 246, 0.05)' : 'var(--bg-secondary)',
                                border: `1px solid ${isRecording ? 'var(--accent-blue)' : 'var(--glass-border)'}`,
                                borderRadius: '14px',
                                color: 'var(--text-primary)',
                                fontFamily: 'Inter',
                                fontSize: '14px',
                                outline: 'none',
                                resize: 'none',
                                transition: 'all 0.3s ease',
                                lineHeight: '1.5',
                            }}
                        />
                        <button
                            onClick={toggleRecording}
                            style={{
                                position: 'absolute',
                                right: '12px',
                                bottom: '10px',
                                width: '32px', height: '32px',
                                borderRadius: '8px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: isRecording ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                color: isRecording ? 'var(--accent-blue)' : 'var(--text-muted)',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {isRecording ? (
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                >
                                    <Mic size={16} />
                                </motion.div>
                            ) : (
                                <Mic size={16} />
                            )}
                        </button>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                            createRipple(e);
                            handleSend();
                        }}
                        className="glow-btn"
                        style={{
                            width: '48px', height: '48px',
                            borderRadius: '14px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            padding: 0,
                            flexShrink: 0,
                        }}
                    >
                        <Send size={18} />
                    </motion.button>
                </div>
            </div>
        </div>
    );
}
