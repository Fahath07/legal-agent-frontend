import { motion } from 'framer-motion';
import { FileText, AlertTriangle, DollarSign, Clock, TrendingDown } from 'lucide-react';
import type { AnalysisReport } from '../../types';

interface ExecutiveSummaryProps {
    report: AnalysisReport;
}

const riskColors: Record<string, string> = {
    low: '#10b981',
    moderate: '#3b82f6',
    significant: '#f59e0b',
    high: '#f97316',
    critical: '#ef4444',
};

const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency, notation: 'compact', maximumFractionDigits: 1 }).format(amount);
};

export const ExecutiveSummary = ({ report }: ExecutiveSummaryProps) => {
    const totalMaxPenalty = report.penalty_estimates.reduce((sum, p) => sum + p.max_amount, 0);
    const riskColor = riskColors[report.risk_level] || '#f59e0b';

    const kpis = [
        {
            label: 'Risk Level',
            value: report.risk_level.toUpperCase(),
            icon: AlertTriangle,
            color: riskColor,
            bg: `${riskColor}10`,
            border: `${riskColor}25`,
        },
        {
            label: 'Max Exposure',
            value: `${formatCurrency(totalMaxPenalty, 'EUR')}+`,
            icon: DollarSign,
            color: '#f97316',
            bg: 'rgba(249,115,22,0.08)',
            border: 'rgba(249,115,22,0.2)',
        },
        {
            label: 'Regulations',
            value: `${report.regulations_triggered.length} Triggered`,
            icon: FileText,
            color: '#3b82f6',
            bg: 'rgba(59,130,246,0.08)',
            border: 'rgba(59,130,246,0.2)',
        },
        {
            label: 'Legal Findings',
            value: `${report.legal_findings.length} Issues`,
            icon: TrendingDown,
            color: '#8b5cf6',
            bg: 'rgba(139,92,246,0.08)',
            border: 'rgba(139,92,246,0.2)',
        },
    ];

    return (
        <div className="space-y-4">
            {/* KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {kpis.map((kpi, i) => (
                    <motion.div
                        key={kpi.label}
                        className="glass-card p-4"
                        style={{ borderRadius: 12 }}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                                style={{ background: kpi.bg, border: `1px solid ${kpi.border}` }}>
                                <kpi.icon size={13} style={{ color: kpi.color }} />
                            </div>
                            <span style={{ fontSize: 10, color: '#475569', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                                {kpi.label}
                            </span>
                        </div>
                        <div className="font-black" style={{ fontSize: 18, color: kpi.color }}>{kpi.value}</div>
                    </motion.div>
                ))}
            </div>

            {/* Summary card */}
            <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #a88a20, #d4af37)', boxShadow: '0 4px 16px rgba(212,175,55,0.2)' }}>
                        <FileText size={17} className="text-black" />
                    </div>
                    <div>
                        <h3 style={{ fontSize: 14, fontWeight: 800, color: '#f1f5f9' }}>Executive Legal Summary</h3>
                        <p style={{ fontSize: 11, color: '#475569' }}>AI-Generated General Counsel Report</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1.5" style={{ color: '#334155', fontSize: 11 }}>
                        <Clock size={11} />
                        <span>{new Date(report.created_at).toLocaleString()}</span>
                    </div>
                </div>

                <div className="divider mb-5" />

                <motion.div
                    style={{
                        fontSize: 13,
                        color: '#94a3b8',
                        lineHeight: 1.75,
                        whiteSpace: 'pre-line',
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: 10,
                        padding: '18px 20px',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    {report.executive_summary}
                </motion.div>
            </div>

            {/* Penalty Estimates */}
            {report.penalty_estimates.length > 0 && (
                <div className="glass-card p-5">
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>
                        Regulatory Penalty Exposure
                    </p>
                    <div className="space-y-2">
                        {report.penalty_estimates.map((p, i) => (
                            <motion.div
                                key={i}
                                className="flex items-center gap-4 p-3 rounded-xl"
                                style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.12)' }}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.08 }}
                            >
                                <span style={{ fontWeight: 800, fontSize: 12, color: '#ef4444', width: 80, flexShrink: 0 }}>
                                    {p.regulation}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <p style={{ fontSize: 11, color: '#64748b', lineHeight: 1.5 }}>{p.basis}</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <p style={{ fontSize: 10, color: '#475569' }}>{formatCurrency(p.min_amount, p.currency)} –</p>
                                    <p style={{ fontSize: 13, fontWeight: 800, color: '#ef4444' }}>
                                        {formatCurrency(p.max_amount, p.currency)}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
