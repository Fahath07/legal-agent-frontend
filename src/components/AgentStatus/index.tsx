import { motion } from 'framer-motion';
import type { AgentStatus as AgentStatusType } from '../../types';
import { Shield, FileText, Lock, Building, Gavel, Bell, CheckCircle, AlertCircle, Loader } from 'lucide-react';

interface AgentStatusProps {
    agents: AgentStatusType[];
}

const agentIcons: Record<string, React.ElementType> = {
    'Regulatory Agent': Shield,
    'Contract Agent': FileText,
    'Privacy Agent': Lock,
    'Governance Agent': Building,
    'Litigation Agent': Gavel,
    'Disclosure Agent': Bell,
};

const agentColors: Record<string, string> = {
    'Regulatory Agent': '#3b82f6',
    'Contract Agent': '#8b5cf6',
    'Privacy Agent': '#10b981',
    'Governance Agent': '#d4af37',
    'Litigation Agent': '#ef4444',
    'Disclosure Agent': '#06b6d4',
};

const AgentCard = ({ agent, index }: { agent: AgentStatusType; index: number }) => {
    const Icon = agentIcons[agent.name] || Shield;
    const color = agentColors[agent.name] || '#3b82f6';
    const isDone = agent.status === 'completed';
    const isRunning = agent.status === 'running';

    return (
        <motion.div
            className={`agent-card ${isRunning ? 'active' : isDone ? 'done' : ''}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.06 }}
        >
            <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                    <Icon size={13} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#f1f5f9' }} className="truncate">
                        {agent.name}
                    </p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                    {isDone ? (
                        <CheckCircle size={12} style={{ color: '#10b981' }} />
                    ) : isRunning ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                            <Loader size={11} style={{ color }} />
                        </motion.div>
                    ) : (
                        <div className="w-2 h-2 rounded-full" style={{ background: '#1e293b' }} />
                    )}
                    <span style={{ fontSize: 10, fontWeight: 800, color: isDone ? '#10b981' : isRunning ? color : '#334155' }}>
                        {agent.progress}%
                    </span>
                </div>
            </div>

            {/* Progress track */}
            <div className="progress-track">
                <motion.div
                    className="h-full rounded-full"
                    style={{ background: isDone ? '#10b981' : `linear-gradient(90deg, ${color}80, ${color})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${agent.progress}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                />
            </div>

            {agent.message && (
                <p style={{ fontSize: 10, color: '#334155', marginTop: 5 }} className="truncate">
                    {agent.message}
                </p>
            )}
        </motion.div>
    );
};

export const AgentStatusPanel = ({ agents }: AgentStatusProps) => {
    const activeCount = agents.filter(a => a.status === 'running').length;
    const completedCount = agents.filter(a => a.status === 'completed').length;

    return (
        <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Agent Activity
                    </p>
                </div>
                <div className="flex gap-2">
                    {activeCount > 0 && (
                        <span className="badge-blue" style={{ fontSize: 10 }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                            {activeCount} Running
                        </span>
                    )}
                    {completedCount > 0 && (
                        <span style={{
                            fontSize: 10, fontWeight: 700, padding: '3px 8px',
                            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                            borderRadius: 99, color: '#10b981'
                        }}>
                            {completedCount} Done
                        </span>
                    )}
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
                {agents.map((agent, i) => (
                    <AgentCard key={agent.id} agent={agent} index={i} />
                ))}
            </div>
        </div>
    );
};
