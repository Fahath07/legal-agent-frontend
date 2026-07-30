import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, LayoutDashboard, FileSearch, FileText, Settings, Bell, Shield } from 'lucide-react';
import { useAnalysis } from '../../context/AnalysisContext';

const NAV_ITEMS = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/analysis', label: 'Analysis', icon: FileSearch },
    { to: '/reports', label: 'Reports', icon: FileText },
    { to: '/settings', label: 'Settings', icon: Settings },
];

export const Navbar = () => {
    const { notifications } = useAnalysis();
    const unread = notifications.filter(n => !n.read).length;
    const [showNotif, setShowNotif] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                {/* Brand */}
                <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none', flexShrink: 0 }}>
                    <div style={{
                        width: 32, height: 32, borderRadius: 9,
                        background: 'linear-gradient(135deg, #a88a20, #d4af37)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 3px 12px rgba(212,175,55,0.35)',
                        flexShrink: 0,
                    }}>
                        <Scale size={17} color="#0a0806" strokeWidth={2.2} />
                    </div>
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em' }}>
                        Lex<span style={{ color: '#d4af37' }}>Guardian</span>
                    </span>
                </NavLink>

                {/* Nav links — centered */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 2, marginLeft: 'auto', marginRight: 'auto' }}>
                    {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                        >
                            <Icon size={13} />
                            {label}
                        </NavLink>
                    ))}
                </div>

                {/* Right side */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    {/* Agent status pip */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px',
                        borderRadius: 99, border: '1px solid rgba(16,185,129,0.2)',
                        background: 'rgba(16,185,129,0.06)',
                    }}>
                        <div className="status-dot" />
                        <span style={{ fontSize: 10, fontWeight: 700, color: '#6ee7b7', letterSpacing: '0.06em' }}>
                            6 AGENTS
                        </span>
                    </div>

                    {/* Enterprise badge */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px',
                        borderRadius: 99, border: '1px solid rgba(212,175,55,0.18)',
                        background: 'rgba(212,175,55,0.07)',
                    }}>
                        <Shield size={11} color="#d4af37" />
                        <span style={{ fontSize: 10, fontWeight: 700, color: '#d4af37', letterSpacing: '0.06em' }}>
                            ENTERPRISE
                        </span>
                    </div>

                    {/* Notifications */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setShowNotif(!showNotif)}
                            style={{
                                width: 32, height: 32, borderRadius: 8, cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.08)',
                            }}
                        >
                            <Bell size={14} color="#64748b" />
                        </button>
                        {unread > 0 && (
                            <span className="notif-badge">{unread}</span>
                        )}

                        <AnimatePresence>
                            {showNotif && (
                                <motion.div
                                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                                    style={{
                                        position: 'absolute', top: 40, right: 0,
                                        width: 300, zIndex: 100,
                                        background: 'rgba(10,15,24,0.97)',
                                        border: '1px solid rgba(255,255,255,0.09)',
                                        borderRadius: 12,
                                        boxShadow: '0 16px 48px rgba(0,0,0,0.7)',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                                        <p style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9' }}>Notifications</p>
                                    </div>
                                    {notifications.length === 0 ? (
                                        <p style={{ padding: 20, fontSize: 12, color: '#475569', textAlign: 'center' }}>No notifications</p>
                                    ) : (
                                        <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                                            {notifications.slice(0, 8).map(n => (
                                                <div key={n.id} style={{
                                                    padding: '10px 16px',
                                                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                                                    background: n.read ? 'transparent' : 'rgba(212,175,55,0.04)',
                                                }}>
                                                    <p style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0' }}>{n.title}</p>
                                                    <p style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{n.message}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </nav>
    );
};
