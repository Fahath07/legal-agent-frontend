import { motion } from 'framer-motion';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import type { ComplianceScore } from '../../types';
import { Activity } from 'lucide-react';

interface RiskRadarProps {
    scores: ComplianceScore;
}

export const RiskRadar = ({ scores }: RiskRadarProps) => {
    const data = [
        { subject: 'Privacy', score: scores.privacy },
        { subject: 'Contracts', score: scores.contracts },
        { subject: 'Regulatory', score: scores.regulatory },
        { subject: 'Governance', score: scores.governance },
        { subject: 'Disclosure', score: scores.disclosure },
    ];

    return (
        <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-3">
                <Activity size={14} style={{ color: '#d4af37' }} />
                <p style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Risk Radar
                </p>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                style={{ height: 200 }}
            >
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={data} cx="50%" cy="50%" outerRadius="72%">
                        <PolarGrid stroke="rgba(255,255,255,0.07)" />
                        <PolarAngleAxis
                            dataKey="subject"
                            tick={{ fontSize: 10, fill: '#475569', fontWeight: 600 }}
                        />
                        <Radar
                            name="Score"
                            dataKey="score"
                            stroke="#d4af37"
                            fill="#d4af37"
                            fillOpacity={0.12}
                            strokeWidth={1.5}
                        />
                        <Tooltip
                            contentStyle={{
                                background: 'rgba(13, 20, 32, 0.95)',
                                border: '1px solid rgba(212,175,55,0.25)',
                                borderRadius: '10px',
                                fontSize: '12px',
                                color: '#f1f5f9',
                            }}
                            // @ts-ignore
                            formatter={(val: number) => [`${val}/100`, 'Score']}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </motion.div>
        </div>
    );
};
