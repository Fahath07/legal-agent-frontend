import { motion } from 'framer-motion';
import type { ComplianceScore, RiskLevel } from '../../types';

interface RiskGaugeProps {
    scores: ComplianceScore;
    riskLevel: RiskLevel;
}

const riskColors: Record<RiskLevel, string> = {
    low: '#10b981',
    moderate: '#3b82f6',
    significant: '#f59e0b',
    high: '#f97316',
    critical: '#ef4444',
};

const riskLabels: Record<RiskLevel, string> = {
    low: 'LOW', moderate: 'MODERATE', significant: 'SIGNIFICANT', high: 'HIGH', critical: 'CRITICAL',
};

const ScoreBar = ({ label, score }: { label: string; score: number }) => {
    const getBarColor = (s: number) => {
        if (s >= 80) return '#ef4444';
        if (s >= 60) return '#f97316';
        if (s >= 40) return '#f59e0b';
        if (s >= 20) return '#3b82f6';
        return '#10b981';
    };
    const color = getBarColor(score);

    return (
        <div>
            <div className="flex justify-between items-center mb-1.5">
                <span style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>{label}</span>
                <span style={{ fontSize: 12, fontWeight: 800, color }}>{score}</span>
            </div>
            <div className="progress-track">
                <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}60, ${color})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                />
            </div>
        </div>
    );
};

export const RiskGauge = ({ scores, riskLevel }: RiskGaugeProps) => {
    const riskColor = riskColors[riskLevel];
    const circumference = 2 * Math.PI * 54;
    const strokeDashoffset = circumference - (scores.overall / 100) * circumference;

    const categories = [
        { label: 'Privacy', score: scores.privacy },
        { label: 'Contracts', score: scores.contracts },
        { label: 'Regulatory', score: scores.regulatory },
        { label: 'Governance', score: scores.governance },
        { label: 'Disclosure', score: scores.disclosure },
    ];

    return (
        <div className="glass-card p-5">
            <p style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>
                Compliance Risk Score
            </p>

            {/* Main gauge */}
            <div className="flex items-center gap-6 mb-5">
                <div className="relative w-28 h-28 flex-shrink-0">
                    <svg className="w-28 h-28 -rotate-90" viewBox="0 0 128 128">
                        <circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                        <motion.circle
                            cx="64" cy="64" r="54"
                            fill="none"
                            stroke={riskColor}
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset }}
                            transition={{ duration: 2, ease: 'easeOut' }}
                            style={{ filter: `drop-shadow(0 0 8px ${riskColor}60)` }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.span
                            className="font-black"
                            style={{ fontSize: 24, color: riskColor }}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, type: 'spring' }}
                        >
                            {scores.overall}
                        </motion.span>
                        <span style={{ fontSize: 9, color: '#334155', fontWeight: 700 }}>/100</span>
                    </div>
                </div>

                <div className="flex-1">
                    <motion.div
                        className="font-black px-3 py-1.5 rounded-lg text-center mb-2"
                        style={{ background: `${riskColor}15`, border: `1px solid ${riskColor}25`, color: riskColor, fontSize: 12, letterSpacing: '0.06em' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        {riskLabels[riskLevel]} RISK
                    </motion.div>
                    <p style={{ fontSize: 11, color: '#334155', lineHeight: 1.5, textAlign: 'center' }}>
                        Aggregate compliance score across all legal domains
                    </p>
                </div>
            </div>

            {/* Category bars */}
            <div className="space-y-3">
                {categories.map((cat, i) => (
                    <motion.div key={cat.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 + 0.3 }}>
                        <ScoreBar label={cat.label} score={cat.score} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
