import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { useState } from 'react';

interface AIReasoningProps {
    reasoning: string;
    auditTrail?: Array<{ timestamp: string; agent: string; action: string; details: string }>;
}

const agentColors: Record<string, string> = {
    'Regulatory': '#3b82f6',
    'Privacy': '#10b981',
    'Contract': '#8b5cf6',
    'Governance': '#d4af37',
    'Litigation': '#ef4444',
    'Disclosure': '#06b6d4',
};

export const AIReasoning = ({ reasoning, auditTrail }: AIReasoningProps) => {
    const [expanded, setExpanded] = useState(true);

    return (
        <div className="glass-card p-6">
            <button className="w-full flex items-center gap-3 mb-4" onClick={() => setExpanded(!expanded)}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', boxShadow: '0 4px 16px rgba(124,58,237,0.3)' }}>
                    <Brain size={17} className="text-white" />
                </div>
                <div className="flex-1 text-left">
                    <p style={{ fontSize: 14, fontWeight: 800, color: '#f1f5f9' }}>AI Legal Reasoning</p>
                    <p style={{ fontSize: 11, color: '#475569' }}>Multi-agent analysis chain-of-thought</p>
                </div>
                {expanded
                    ? <ChevronUp size={16} style={{ color: '#475569' }} />
                    : <ChevronDown size={16} style={{ color: '#475569' }} />}
            </button>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        {/* Reasoning text */}
                        <div className="code-block mb-5" style={{ fontSize: 12, color: '#94a3b8' }}>
                            <pre style={{ whiteSpace: 'pre-wrap', fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.75 }}>
                                {reasoning}
                            </pre>
                        </div>

                        {/* Audit trail */}
                        {auditTrail && auditTrail.length > 0 && (
                            <div>
                                <p style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                                    Agent Audit Trail
                                </p>
                                <div className="space-y-2">
                                    {auditTrail.map((entry, i) => {
                                        const agentName = Object.keys(agentColors).find(k => entry.agent.includes(k));
                                        const color = agentColors[agentName || ''] || '#8b5cf6';

                                        return (
                                            <motion.div
                                                key={i}
                                                className="flex gap-3 p-3 rounded-xl"
                                                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.04 }}
                                            >
                                                <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                                                    style={{ background: color, boxShadow: `0 0 6px ${color}60` }} />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                                        <span style={{ fontSize: 11, fontWeight: 800, color }}>
                                                            {entry.agent}
                                                        </span>
                                                        <span style={{ fontSize: 11, color: '#334155' }}>→</span>
                                                        <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8' }}>
                                                            {entry.action}
                                                        </span>
                                                    </div>
                                                    <p style={{ fontSize: 11, color: '#475569' }}>{entry.details}</p>
                                                </div>
                                                <div className="flex items-center gap-1 flex-shrink-0" style={{ color: '#334155' }}>
                                                    <Clock size={10} />
                                                    <span style={{ fontSize: 10 }}>
                                                        {new Date(entry.timestamp).toLocaleTimeString()}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
