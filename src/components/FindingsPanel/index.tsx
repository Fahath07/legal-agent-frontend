import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, ChevronDown, ChevronUp, Brain } from 'lucide-react';
import { useState } from 'react';
import type { LegalFinding } from '../../types';

interface FindingsPanelProps {
    findings: LegalFinding[];
}

const severityConfig = {
    low: { color: '#10b981', bg: 'rgba(16,185,129,0.07)', border: 'rgba(16,185,129,0.18)', label: 'LOW' },
    moderate: { color: '#3b82f6', bg: 'rgba(59,130,246,0.07)', border: 'rgba(59,130,246,0.18)', label: 'MODERATE' },
    significant: { color: '#f59e0b', bg: 'rgba(245,158,11,0.07)', border: 'rgba(245,158,11,0.18)', label: 'SIGNIFICANT' },
    high: { color: '#f97316', bg: 'rgba(249,115,22,0.07)', border: 'rgba(249,115,22,0.18)', label: 'HIGH' },
    critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.07)', border: 'rgba(239,68,68,0.18)', label: 'CRITICAL' },
};

const severityIcons = {
    low: Info, moderate: Info, significant: AlertCircle, high: AlertTriangle, critical: AlertTriangle,
};

const FindingCard = ({ finding, index }: { finding: LegalFinding; index: number }) => {
    const [expanded, setExpanded] = useState(false);
    const cfg = severityConfig[finding.severity];
    const Icon = severityIcons[finding.severity];

    return (
        <motion.div
            className="rounded-xl overflow-hidden"
            style={{ border: `1px solid ${cfg.border}`, background: cfg.bg }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
        >
            <button className="w-full text-left p-4" onClick={() => setExpanded(!expanded)}>
                <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                        style={{ background: `${cfg.color}15`, border: `1px solid ${cfg.color}25` }}>
                        <Icon size={13} style={{ color: cfg.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <span style={{ fontSize: 10, color: '#475569', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                                {finding.category}
                            </span>
                            <span className="ml-auto font-mono font-black text-white rounded-md px-2 py-0.5"
                                style={{ fontSize: 9, background: cfg.color, letterSpacing: '0.06em' }}>
                                {cfg.label}
                            </span>
                        </div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.4 }}>{finding.title}</p>
                        <p style={{ fontSize: 12, color: '#64748b', marginTop: 4, lineHeight: 1.6 }} className="line-clamp-2">
                            {finding.description}
                        </p>
                    </div>
                    <div className="flex-shrink-0 mt-0.5">
                        {expanded
                            ? <ChevronUp size={14} style={{ color: '#475569' }} />
                            : <ChevronDown size={14} style={{ color: '#475569' }} />}
                    </div>
                </div>
            </button>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                    >
                        <div className="px-4 pb-4 space-y-4" style={{ borderTop: `1px solid ${cfg.border}`, paddingTop: 14 }}>

                            <div>
                                <p style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>
                                    Recommendation
                                </p>
                                <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.7 }}>{finding.recommendation}</p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Brain size={11} style={{ color: '#d4af37' }} />
                                    <p style={{ fontSize: 10, fontWeight: 700, color: '#d4af37', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                                        AI Legal Reasoning
                                    </p>
                                </div>
                                <p className="code-block" style={{ color: '#94a3b8', fontSize: 11 }}>{finding.reasoning}</p>
                            </div>

                            {finding.regulations.length > 0 && (
                                <div>
                                    <p style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>
                                        Applied Regulations
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {finding.regulations.map((reg, i) => (
                                            <span key={i} className="font-mono font-semibold px-2.5 py-1 rounded-lg"
                                                style={{ fontSize: 11, background: `${cfg.color}10`, color: cfg.color, border: `1px solid ${cfg.color}25` }}>
                                                {reg.name} {reg.article || reg.section}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export const FindingsPanel = ({ findings }: FindingsPanelProps) => {
    const criticalCount = findings.filter(f => f.severity === 'critical').length;
    const highCount = findings.filter(f => f.severity === 'high').length;

    return (
        <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Legal Findings
                    </p>
                    <p style={{ fontSize: 12, color: '#334155', marginTop: 2 }}>{findings.length} issues identified</p>
                </div>
                <div className="flex gap-2">
                    {criticalCount > 0 && (
                        <span style={{ fontSize: 10, fontWeight: 800, padding: '3px 10px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 99, color: '#ef4444' }}>
                            {criticalCount} Critical
                        </span>
                    )}
                    {highCount > 0 && (
                        <span style={{ fontSize: 10, fontWeight: 800, padding: '3px 10px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: 99, color: '#f97316' }}>
                            {highCount} High
                        </span>
                    )}
                </div>
            </div>
            <div className="space-y-3">
                {findings.map((finding, i) => (
                    <FindingCard key={finding.id} finding={finding} index={i} />
                ))}
            </div>
        </div>
    );
};
