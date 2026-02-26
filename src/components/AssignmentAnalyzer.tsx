'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Code, Presentation, FlaskConical, Upload, Star, ChevronRight, Loader2 } from 'lucide-react';

interface EvalResult {
    title: string;
    type: string;
    score: number;
    maxScore: number;
    strengths: string[];
    weaknesses: string[];
    improvements: string[];
    rubric: { category: string; score: number; max: number }[];
}

const SAMPLE: EvalResult = {
    title: 'ML Assignment — Neural Networks',
    type: 'code',
    score: 82,
    maxScore: 100,
    strengths: [
        'Well-structured modular architecture',
        'Excellent use of activation functions',
        'Good documentation and comments',
        'Effective regularization (L2, Dropout)',
    ],
    weaknesses: [
        'Missing edge cases in preprocessing',
        'Gradient computation not memory-optimized',
        'No unit tests for backpropagation',
    ],
    improvements: [
        'Add batch normalization between layers',
        'Implement learning rate scheduling',
        'Refactor hyperparameters to config file',
        'Add loss curve plotting utilities',
    ],
    rubric: [
        { category: 'Code Quality', score: 18, max: 20 },
        { category: 'Algorithm Accuracy', score: 16, max: 20 },
        { category: 'Documentation', score: 17, max: 20 },
        { category: 'Testing', score: 12, max: 20 },
        { category: 'Innovation', score: 19, max: 20 },
    ],
};

export default function AssignmentAnalyzer() {
    const [isDragging, setIsDragging] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [evaluation] = useState<EvalResult | null>(SAMPLE);
    const [expanded, setExpanded] = useState<Record<string, boolean>>({ strengths: true, weaknesses: true });
    const fileInputRef = useRef<HTMLInputElement>(null);

    const toggle = (s: string) => setExpanded(p => ({ ...p, [s]: !p[s] }));
    const handleUploadClick = () => fileInputRef.current?.click();
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;
        setIsAnalyzing(true);
        setTimeout(() => setIsAnalyzing(false), 1200);
    };
    const scoreColor = (s: number, m: number) => {
        const p = (s / m) * 100;
        if (p >= 90) return '#10b981';
        if (p >= 75) return '#f59e0b';
        if (p >= 60) return '#ff6b2b';
        return '#ef4444';
    };

    return (
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', overflowY: 'auto' }}>
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>Assignment Analyzer</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>AI-powered rubric-aware evaluation</p>
            </div>

            <motion.div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    setIsAnalyzing(true);
                    setTimeout(() => setIsAnalyzing(false), 1200);
                }}
                onClick={handleUploadClick}
                style={{
                    padding: '30px', borderRadius: 'var(--radius)', border: `2px dashed ${isDragging ? 'rgba(255,107,43,0.5)' : 'rgba(255,255,255,0.08)'}`,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'pointer',
                    background: isDragging ? 'rgba(255,107,43,0.05)' : 'rgba(15,20,40,0.4)',
                }}
            >
                {isAnalyzing ? <Loader2 size={28} color="var(--accent-saffron)" className="animate-spin" /> : <Upload size={28} color="var(--text-muted)" />}
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    {isAnalyzing ? 'Analyzing...' : 'Drop assignment here or click to upload'}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {[{ i: FileText, l: 'Essay' }, { i: Code, l: 'Code' }, { i: Presentation, l: 'Slides' }, { i: FlaskConical, l: 'Lab' }].map(({ i: Icon, l }) => (
                        <span key={l} className="tag tag-blue" style={{ fontSize: '11px' }}><Icon size={11} style={{ marginRight: '4px' }} />{l}</span>
                    ))}
                </div>
            </motion.div>
            <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
            />

            {evaluation && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                            <svg width={80} height={80} style={{ transform: 'rotate(-90deg)' }}>
                                <circle cx={40} cy={40} r={32} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth={6} />
                                <motion.circle cx={40} cy={40} r={32} fill="transparent" stroke={scoreColor(evaluation.score, evaluation.maxScore)} strokeWidth={6} strokeLinecap="round" strokeDasharray={201} initial={{ strokeDashoffset: 201 }} animate={{ strokeDashoffset: 201 - (evaluation.score / evaluation.maxScore) * 201 }} transition={{ delay: 0.3, duration: 1.5 }} />
                            </svg>
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                                <span style={{ fontSize: '18px', fontWeight: 800 }}>{evaluation.score}</span>
                                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>/{evaluation.maxScore}</span>
                            </div>
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>{evaluation.title}</h3>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <span className="tag tag-saffron">{evaluation.type}</span>
                                <span className="tag tag-green"><Star size={10} style={{ marginRight: '4px' }} />Grade: A-</span>
                            </div>
                        </div>
                    </div>

                    {[
                        { key: 'strengths', title: '✅ Strengths', items: evaluation.strengths, color: '#10b981' },
                        { key: 'weaknesses', title: '⚠️ Weaknesses', items: evaluation.weaknesses, color: '#f59e0b' },
                        { key: 'improvements', title: '💡 Suggestions', items: evaluation.improvements, color: '#3b82f6' },
                    ].map(({ key, title, items, color }) => (
                        <div key={key} style={{ background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--glass-border)', overflow: 'hidden' }}>
                            <button onClick={() => toggle(key)} style={{ width: '100%', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'Inter', color: 'var(--text-primary)', fontSize: '13px', fontWeight: 600 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {title}
                                    <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '10px', background: `${color}15`, color }}>{items.length}</span>
                                </div>
                                <motion.div animate={{ rotate: expanded[key] ? 90 : 0 }}><ChevronRight size={14} color="var(--text-muted)" /></motion.div>
                            </button>
                            <AnimatePresence>
                                {expanded[key] && (
                                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                                        <div style={{ padding: '0 16px 14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            {items.map((item, i) => (
                                                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: color, marginTop: '7px', flexShrink: 0 }} />
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}

                    <div style={{ background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--glass-border)', padding: '16px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>📊 Rubric Breakdown</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {evaluation.rubric.map((r, i) => (
                                <div key={i}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontSize: '12px', fontWeight: 500 }}>{r.category}</span>
                                        <span style={{ fontSize: '12px', fontWeight: 700, color: scoreColor(r.score, r.max) }}>{r.score}/{r.max}</span>
                                    </div>
                                    <div style={{ height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${(r.score / r.max) * 100}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 1 }} style={{ height: '100%', borderRadius: '2px', background: scoreColor(r.score, r.max) }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
