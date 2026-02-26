'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, FileCheck, Eye, AlertTriangle, CheckCircle, XCircle, Link2, BookOpen } from 'lucide-react';

export default function IntegritySystem() {
    const [text, setText] = useState('');
    const [analyzed, setAnalyzed] = useState(true);

    const plagiarismResult = {
        score: 94,
        originalityScore: 94,
        matches: [
            { source: 'Wikipedia - Machine Learning', similarity: 12, type: 'partial' as const },
            { source: 'arXiv:2103.00020', similarity: 6, type: 'citation' as const },
            { source: 'Student Database', similarity: 0, type: 'none' as const },
        ],
        citations: [
            { text: 'Vaswani et al., 2017', status: 'valid' as const },
            { text: 'LeCun et al., Deep Learning, Nature', status: 'valid' as const },
            { text: 'Unknown Source (p.23)', status: 'missing' as const },
        ],
        aiGenerated: { probability: 8, verdict: 'Likely Human Written' as const },
    };

    return (
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', overflowY: 'auto' }}>
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>Academic Integrity</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Plagiarism detection & citation verification</p>
            </div>

            {/* Input Area */}
            <div style={{ position: 'relative' }}>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your text here for integrity check..."
                    rows={4}
                    className="ai-input"
                    style={{ resize: 'vertical', lineHeight: '1.8', paddingRight: '48px' }}
                />
                <button
                    onClick={() => setAnalyzed(true)}
                    style={{
                        position: 'absolute', right: '12px', top: '12px',
                        width: '36px', height: '36px', borderRadius: '10px',
                        background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-orange))',
                        border: 'none', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                >
                    <Search size={16} color="white" />
                </button>
            </div>

            {analyzed && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Originality Score */}
                    <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                            <svg width={80} height={80} style={{ transform: 'rotate(-90deg)' }}>
                                <circle cx={40} cy={40} r={32} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth={6} />
                                <motion.circle cx={40} cy={40} r={32} fill="transparent" stroke="#10b981" strokeWidth={6} strokeLinecap="round" strokeDasharray={201} initial={{ strokeDashoffset: 201 }} animate={{ strokeDashoffset: 201 - (plagiarismResult.originalityScore / 100) * 201 }} transition={{ delay: 0.3, duration: 1.5 }} />
                            </svg>
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                                <span style={{ fontSize: '18px', fontWeight: 800 }}>{plagiarismResult.originalityScore}%</span>
                                <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>Original</span>
                            </div>
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                <Shield size={16} color="#10b981" />
                                <h3 style={{ fontSize: '14px', fontWeight: 600 }}>High Originality</h3>
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                Your content is {plagiarismResult.originalityScore}% original. Minor matches found in academic sources.
                            </p>
                        </div>
                    </div>

                    {/* Source Matches */}
                    <div style={{ background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--glass-border)', padding: '16px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Link2 size={14} color="var(--accent-blue)" /> Source Matches
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {plagiarismResult.matches.map((m, i) => (
                                <div key={i} style={{
                                    padding: '10px 14px', borderRadius: '8px', background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid var(--glass-border)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {m.type === 'none' ? <CheckCircle size={14} color="#10b981" /> : <AlertTriangle size={14} color="#f59e0b" />}
                                        <span style={{ fontSize: '12px', fontWeight: 500 }}>{m.source}</span>
                                    </div>
                                    <span style={{
                                        fontSize: '11px', fontWeight: 600,
                                        color: m.similarity === 0 ? '#10b981' : m.similarity < 10 ? '#f59e0b' : '#ef4444',
                                    }}>
                                        {m.similarity}% match
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Citation Check */}
                    <div style={{ background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--glass-border)', padding: '16px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <BookOpen size={14} color="var(--accent-purple)" /> Citation Verification
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {plagiarismResult.citations.map((c, i) => (
                                <div key={i} style={{
                                    padding: '8px 12px', borderRadius: '8px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    background: c.status === 'valid' ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)',
                                    border: `1px solid ${c.status === 'valid' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}`,
                                }}>
                                    <span style={{ fontSize: '12px', fontWeight: 500 }}>{c.text}</span>
                                    {c.status === 'valid' ? (
                                        <span className="tag tag-green" style={{ fontSize: '10px' }}><CheckCircle size={10} style={{ marginRight: '4px' }} />Valid</span>
                                    ) : (
                                        <span className="tag tag-saffron" style={{ fontSize: '10px' }}><XCircle size={10} style={{ marginRight: '4px' }} />Missing</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI Transparency */}
                    <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{
                            width: '44px', height: '44px', borderRadius: '12px',
                            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <Eye size={18} color="#10b981" />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '13px', fontWeight: 600 }}>AI Transparency</h4>
                            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                AI-generated probability: <strong style={{ color: '#10b981' }}>{plagiarismResult.aiGenerated.probability}%</strong> — {plagiarismResult.aiGenerated.verdict}
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
