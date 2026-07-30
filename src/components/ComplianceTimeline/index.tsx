import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertTriangle, XCircle, Calendar } from 'lucide-react';
import type { TimelineEvent } from '../../types';
import { format } from 'date-fns';

interface ComplianceTimelineProps {
    events: TimelineEvent[];
}

const eventConfig = {
    incident: { icon: AlertTriangle, color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.25)' },
    notification: { icon: Clock, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)' },
    action: { icon: CheckCircle, color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.25)' },
    deadline: { icon: XCircle, color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.25)' },
    filing: { icon: Calendar, color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.25)' },
};

const statusConfig = {
    completed: { label: 'Completed', color: '#10b981' },
    pending: { label: 'Pending', color: '#f59e0b' },
    overdue: { label: 'Overdue', color: '#ef4444' },
};

export const ComplianceTimeline = ({ events }: ComplianceTimelineProps) => {
    return (
        <div className="glass-card p-6">
            <div className="flex items-center gap-2.5 mb-6">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}>
                    <Calendar size={17} style={{ color: '#d4af37' }} />
                </div>
                <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Compliance Disclosure Timeline</p>
                    <p style={{ fontSize: 11, color: '#475569' }}>{events.length} compliance milestones</p>
                </div>
            </div>

            <div className="divider mb-6" />

            <div className="space-y-0">
                {events.map((event, i) => {
                    const cfg = eventConfig[event.type] || eventConfig.action;
                    const status = statusConfig[event.status];
                    const Icon = cfg.icon;
                    const isLast = i === events.length - 1;

                    return (
                        <motion.div
                            key={`${event.date}-${i}`}
                            className="flex gap-4 relative"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.09 }}
                        >
                            {/* Connector line */}
                            {!isLast && (
                                <div
                                    className="absolute left-[18px] top-10 bottom-0 w-px"
                                    style={{ background: `linear-gradient(to bottom, ${cfg.color}40, transparent)`, height: 'calc(100% - 8px)' }}
                                />
                            )}

                            {/* Icon node */}
                            <div
                                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 z-10"
                                style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}
                            >
                                <Icon size={16} style={{ color: cfg.color }} />
                            </div>

                            {/* Content */}
                            <div className="pb-6 flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-3 flex-wrap">
                                    <div className="min-w-0">
                                        <p style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.4 }}>
                                            {event.event}
                                        </p>
                                        <p style={{ fontSize: 11, color: '#334155', marginTop: 3 }}>
                                            {format(new Date(event.date), 'MMM dd, yyyy  •  HH:mm')}
                                        </p>
                                    </div>
                                    <span
                                        className="font-bold px-2.5 py-1 rounded-lg flex-shrink-0"
                                        style={{ fontSize: 10, color: status.color, background: `${status.color}12`, border: `1px solid ${status.color}25`, textTransform: 'uppercase', letterSpacing: '0.06em' }}
                                    >
                                        {status.label}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};
