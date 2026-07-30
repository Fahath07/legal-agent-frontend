import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { AnalysisReport, AgentStatus, IncidentInput, Notification } from '../types';

interface AnalysisContextType {
    report: AnalysisReport | null;
    setReport: (r: AnalysisReport | null) => void;
    isAnalyzing: boolean;
    setIsAnalyzing: (v: boolean) => void;
    agentStatuses: AgentStatus[];
    setAgentStatuses: (a: AgentStatus[]) => void;
    currentIncident: IncidentInput | null;
    setCurrentIncident: (i: IncidentInput | null) => void;
    notifications: Notification[];
    addNotification: (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
    markRead: (id: string) => void;
    recentReports: AnalysisReport[];
    addReport: (r: AnalysisReport) => void;
}

const AnalysisContext = createContext<AnalysisContextType>({} as AnalysisContextType);

export const AnalysisProvider = ({ children }: { children: ReactNode }) => {
    const [report, setReport] = useState<AnalysisReport | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [agentStatuses, setAgentStatuses] = useState<AgentStatus[]>([]);
    const [currentIncident, setCurrentIncident] = useState<IncidentInput | null>(null);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [recentReports, setRecentReports] = useState<AnalysisReport[]>([]);

    const addNotification = (n: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
        const notification: Notification = {
            ...n,
            id: Math.random().toString(36).slice(2),
            timestamp: new Date().toISOString(),
            read: false,
        };
        setNotifications(prev => [notification, ...prev].slice(0, 20));
    };

    const markRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const addReport = (r: AnalysisReport) => {
        setRecentReports(prev => [r, ...prev].slice(0, 10));
    };

    return (
        <AnalysisContext.Provider value={{
            report, setReport,
            isAnalyzing, setIsAnalyzing,
            agentStatuses, setAgentStatuses,
            currentIncident, setCurrentIncident,
            notifications, addNotification, markRead,
            recentReports, addReport,
        }}>
            {children}
        </AnalysisContext.Provider>
    );
};

export const useAnalysis = () => useContext(AnalysisContext);
