import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Key, Globe, Shield, Palette, Database, Save } from 'lucide-react';
import { useState } from 'react';

export const Settings = () => {
    const [backendUrl, setBackendUrl] = useState('http://localhost:8000');
    const [apiKey, setApiKey] = useState(localStorage.getItem('openai_key') || '');
    const [savedMsg, setSavedMsg] = useState(false);
    const [regulations, setRegulations] = useState<string[]>([
        'GDPR', 'CCPA', 'HIPAA', 'PCI DSS', 'ISO 27001', 'SOC 2', 'NIST', 'DPDP Act', 'EU AI Act'
    ]);
    const handleSave = () => {
        localStorage.setItem('openai_key', apiKey);
        setSavedMsg(true);
        setTimeout(() => setSavedMsg(false), 2200);
    };

    const toggleReg = (reg: string) => {
        setRegulations(prev =>
            prev.includes(reg) ? prev.filter(r => r !== reg) : [...prev, reg]
        );
    };

    const sections = [
        {
            icon: Key,
            title: 'API Configuration',
            color: '#3b82f6',
            content: (
                <div className="space-y-4">
                    <div>
                        <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                            Backend API URL
                        </label>
                        <input
                            value={backendUrl}
                            onChange={e => setBackendUrl(e.target.value)}
                            className="input-field"
                        />
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            <span style={{ fontSize: 11, color: '#10b981', fontWeight: 600 }}>Backend Connected — Agents Active</span>
                        </div>
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                            OpenAI API Key (optional)
                        </label>
                        <input
                            type="password"
                            value={apiKey}
                            onChange={e => setApiKey(e.target.value)}
                            placeholder="sk-..."
                            className="input-field"
                        />
                        <p style={{ fontSize: 11, color: '#334155', marginTop: 6 }}>
                            Leave blank to use the built-in rule-based engine (no API key required)
                        </p>
                    </div>
                </div>
            ),
        },
        {
            icon: Shield,
            title: 'Compliance Scope',
            color: '#d4af37',
            content: (
                <div>
                    <p style={{ fontSize: 11, color: '#475569', marginBottom: 12 }}>
                        Select the regulatory frameworks to include in analysis
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {['GDPR', 'CCPA', 'HIPAA', 'PCI DSS', 'ISO 27001', 'SOC 2', 'NIST', 'DPDP Act', 'EU AI Act'].map(reg => {
                            const active = regulations.includes(reg);
                            return (
                                <button
                                    key={reg}
                                    onClick={() => toggleReg(reg)}
                                    style={{
                                        padding: '6px 14px',
                                        borderRadius: 8,
                                        fontSize: 11,
                                        fontWeight: 700,
                                        cursor: 'pointer',
                                        border: `1px solid ${active ? 'rgba(212,175,55,0.3)' : 'rgba(255,255,255,0.07)'}`,
                                        background: active ? 'rgba(212,175,55,0.1)' : 'rgba(255,255,255,0.03)',
                                        color: active ? '#d4af37' : '#475569',
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    {active && '✓ '}{reg}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ),
        },
        {
            icon: Globe,
            title: 'Default Jurisdiction',
            color: '#10b981',
            content: (
                <div>
                    <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                        Default Jurisdiction
                    </label>
                    <select className="input-field" style={{ fontSize: 13 }}>
                        {['EU / GDPR', 'USA / CCPA', 'UK / UK-GDPR', 'India / DPDP', 'Global / Multi-jurisdictional'].map(j => (
                            <option key={j} style={{ background: '#0d1420' }}>{j}</option>
                        ))}
                    </select>
                    <p style={{ fontSize: 11, color: '#334155', marginTop: 6 }}>
                        Used when no jurisdiction is specified in the analysis form
                    </p>
                </div>
            ),
        },
    ];

    return (
        <div className="page-bg">
            <div className="container page-top" style={{ maxWidth: 800 }}>
                <div className="mb-8">
                    <div className="badge-gold mb-3 w-fit">Configuration</div>
                    <h1 className="font-display text-4xl font-black" style={{ color: '#f1f5f9' }}>
                        Settings
                    </h1>
                    <p style={{ color: '#475569', fontSize: 14, marginTop: 6 }}>
                        Configure LexGuardian AI for your organization
                    </p>
                </div>

                <div className="space-y-4">
                    {sections.map((section, i) => (
                        <motion.div
                            key={section.title}
                            className="glass-card p-6"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                                    style={{ background: `${section.color}12`, border: `1px solid ${section.color}25` }}>
                                    <section.icon size={17} style={{ color: section.color }} />
                                </div>
                                <h2 style={{ fontSize: 14, fontWeight: 800, color: '#f1f5f9' }}>{section.title}</h2>
                            </div>
                            <div className="divider mb-5" />
                            {section.content}
                        </motion.div>
                    ))}

                    {/* Save button */}
                    <motion.button
                        className="w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2"
                        style={{
                            background: savedMsg
                                ? 'rgba(16,185,129,0.15)'
                                : 'linear-gradient(135deg, #a88a20, #d4af37, #f0d060)',
                            color: savedMsg ? '#10b981' : '#0a0a0a',
                            border: savedMsg ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(212,175,55,0.3)',
                            fontSize: 14,
                            boxShadow: savedMsg ? 'none' : '0 4px 20px rgba(212,175,55,0.2)',
                        }}
                        onClick={handleSave}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Save size={16} />
                        {savedMsg ? '✓ Settings Saved' : 'Save Settings'}
                    </motion.button>

                    {/* Backend guide */}
                    <motion.div
                        className="glass-card p-5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="flex items-center gap-2.5 mb-4">
                            <Database size={15} style={{ color: '#d4af37' }} />
                            <h3 style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9' }}>Backend Startup Guide</h3>
                        </div>
                        <div className="code-block">
                            <p style={{ color: '#475569' }}># Install Python dependencies</p>
                            <p>cd backend && pip install -r requirements.txt</p>
                            <p style={{ color: '#475569', marginTop: 8 }}># Configure environment</p>
                            <p>cp .env.example .env</p>
                            <p style={{ color: '#475569', marginTop: 8 }}># Start FastAPI server</p>
                            <p>uvicorn api.main:app --reload --port <span style={{ color: '#d4af37' }}>8000</span></p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
