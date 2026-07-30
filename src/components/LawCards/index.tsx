import { motion } from 'framer-motion';
import { BookOpen, AlertCircle, CheckCircle } from 'lucide-react';
import type { Regulation } from '../../types';

interface LawCardsProps {
    regulations: Regulation[];
}

const severityConfig = {
    low: { color: '#10b981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', label: 'Low' },
    moderate: { color: '#3b82f6', bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', label: 'Moderate' },
    significant: { color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', label: 'Significant' },
    high: { color: '#f97316', bg: 'rgba(249,115,22,0.08)', border: 'rgba(249,115,22,0.2)', label: 'High' },
    critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)', label: 'Critical' },
};

export const LawCards = ({ regulations }: LawCardsProps) => {
    const triggered = regulations.filter(r => r.applicable);
    const notTriggered = regulations.filter(r => !r.applicable);

    return (
        <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
                    <BookOpen size={17} style={{ color: '#3b82f6' }} />
                </div>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Applicable Regulations & Standards</p>
                    <p style={{ fontSize: 11, color: '#475569' }}>{triggered.length} triggered • {notTriggered.length} not applicable</p>
                </div>
                <div className="ml-auto">
                    <span style={{
                        fontSize: 10, fontWeight: 800, padding: '3px 10px',
                        background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)',
                        borderRadius: 99, color: '#60a5fa'
                    }}>
                        {triggered.length} Active
                    </span>
                </div>
            </div>

            <div className="divider mb-5" />

            {/* Triggered */}
            {triggered.length > 0 && (
                <div className="mb-5">
                    <p style={{ fontSize: 10, color: '#475569', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                        Triggered Regulations
                    </p>
                    <div className="space-y-2.5">
                        {triggered.map((reg, i) => {
                            const cfg = severityConfig[reg.severity];
                            return (
                                <motion.div
                                    key={`triggered-${reg.name}-${i}`}
                                    className="flex items-start gap-3 p-3.5 rounded-xl"
                                    style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.07 }}
                                >
                                    <AlertCircle size={15} style={{ color: cfg.color, marginTop: 2, flexShrink: 0 }} />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap mb-1">
                                            <span style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9' }}>{reg.name}</span>
                                            {(reg.article || reg.section) && (
                                                <span className="font-mono px-2 py-0.5 rounded"
                                                    style={{ fontSize: 10, background: 'rgba(255,255,255,0.06)', color: '#94a3b8' }}>
                                                    {reg.article || reg.section}
                                                </span>
                                            )}
                                            <span className="ml-auto font-bold rounded-full px-2 py-0.5"
                                                style={{ fontSize: 9, color: cfg.color, background: `${cfg.color}15`, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                                {cfg.label}
                                            </span>
                                        </div>
                                        <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.6 }}>{reg.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Not triggered */}
            {notTriggered.length > 0 && (
                <div>
                    <p style={{ fontSize: 10, color: '#1e293b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                        Not Applicable
                    </p>
                    <div className="space-y-2">
                        {notTriggered.map((reg, i) => (
                            <motion.div
                                key={`na-${reg.name}-${i}`}
                                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl"
                                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <CheckCircle size={13} style={{ color: '#1e293b', flexShrink: 0 }} />
                                <span style={{ fontSize: 12, color: '#334155', fontWeight: 600 }}>{reg.name}</span>
                                <span style={{ marginLeft: 'auto', fontSize: 10, color: '#1e293b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                    Clear
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
