import { motion } from 'framer-motion';
import { Scale, Shield, Lock, FileText, Building, Gavel, Bell, ArrowRight, Zap, Globe, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const AGENTS = [
    { name: 'Regulatory', sub: 'GDPR, HIPAA, PCI DSS', icon: Shield, color: '#3b82f6' },
    { name: 'Privacy', sub: 'Data protection & consent', icon: Lock, color: '#10b981' },
    { name: 'Contract', sub: 'SLA, NDA, liability review', icon: FileText, color: '#8b5cf6' },
    { name: 'Governance', sub: 'Board accountability & ESG', icon: Building, color: '#d4af37' },
    { name: 'Litigation', sub: 'Exposure & legal hold risk', icon: Gavel, color: '#ef4444' },
    { name: 'Disclosure', sub: 'Mandatory reporting timelines', icon: Bell, color: '#06b6d4' },
];

const STATS = [
    { value: '6', label: 'Specialized\nLegal Agents', icon: Zap },
    { value: '15+', label: 'Regulatory\nFrameworks', icon: Globe },
    { value: '<30s', label: 'Analysis\nDelivery', icon: Database },
    { value: '100%', label: 'Local\nProcessing', icon: Shield },
];

const SCENARIOS = [
    {
        title: 'Data Breach Incident',
        desc: 'Customer records exposed via misconfigured cloud storage for 6 hours.',
        risk: 'CRITICAL',
        riskColor: '#ef4444',
        regulations: ['GDPR Art. 33', 'HIPAA §164', 'CCPA'],
    },
    {
        title: 'Vendor SLA Failure',
        desc: 'Medical equipment not delivered within agreed SLA, delaying hospital operations.',
        risk: 'HIGH',
        riskColor: '#f97316',
        regulations: ['Contract Law', 'Healthcare Regs', 'ISO 9001'],
    },
    {
        title: 'Insider Data Exfiltration',
        desc: 'Employee downloaded confidential HR records to personal USB before resigning.',
        risk: 'SIGNIFICANT',
        riskColor: '#f59e0b',
        regulations: ['GDPR Art. 5', 'Trade Secrets', 'PIPEDA'],
    },
];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

export const Home = () => {
    return (
        <div className="page-bg">

            {/* ── HERO ───────────────────────────────────────────────────────── */}
            <section style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 400px',
                        gap: '3rem',
                        alignItems: 'center',
                    }}>
                        {/* Left: copy */}
                        <div>
                            <motion.div {...fadeUp(0)}>
                                <span className="badge badge-blue" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
                                    Enterprise Legal Intelligence
                                </span>
                            </motion.div>

                            <motion.h1
                                {...fadeUp(0.08)}
                                className="font-display"
                                style={{ fontSize: 52, fontWeight: 900, lineHeight: 1.12, color: '#f1f5f9', marginBottom: '1.5rem' }}
                            >
                                AI-Powered Legal{' '}
                                <span className="gradient-text">Compliance</span>{' '}
                                Intelligence
                            </motion.h1>

                            <motion.p {...fadeUp(0.15)} style={{ fontSize: 17, color: '#64748b', lineHeight: 1.7, maxWidth: 520, marginBottom: '2.5rem' }}>
                                Six specialized legal agents analyze incidents in parallel, delivering
                                actionable compliance intelligence aligned to GDPR, HIPAA, PCI DSS, EU AI Act, and more.
                            </motion.p>

                            <motion.div {...fadeUp(0.22)} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                                <Link to="/analysis">
                                    <motion.button
                                        className="btn btn-primary"
                                        style={{ fontSize: 14, padding: '12px 28px' }}
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.97 }}
                                    >
                                        Start Analysis <ArrowRight size={15} />
                                    </motion.button>
                                </Link>
                                <Link to="/reports">
                                    <button className="btn btn-secondary" style={{ fontSize: 14, padding: '12px 22px' }}>
                                        View Reports
                                    </button>
                                </Link>
                            </motion.div>

                            {/* Stats grid */}
                            <motion.div
                                {...fadeUp(0.3)}
                                style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: '2.5rem' }}
                            >
                                {STATS.map(({ value, label, icon: Icon }) => (
                                    <div key={value} className="glass-card" style={{ padding: '14px 12px', textAlign: 'center' }}>
                                        <Icon size={13} style={{ color: '#d4af37', margin: '0 auto 7px', display: 'block' }} />
                                        <div style={{ fontSize: 20, fontWeight: 900, color: '#d4af37', lineHeight: 1 }}>{value}</div>
                                        <div style={{ fontSize: 10, color: '#475569', fontWeight: 600, marginTop: 5, lineHeight: 1.4, whiteSpace: 'pre-line' }}>{label}</div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right: orbital display */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.88 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                        >
                            {/* Fixed-size container so it never bleeds into the left column */}
                            <div style={{ position: 'relative', width: 360, height: 360, flexShrink: 0 }}>
                                {/* Ambient glow */}
                                <div style={{
                                    position: 'absolute', inset: 40,
                                    borderRadius: '50%',
                                    background: 'radial-gradient(ellipse, rgba(212,175,55,0.12) 0%, transparent 70%)',
                                }} />

                                {/* Rotating rings */}
                                {[0, 1].map(i => (
                                    <motion.div
                                        key={i}
                                        style={{
                                            position: 'absolute',
                                            inset: i * 28,
                                            borderRadius: '50%',
                                            border: `1px solid rgba(212,175,55,${0.08 + i * 0.05})`,
                                        }}
                                        animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                                        transition={{ duration: 22 + i * 10, repeat: Infinity, ease: 'linear' }}
                                    />
                                ))}

                                {/* Core */}
                                <motion.div
                                    style={{
                                        position: 'absolute',
                                        width: 96, height: 96,
                                        top: '50%', left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        borderRadius: 18,
                                        background: 'linear-gradient(135deg, #0c1220, #131d2e)',
                                        border: '1px solid rgba(212,175,55,0.32)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        boxShadow: '0 0 48px rgba(212,175,55,0.22)',
                                    }}
                                    animate={{ scale: [1, 1.04, 1] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <Scale size={38} color="#d4af37" />
                                </motion.div>

                                {/* Orbiting agent icons */}
                                {AGENTS.map((agent, i) => {
                                    const angle = (i / AGENTS.length) * 2 * Math.PI - Math.PI / 2;
                                    const r = 138;
                                    const cx = 360 / 2;
                                    const cy = 360 / 2;
                                    const ix = cx + Math.cos(angle) * r - 22;
                                    const iy = cy + Math.sin(angle) * r - 22;
                                    return (
                                        <motion.div
                                            key={agent.name}
                                            title={agent.name}
                                            style={{
                                                position: 'absolute',
                                                left: ix, top: iy,
                                                width: 44, height: 44,
                                                borderRadius: 12,
                                                background: `${agent.color}14`,
                                                border: `1px solid ${agent.color}30`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            }}
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                                        >
                                            <agent.icon size={18} color={agent.color} />
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── SCENARIO CARDS ─────────────────────────────────────────────── */}
            <section style={{ paddingBottom: '5rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="container" style={{ paddingTop: '4rem' }}>
                    <motion.div
                        {...fadeUp(0)}
                        style={{ textAlign: 'center', marginBottom: '3rem' }}
                    >
                        <span className="badge badge-gold" style={{ display: 'inline-flex', marginBottom: '1rem' }}>Sample Use Cases</span>
                        <h2 className="font-display" style={{ fontSize: 38, fontWeight: 900, color: '#f1f5f9', marginBottom: '1rem' }}>
                            Real Incident Intelligence
                        </h2>
                        <p style={{ color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.65, fontSize: 15 }}>
                            Past your own incident — or pick a sample below to see LexGuardian in action.
                        </p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
                        {SCENARIOS.map((s, i) => (
                            <motion.div
                                key={s.title}
                                className="glass-card glass-card-hover"
                                {...fadeUp(i * 0.1)}
                                style={{ padding: '1.5rem' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <span style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                                        Incident
                                    </span>
                                    <span style={{
                                        fontSize: 9, fontWeight: 800, padding: '3px 8px',
                                        background: `${s.riskColor}18`, color: s.riskColor,
                                        border: `1px solid ${s.riskColor}30`,
                                        borderRadius: 99, letterSpacing: '0.06em',
                                    }}>
                                        {s.risk}
                                    </span>
                                </div>
                                <h3 style={{ fontSize: 15, fontWeight: 800, color: '#f1f5f9', marginBottom: '0.5rem', lineHeight: 1.35 }}>{s.title}</h3>
                                <p style={{ fontSize: 12.5, color: '#64748b', lineHeight: 1.65, marginBottom: '1rem' }}>{s.desc}</p>
                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                    {s.regulations.map(r => (
                                        <span key={r} style={{
                                            fontSize: 10, fontWeight: 700, padding: '2.5px 8px',
                                            background: 'rgba(59,130,246,0.08)', color: '#93c5fd',
                                            border: '1px solid rgba(59,130,246,0.18)',
                                            borderRadius: 6,
                                        }}>{r}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div {...fadeUp(0.3)} style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                        <Link to="/analysis">
                            <motion.button
                                className="btn btn-primary"
                                style={{ fontSize: 15, padding: '13px 36px' }}
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                Begin Legal Analysis <ArrowRight size={16} />
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ── AGENT GRID  ─────────────────────────────────────────────────── */}
            <section style={{ paddingBottom: '5rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="container" style={{ paddingTop: '4rem' }}>
                    <motion.div {...fadeUp(0)} style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <span className="badge badge-blue" style={{ display: 'inline-flex', marginBottom: '1rem' }}>Architecture</span>
                        <h2 className="font-display" style={{ fontSize: 38, fontWeight: 900, color: '#f1f5f9', marginBottom: '1rem' }}>
                            Six Specialized Legal Agents
                        </h2>
                        <p style={{ color: '#64748b', maxWidth: 480, margin: '0 auto', lineHeight: 1.65, fontSize: 15 }}>
                            Each agent is a domain expert running in parallel to deliver comprehensive intelligence in seconds.
                        </p>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                        {AGENTS.map((agent, i) => (
                            <motion.div
                                key={agent.name}
                                className="glass-card glass-card-hover"
                                {...fadeUp(i * 0.07)}
                                style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                            >
                                <div style={{
                                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                                    background: `${agent.color}12`,
                                    border: `1px solid ${agent.color}28`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <agent.icon size={20} color={agent.color} />
                                </div>
                                <div style={{ minWidth: 0 }}>
                                    <p style={{ fontSize: 14, fontWeight: 800, color: '#f1f5f9', marginBottom: 3 }}>{agent.name} Agent</p>
                                    <p style={{ fontSize: 12, color: '#475569', lineHeight: 1.4 }}>{agent.sub}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
