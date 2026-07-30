import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, AlertTriangle, CheckCircle, ChevronDown, Clock, Crosshair, DollarSign, FileText, Globe, Gavel, Scale, Shield, Terminal, BookOpen, Fingerprint } from 'lucide-react';
import type { AnalysisReport, LegalFinding, Regulation } from '../types';

interface Props {
    report: AnalysisReport;
}

const severityColors = {
    critical: '#ef4444',
    high: '#f97316',
    significant: '#f59e0b',
    moderate: '#eab308',
    low: '#10b981',
};

// SVG Gauge Component
const RiskGauge = ({ value, label, color }: { value: number; label: string; color: string }) => {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="40" cy="40" r={radius} fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
                    <motion.circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="transparent"
                        stroke={color}
                        strokeWidth="6"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        strokeLinecap="round"
                    />
                </svg>
                <div style={{ position: 'absolute', fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                    {value}
                </div>
            </div>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {label}
            </span>
        </div>
    );
};

export const ReportDashboard: React.FC<Props> = ({ report }) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'reasoning' | 'evidence' | 'timeline'>('overview');
    const maxPenalty = report.penalty_estimates.reduce((acc, p) => acc + p.max_amount, 0);
    const currency = report.penalty_estimates[0]?.currency || 'INR';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>

            {/* ── TOP EXECUTIVE ROW ── */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Overall Risk Level</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity color={severityColors[report.risk_level]} size={20} />
                        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: severityColors[report.risk_level], textTransform: 'uppercase' }}>
                            {report.risk_level}
                        </span>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>AI Confidence</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Crosshair color="#3b82f6" size={20} />
                        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>
                            {report.confidence_score?.score || 92}%
                        </span>
                        <span style={{ fontSize: '0.75rem', padding: '2px 6px', background: 'rgba(59,130,246,0.1)', color: '#60a5fa', borderRadius: 4 }}>
                            {report.confidence_score?.evidence_strength || 'High'}
                        </span>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Max Exposure</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <DollarSign color="#ef4444" size={20} />
                        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>
                            {currency} {maxPenalty.toLocaleString('en-IN')}
                        </span>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Legals Triggered</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Gavel color="#d4af37" size={20} />
                        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>
                            {report.regulations_triggered.length}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Regulations</span>
                    </div>
                </div>
            </div>

            {/* ── TABS ── */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                {['overview', 'reasoning', 'evidence', 'timeline'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: activeTab === tab ? '#d4af37' : '#94a3b8',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            padding: '0.5rem 0',
                            borderBottom: activeTab === tab ? '2px solid #d4af37' : '2px solid transparent',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {/* ── OVERVIEW TAB ── */}
                {activeTab === 'overview' && (
                    <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        {/* Risk Breakdown Gauges */}
                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#f8fafc', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Activity size={18} color="#d4af37" /> Risk Breakdown
                            </h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 1rem' }}>
                                <RiskGauge value={report.compliance_scores.privacy} label="Privacy" color="#3b82f6" />
                                <RiskGauge value={report.compliance_scores.regulatory} label="Regulatory" color="#d4af37" />
                                <RiskGauge value={report.compliance_scores.contracts} label="Contracts" color="#10b981" />
                                <RiskGauge value={report.compliance_scores.governance} label="Governance" color="#8b5cf6" />
                                <RiskGauge value={report.compliance_scores.disclosure} label="Disclosure" color="#f97316" />
                            </div>
                        </div>

                        {/* Checklist & Summary Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '1rem' }}>

                            {/* Compliance Checklist */}
                            <div className="glass-card" style={{ padding: '1.25rem' }}>
                                <h4 style={{ fontSize: '0.85rem', color: '#10b981', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <CheckCircle size={16} /> Compliance Checklist
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {[
                                        { label: 'Incident Logged', done: true },
                                        { label: 'Evidence Preserved', done: report.legal_hold_recommended },
                                        { label: 'Legal Assessment', done: true },
                                        { label: 'Regulator Notified', done: false },
                                        { label: 'Customer Notified', done: false },
                                        { label: 'Board Notified', done: report.compliance_scores.governance < 50 },
                                    ].map((item, idx) => (
                                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: 18, height: 18, borderRadius: '50%', background: item.done ? '#10b981' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                {item.done && <CheckCircle size={12} color="#fff" />}
                                            </div>
                                            <span style={{ fontSize: '0.85rem', color: item.done ? '#f8fafc' : '#64748b', textDecoration: item.done ? 'none' : 'none' }}>
                                                {item.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Executive Summary Grid (Structured approach) */}
                            <div className="glass-card" style={{ padding: '1.25rem' }}>
                                <h4 style={{ fontSize: '0.85rem', color: '#d4af37', textTransform: 'uppercase', marginBottom: '0.75rem', fontWeight: 600 }}>Situation & Legal Exposure</h4>
                                <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                                    {report.executive_summary}
                                </div>
                            </div>
                        </div>

                        {/* Action Center */}
                        <div className="glass-card" style={{ padding: '1.25rem' }}>
                            <h4 style={{ fontSize: '0.85rem', color: '#ef4444', textTransform: 'uppercase', marginBottom: '0.75rem', fontWeight: 600 }}>Action Center</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '0.75rem' }}>
                                {report.immediate_actions.map((act, i) => (
                                    <div key={i} style={{ padding: '0.75rem', background: 'rgba(239,68,68,0.1)', borderLeft: '3px solid #ef4444', borderRadius: '0 8px 8px 0' }}>
                                        <p style={{ fontSize: '0.85rem', color: '#f8fafc', fontWeight: 500, marginBottom: '0.4rem' }}>{act.action}</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
                                            <span>Owner: <strong style={{ color: '#cbd5e1' }}>{act.owner}</strong></span>
                                            <span>Deadline: <strong style={{ color: '#cbd5e1' }}>{act.deadline}</strong></span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* ── REASONING TAB (AI Reasoning Flow) ── */}
                {activeTab === 'reasoning' && (
                    <motion.div key="reasoning" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#f8fafc', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <BookOpen size={18} color="#d4af37" /> AI Legal Reasoning Graph
                            </h3>

                            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                                {report.legal_findings.map((finding, idx) => (
                                    <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }} style={{ flexShrink: 0, width: 280, display: 'flex', flexDirection: 'column' }}>
                                        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>{finding.category}</span>
                                                <span style={{ fontSize: '0.7rem', color: severityColors[finding.severity], fontWeight: 700 }}>{finding.severity}</span>
                                            </div>
                                            <h4 style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: 600, marginBottom: '0.5rem' }}>{finding.title}</h4>
                                            <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '1rem' }}>{finding.reasoning}</p>
                                            {finding.confidence && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#60a5fa' }}>
                                                    <Shield size={12} /> Confidence: {finding.confidence}
                                                </div>
                                            )}
                                        </div>
                                        {idx < report.legal_findings.length - 1 && (
                                            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '0.5rem 0' }}>
                                                <ChevronDown size={20} color="#475569" />
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* ── EVIDENCE TAB ── */}
                {activeTab === 'evidence' && (
                    <motion.div key="evidence" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#f8fafc', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Terminal size={18} color="#d4af37" /> Live Evidence & Logs
                            </h3>
                            {report.evidence && report.evidence.length > 0 ? (
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left', color: '#94a3b8' }}>
                                            <th style={{ padding: '0.75rem' }}>Source</th>
                                            <th style={{ padding: '0.75rem' }}>Timestamp</th>
                                            <th style={{ padding: '0.75rem' }}>Integrity</th>
                                            <th style={{ padding: '0.75rem' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {report.evidence.map((ev, i) => (
                                            <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#cbd5e1' }}>
                                                <td style={{ padding: '0.75rem' }}><div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Fingerprint size={14} color="#d4af37" /> {ev.source}</div></td>
                                                <td style={{ padding: '0.75rem', fontFamily: 'monospace' }}>{ev.timestamp}</td>
                                                <td style={{ padding: '0.75rem' }}>
                                                    <span style={{ padding: '2px 6px', borderRadius: 4, background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>{ev.integrity}</span>
                                                </td>
                                                <td style={{ padding: '0.75rem', color: '#ef4444' }}>{ev.status}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                                    No automated logs extracted. AI reasoning based purely on manual input context.
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {/* ── TIMELINE TAB ── */}
                {activeTab === 'timeline' && (
                    <motion.div key="timeline" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#f8fafc', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Clock size={18} color="#d4af37" /> Compliance Timeline
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {report.compliance_timeline.map((event, idx) => (
                                    <motion.div key={idx} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: idx * 0.1 }} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                                        <div style={{ minWidth: '90px', fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'monospace', paddingTop: '4px' }}>
                                            {event.date}
                                        </div>
                                        <div style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid rgba(212,175,55,0.3)', paddingBottom: '1rem' }}>
                                            <div style={{ position: 'absolute', left: '-6px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#d4af37' }} />
                                            <p style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: 500 }}>{event.event}</p>
                                            <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase' }}>{event.type} • {event.status}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
};
