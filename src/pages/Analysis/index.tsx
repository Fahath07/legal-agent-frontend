import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader, AlertTriangle, FileText, Globe, Building, Zap, Scale, Shield, Activity } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useAnalysis } from '../../context/AnalysisContext';
import { analyzeIncident, simulateAgentProgress } from '../../services/api';
import { ReportDashboard } from '../../components/ReportDashboard';
import { RiskGauge } from '../../components/RiskGauge';
import { FindingsPanel } from '../../components/FindingsPanel';
import { LawCards } from '../../components/LawCards';
import { ExecutiveSummary } from '../../components/ExecutiveSummary';
import { RiskRadar } from '../../components/RiskRadar';
import { AgentStatusPanel } from '../../components/AgentStatus';
import { ComplianceTimeline } from '../../components/ComplianceTimeline';
import { Recommendations } from '../../components/Recommendations';
import { AIReasoning } from '../../components/AIReasoning';
import type { AgentStatus } from '../../types';

const SAMPLE_CASES = [
    'A customer database containing names, emails, phone numbers and payment details was accidentally exposed publicly for six hours.',
    'A vendor failed to deliver medical equipment within the agreed SLA causing hospital operations to be delayed by 48 hours.',
    'An employee downloaded confidential HR records to a personal USB drive before resigning.',
    'The company launched a new AI recruitment system without completing a formal risk assessment.',
    'A cloud storage bucket containing customer invoices was accessible without authentication for 3 days.',
];

const INITIAL_AGENTS: AgentStatus[] = [
    { id: '1', name: 'Regulatory Agent', status: 'idle', progress: 0 },
    { id: '2', name: 'Privacy Agent', status: 'idle', progress: 0 },
    { id: '3', name: 'Contract Agent', status: 'idle', progress: 0 },
    { id: '4', name: 'Governance Agent', status: 'idle', progress: 0 },
    { id: '5', name: 'Litigation Agent', status: 'idle', progress: 0 },
    { id: '6', name: 'Disclosure Agent', status: 'idle', progress: 0 },
];

export const Analysis = () => {
    const [searchParams] = useSearchParams();
    const { report, setReport, isAnalyzing, setIsAnalyzing, agentStatuses, setAgentStatuses, addReport, addNotification } = useAnalysis();
    const [incidentText, setIncidentText] = useState(searchParams.get('incident') || '');
    const [jurisdiction, setJurisdiction] = useState('EU / GDPR');
    const [industry, setIndustry] = useState('');

    useEffect(() => {
        const v = searchParams.get('incident');
        if (v) setIncidentText(v);
    }, [searchParams]);

    const handleAnalyze = async () => {
        if (!incidentText.trim() || isAnalyzing) return;
        setIsAnalyzing(true);
        setReport(null);
        setAgentStatuses(INITIAL_AGENTS.map(a => ({ ...a, status: 'running' as const })));

        simulateAgentProgress(
            setAgentStatuses,
            async () => {
                try {
                    const apiKey = localStorage.getItem('openai_key') || undefined;
                    const result = await analyzeIncident({ description: incidentText, jurisdiction, industry, api_key: apiKey });
                    setReport(result);
                    addReport(result);
                    addNotification({
                        title: 'Analysis Complete',
                        message: `Risk Level: ${result.risk_level.toUpperCase()} — ${result.legal_findings.length} findings`,
                        type: result.risk_level === 'critical' || result.risk_level === 'high' ? 'error' : 'success',
                    });
                } catch {
                    addNotification({ title: 'Analysis Error', message: 'Failed to complete analysis', type: 'error' });
                } finally {
                    setIsAnalyzing(false);
                }
            }
        );
    };

    const canRun = !!incidentText.trim() && !isAnalyzing;

    return (
        <div className="page-bg">
            <div className="container page-top">

                {/* ── PAGE HEADER ──────────────────────────────────────────── */}
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2rem', gap: '1rem' }}>
                    <div>
                        <span className="badge badge-gold" style={{ display: 'inline-flex', marginBottom: '0.75rem' }}>
                            Legal Analysis Engine
                        </span>
                        <h1 className="font-display" style={{ fontSize: 36, fontWeight: 900, color: '#f1f5f9', lineHeight: 1.1 }}>
                            Incident Assessment
                        </h1>
                        <p style={{ color: '#64748b', fontSize: 13, marginTop: 6 }}>
                            6-agent parallel legal intelligence · GDPR, HIPAA, PCI DSS, EU AI Act and more
                        </p>
                    </div>
                    {report && !isAnalyzing && (
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 8, padding: '7px 14px',
                            borderRadius: 9, background: 'rgba(212,175,55,0.08)',
                            border: '1px solid rgba(212,175,55,0.2)', flexShrink: 0,
                        }}>
                            <span style={{ fontSize: 10, color: '#d4af37', fontWeight: 800, letterSpacing: '0.07em' }}>REPORT</span>
                            <span className="font-mono" style={{ fontSize: 11, color: '#64748b' }}>{report.id}</span>
                        </div>
                    )}
                </div>

                {/* ── TWO-COLUMN LAYOUT ─────────────────────────────────────── */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '320px 1fr',
                    gap: '1.25rem',
                    alignItems: 'start',
                }}>

                    {/* ── LEFT: Input sidebar ──────────────────────────────── */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                        {/* Input card */}
                        <div className="glass-card" style={{ padding: '1.25rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
                                <div style={{
                                    width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                                    background: 'rgba(212,175,55,0.10)', border: '1px solid rgba(212,175,55,0.2)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <FileText size={15} color="#d4af37" />
                                </div>
                                <div>
                                    <p style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', lineHeight: 1 }}>Incident Description</p>
                                    <p style={{ fontSize: 11, color: '#475569', marginTop: 3 }}>Provide detailed context</p>
                                </div>
                            </div>

                            <textarea
                                value={incidentText}
                                onChange={e => setIncidentText(e.target.value)}
                                placeholder="Describe the incident in detail…"
                                className="input-field"
                                style={{ height: 130, resize: 'none', fontSize: 12, lineHeight: 1.65 }}
                                disabled={isAnalyzing}
                            />

                            <div style={{ marginTop: '0.875rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 7 }}>
                                    <Globe size={10} /> Jurisdiction
                                </label>
                                <select
                                    value={jurisdiction}
                                    onChange={e => setJurisdiction(e.target.value)}
                                    className="input-field"
                                    disabled={isAnalyzing}
                                >
                                    {['EU / GDPR', 'USA / CCPA', 'UK / UK-GDPR', 'Canada / PIPEDA', 'Global / Multi-jurisdictional'].map(j => (
                                        <option key={j} style={{ background: '#07090f' }}>{j}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ marginTop: '0.75rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 7 }}>
                                    <Building size={10} /> Industry
                                </label>
                                <select
                                    value={industry}
                                    onChange={e => setIndustry(e.target.value)}
                                    className="input-field"
                                    disabled={isAnalyzing}
                                >
                                    {['', 'Healthcare', 'Financial Services', 'Technology', 'Retail / E-Commerce', 'Manufacturing', 'Government'].map(i => (
                                        <option key={i} value={i} style={{ background: '#07090f' }}>{i || 'Select Industry…'}</option>
                                    ))}
                                </select>
                            </div>

                            <motion.button
                                onClick={handleAnalyze}
                                disabled={!canRun}
                                style={{
                                    width: '100%', marginTop: '1rem',
                                    padding: '11px 20px', borderRadius: 10,
                                    fontSize: 13, fontWeight: 700,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                                    cursor: canRun ? 'pointer' : 'not-allowed',
                                    border: '1px solid rgba(212,175,55,0.18)',
                                    background: canRun
                                        ? 'linear-gradient(135deg, #a88a20, #d4af37, #f0d060)'
                                        : 'rgba(255,255,255,0.05)',
                                    color: canRun ? '#0a0806' : '#334155',
                                    boxShadow: canRun ? '0 4px 20px rgba(212,175,55,0.22)' : 'none',
                                    transition: 'all 0.18s',
                                }}
                                whileHover={canRun ? { scale: 1.03, boxShadow: '0 6px 28px rgba(212,175,55,0.35)' } : {}}
                                whileTap={canRun ? { scale: 0.97 } : {}}
                            >
                                {isAnalyzing ? (
                                    <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> Agents Running…</>
                                ) : (
                                    <><Zap size={14} /> Run Legal Analysis</>
                                )}
                            </motion.button>
                        </div>
                    </div>

                    {/* ── RIGHT: Results area ─────────────────────────────── */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        {!report && !isAnalyzing ? (
                            <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b', padding: '3rem' }}>
                                <Shield size={48} color="rgba(212,175,55,0.2)" style={{ marginBottom: '1rem' }} />
                                <h3 style={{ fontSize: '1.25rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>Awaiting Incident Data</h3>
                                <p style={{ fontSize: '0.9rem', textAlign: 'center', maxWidth: 400 }}>
                                    Provide the incident details on the left, and LexGuardian will generate a complete Enterprise Legal Operations Dashboard with explainable reasoning, compliance tracking, and penalty calculations.
                                </p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                                {/* ── Agent Execution Overlay ── */}
                                {isAnalyzing && (
                                    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: report ? '1.5rem' : 0 }}>
                                        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <Activity size={16} color="#3b82f6" />
                                            Agent Execution Engine
                                        </h3>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                                            {agentStatuses.map(agent => (
                                                <div key={agent.id} style={{
                                                    padding: '0.75rem', borderRadius: 8,
                                                    background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
                                                    position: 'relative', overflow: 'hidden'
                                                }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                                        <span style={{ fontSize: 11, fontWeight: 700, color: '#e2e8f0' }}>{agent.name}</span>
                                                        <span style={{ fontSize: 10, color: agent.status === 'running' ? '#3b82f6' : agent.status === 'completed' ? '#10b981' : '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>
                                                            {agent.status}
                                                        </span>
                                                    </div>
                                                    <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                                                        <div style={{
                                                            height: '100%', width: `${agent.progress}%`,
                                                            background: agent.status === 'completed' ? '#10b981' : '#3b82f6',
                                                            transition: 'width 0.5s ease-out'
                                                        }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* ── FINAL REPORT DASHBOARD ── */}
                                {report && (
                                    <ReportDashboard report={report} />
                                )}

                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
