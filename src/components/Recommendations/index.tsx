import { motion } from 'framer-motion';
import { AlertOctagon, CheckCircle, Clock, User, Calendar } from 'lucide-react';
import type { ComplianceAction } from '../../types';

interface RecommendationsProps {
    immediate: ComplianceAction[];
    longTerm: ComplianceAction[];
    legalHold: boolean;
}

const priorityColors: Record<string, string> = {
    critical: '#ef4444',
    immediate: '#ef4444',
    high: '#f97316',
    short_term: '#f59e0b',
    medium: '#f59e0b',
    long_term: '#10b981',
    low: '#10b981',
};

const ActionCard = ({ action, index, isImmediate }: { action: ComplianceAction; index: number; isImmediate: boolean }) => {
    const priorityColor = priorityColors[action.priority] || '#3b82f6';

    return (
        <motion.div
            className="flex gap-3 p-4 rounded-xl"
            style={{
                background: isImmediate ? 'rgba(249,115,22,0.05)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isImmediate ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.06)'}`,
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
        >
            <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center font-black"
                style={{ background: `${priorityColor}20`, color: priorityColor, fontSize: 10 }}>
                {index + 1}
            </div>
            <div className="flex-1 min-w-0">
                <p style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.4, marginBottom: 6 }}>
                    {action.action}
                </p>
                <div className="flex items-center gap-4 flex-wrap">
                    {action.owner && (
                        <span className="flex items-center gap-1" style={{ fontSize: 11, color: '#475569' }}>
                            <User size={10} /> {action.owner}
                        </span>
                    )}
                    {action.deadline && (
                        <span className="flex items-center gap-1" style={{ fontSize: 11, color: '#475569' }}>
                            <Calendar size={10} /> {action.deadline}
                        </span>
                    )}
                    <span className="ml-auto font-bold px-2 py-0.5 rounded-full"
                        style={{ fontSize: 9, background: `${priorityColor}15`, color: priorityColor, border: `1px solid ${priorityColor}25`, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {action.priority}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export const Recommendations = ({ immediate, longTerm, legalHold }: RecommendationsProps) => {
    return (
        <div className="space-y-4">
            {/* Legal hold warning */}
            {legalHold && (
                <motion.div
                    className="flex items-start gap-4 p-5 rounded-xl"
                    style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.25)' }}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' }}>
                        <AlertOctagon size={20} style={{ color: '#ef4444' }} />
                    </div>
                    <div>
                        <p style={{ fontSize: 14, fontWeight: 800, color: '#ef4444', marginBottom: 4 }}>
                            ⚠️ Legal Hold Required
                        </p>
                        <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.65 }}>
                            Due to potential litigation exposure, all related documents, communications, emails, and data must be immediately preserved. Do not modify, delete, or destroy any materials related to this incident.
                        </p>
                    </div>
                </motion.div>
            )}

            {/* Immediate actions */}
            {immediate.length > 0 && (
                <div className="glass-card p-5">
                    <div className="flex items-center gap-2.5 mb-4">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                            <Clock size={15} style={{ color: '#ef4444' }} />
                        </div>
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9' }}>Immediate Actions</p>
                            <p style={{ fontSize: 11, color: '#475569' }}>Required within 24–72 hours</p>
                        </div>
                        <span style={{
                            marginLeft: 'auto', fontSize: 10, fontWeight: 800, padding: '3px 10px',
                            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                            borderRadius: 99, color: '#ef4444'
                        }}>
                            {immediate.length} Actions
                        </span>
                    </div>
                    <div className="space-y-2.5">
                        {immediate.map((action, i) => (
                            <ActionCard key={i} action={action} index={i} isImmediate={true} />
                        ))}
                    </div>
                </div>
            )}

            {/* Long-term actions */}
            {longTerm.length > 0 && (
                <div className="glass-card p-5">
                    <div className="flex items-center gap-2.5 mb-4">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                            <CheckCircle size={15} style={{ color: '#10b981' }} />
                        </div>
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9' }}>Long-Term Actions</p>
                            <p style={{ fontSize: 11, color: '#475569' }}>Remediation & prevention roadmap</p>
                        </div>
                        <span style={{
                            marginLeft: 'auto', fontSize: 10, fontWeight: 800, padding: '3px 10px',
                            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                            borderRadius: 99, color: '#10b981'
                        }}>
                            {longTerm.length} Actions
                        </span>
                    </div>
                    <div className="space-y-2.5">
                        {longTerm.map((action, i) => (
                            <ActionCard key={i} action={action} index={i} isImmediate={false} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
