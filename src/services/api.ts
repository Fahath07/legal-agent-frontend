import axios from 'axios';
import type { AnalysisReport, IncidentInput } from '../types';

const BASE_URL = '/api';

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 120000,
    headers: { 'Content-Type': 'application/json' },
});

export const analyzeIncident = async (input: IncidentInput): Promise<AnalysisReport> => {
    const { data } = await api.post('/analyze', input);
    return data;
};

export const getReport = async (id: string): Promise<AnalysisReport> => {
    const { data } = await api.get(`/report/${id}`);
    return data;
};

export const analyzeContract = async (text: string) => {
    const { data } = await api.post('/contract', { text });
    return data;
};

export const checkCompliance = async (params: Record<string, string>) => {
    const { data } = await api.post('/compliance', params);
    return data;
};

export const checkPrivacy = async (params: Record<string, string>) => {
    const { data } = await api.post('/privacy', params);
    return data;
};

export const getDashboardData = async () => {
    const { data } = await api.get('/dashboard');
    return data;
};

export const exportPDF = async (reportId: string): Promise<Blob> => {
    const { data } = await api.get(`/export/pdf/${reportId}`, { responseType: 'blob' });
    return data;
};

export const exportJSON = async (reportId: string): Promise<object> => {
    const { data } = await api.get(`/export/json/${reportId}`);
    return data;
};

export const exportMarkdown = async (reportId: string): Promise<string> => {
    const { data } = await api.get(`/export/md/${reportId}`);
    return data;
};

// Demo/mock for when backend is not connected
export const mockAnalyze = async (input: IncidentInput): Promise<AnalysisReport> => {
    await new Promise(r => setTimeout(r, 3000));
    return generateMockReport(input);
};

const generateMockReport = (input: IncidentInput): AnalysisReport => {
    const now = new Date().toISOString();
    const isDataBreach = input.description.toLowerCase().includes('database') ||
        input.description.toLowerCase().includes('exposed') ||
        input.description.toLowerCase().includes('data');

    return {
        id: `report-${Date.now()}`,
        incident_id: `INC-${Date.now()}`,
        created_at: now,
        incident_summary: input.description,
        incident_type: isDataBreach ? 'Data Breach' : 'Compliance Violation',
        risk_level: 'high',
        compliance_scores: {
            privacy: isDataBreach ? 35 : 72,
            contracts: 78,
            regulatory: isDataBreach ? 42 : 68,
            governance: 74,
            disclosure: isDataBreach ? 55 : 81,
            overall: isDataBreach ? 51 : 71,
        },
        legal_findings: [
            {
                id: 'finding-1',
                category: 'Privacy & Data Protection',
                title: 'Personal Data Exposure Detected',
                description: 'Customer personally identifiable information was accessible without authorization, constituting a notifiable data breach under applicable privacy regulations.',
                severity: 'critical',
                regulations: [
                    { name: 'GDPR', article: 'Article 33-34', description: 'Mandatory breach notification within 72 hours to supervisory authority', applicable: true, severity: 'critical' },
                    { name: 'CCPA', section: 'Section 1798.82', description: 'California breach notification requirements', applicable: true, severity: 'high' },
                ],
                recommendation: 'Immediately notify the Data Protection Authority within 72 hours. Begin customer notification process within 7 days.',
                reasoning: 'Under GDPR Article 33, any personal data breach that is likely to result in a risk to the rights and freedoms of natural persons must be reported to the supervisory authority without undue delay and, where feasible, not later than 72 hours after becoming aware of it.',
            },
            {
                id: 'finding-2',
                category: 'Regulatory Compliance',
                title: 'PCI DSS Payment Data Risk',
                description: 'If payment card data was included in the exposed dataset, PCI DSS compliance obligations are triggered.',
                severity: 'high',
                regulations: [
                    { name: 'PCI DSS', section: 'Requirement 12.10', description: 'Incident response procedures for payment data breaches', applicable: true, severity: 'high' },
                ],
                recommendation: 'Engage qualified security assessor (QSA) and notify payment card brands within 24 hours.',
                reasoning: 'PCI DSS Requirement 12.10 mandates immediate response to suspected or confirmed security incidents involving payment data.',
            },
            {
                id: 'finding-3',
                category: 'Corporate Governance',
                title: 'Board Notification Required',
                description: 'Material security incidents require timely board-level disclosure and documentation.',
                severity: 'significant',
                regulations: [
                    { name: 'SOC 2', section: 'CC7.4', description: 'Security incident response and communication', applicable: true, severity: 'significant' },
                ],
                recommendation: 'Brief the Board of Directors within 24 hours and prepare a formal incident report.',
                reasoning: 'SOC 2 CC7.4 requires that identified security incidents are communicated to defined internal and external parties in a timely manner.',
            },
        ],
        regulations_triggered: [
            { name: 'GDPR', article: 'Article 33-34', description: '72-hour breach notification', applicable: true, severity: 'critical' },
            { name: 'CCPA', section: '1798.82', description: 'California breach notification', applicable: true, severity: 'high' },
            { name: 'PCI DSS', section: 'Req 12.10', description: 'Payment data incident response', applicable: true, severity: 'high' },
            { name: 'ISO 27001', section: 'A.16.1.5', description: 'Information security incident response', applicable: true, severity: 'significant' },
            { name: 'NIST', section: 'IR-6', description: 'Incident reporting procedures', applicable: true, severity: 'moderate' },
        ],
        penalty_estimates: [
            { regulation: 'GDPR', min_amount: 100000, max_amount: 20000000, currency: 'EUR', basis: '4% of global annual turnover or €20M, whichever higher' },
            { regulation: 'CCPA', min_amount: 2500, max_amount: 7500, currency: 'USD', basis: 'Per violation; $7,500 for intentional violations' },
            { regulation: 'PCI DSS', min_amount: 5000, max_amount: 100000, currency: 'USD', basis: 'Per month until compliance is restored' },
        ],
        immediate_actions: [
            { priority: 'immediate', action: 'Contain the data breach and revoke unauthorized access', owner: 'CISO / IT Security Team', deadline: 'Within 2 hours', legal_basis: 'GDPR Article 32 - Security of processing' },
            { priority: 'immediate', action: 'Notify Data Protection Authority (DPA) within 72 hours', owner: 'DPO / Legal Team', deadline: 'Within 72 hours', legal_basis: 'GDPR Article 33' },
            { priority: 'immediate', action: 'Engage forensic investigation team and preserve evidence', owner: 'Legal Team / IT Security', deadline: 'Within 4 hours', legal_basis: 'Legal Hold Obligation' },
            { priority: 'immediate', action: 'Issue internal legal hold notice to all relevant employees', owner: 'General Counsel', deadline: 'Within 24 hours', legal_basis: 'Evidence Preservation Doctrine' },
        ],
        long_term_actions: [
            { priority: 'long_term', action: 'Conduct comprehensive GDPR Data Protection Impact Assessment (DPIA)', owner: 'DPO', deadline: '30 days', legal_basis: 'GDPR Article 35' },
            { priority: 'long_term', action: 'Review and update data security policies and procedures', owner: 'CISO / Legal', deadline: '60 days', legal_basis: 'ISO 27001 A.18.2' },
            { priority: 'long_term', action: 'Implement enhanced data access controls and monitoring', owner: 'IT Security', deadline: '90 days', legal_basis: 'NIST SP 800-53 AC-2' },
            { priority: 'long_term', action: 'Schedule annual third-party penetration testing', owner: 'CISO', deadline: '6 months', legal_basis: 'PCI DSS Requirement 11.3' },
        ],
        disclosure_notices: [
            {
                type: 'Regulatory Filing',
                audience: 'Data Protection Authority',
                deadline: '72 hours from discovery',
                content: 'GDPR Article 33 Breach Notification: Unauthorized access to customer database containing PII data. Approximately [X] individuals affected. Immediate containment measures implemented.',
                regulatory_requirement: 'GDPR Article 33',
            },
            {
                type: 'Customer Notification',
                audience: 'Affected Customers',
                deadline: '7 days from discovery',
                content: 'Notice of Data Security Incident: We are writing to inform you that your personal information may have been accessed without authorization. We take your privacy seriously and are taking immediate steps to protect your information.',
                regulatory_requirement: 'GDPR Article 34 / CCPA Section 1798.82',
            },
        ],
        legal_hold_recommended: true,
        executive_summary: `**CRITICAL LEGAL ALERT — IMMEDIATE ACTION REQUIRED**

A data security incident has been identified that triggers mandatory obligations under GDPR, CCPA, and PCI DSS. The organization faces potential regulatory fines of up to €20 million and significant reputational risk.

**Key Legal Obligations:**
• GDPR 72-hour breach notification to Data Protection Authority
• Customer notification within 7 days
• Forensic investigation and evidence preservation
• Board-level disclosure

**Financial Exposure:** €100K—€20M (GDPR) + USD $2,500—$7,500 per violation (CCPA)

**Overall Compliance Risk Score: ${isDataBreach ? '51' : '71'}/100 — ${isDataBreach ? 'HIGH' : 'MODERATE'} RISK**

LexGuardian AI recommends engaging external privacy counsel immediately and initiating your organization's Incident Response Plan within the next 2 hours.`,
        ai_reasoning: `The LexGuardian AI legal analysis engine performed a multi-agent assessment across 6 specialized domains:

**Regulatory Agent Analysis:** The incident description indicates unauthorized access to customer personal data, triggering mandatory notification obligations under GDPR Article 33 (72-hour DPA notification) and Article 34 (communication to data subjects when high risk). Applicable penalty regime: up to €20M or 4% of global annual turnover.

**Privacy Agent Analysis:** Customer database exposure affecting names, emails, phone numbers, and payment details constitutes processing of personal data under GDPR Article 4(1). The 6-hour exposure window creates a presumption of high risk to data subjects, mandating notification.

**Contract Agent Analysis:** Review vendor agreements for data processor liability clauses (GDPR Article 28). SLA breach implications if cloud/hosting vendor failed security obligations.

**Governance Agent Analysis:** Material security incident requiring board notification per corporate governance standards. Legal hold obligation triggered to preserve evidence for potential regulatory investigation.

**Litigation Agent Analysis:** High probability of regulatory investigation by DPA. Class action risk from affected data subjects (post-Schrems II). Estimated litigation timeline: 6-18 months.

**Disclosure Agent Analysis:** Three separate disclosure obligations identified across regulatory, customer, and board channels with differing timelines and content requirements.`,
        audit_trail: [
            { timestamp: now, agent: 'Regulatory Agent', action: 'Regulation Mapping', details: 'Identified 5 applicable regulations across GDPR, CCPA, PCI DSS, ISO 27001, NIST' },
            { timestamp: now, agent: 'Privacy Agent', action: 'PII Assessment', details: 'Confirmed exposure of names, emails, phone numbers, payment details — high-risk personal data' },
            { timestamp: now, agent: 'Contract Agent', action: 'Liability Analysis', details: 'Reviewed vendor agreement implications and data processor obligations' },
            { timestamp: now, agent: 'Governance Agent', action: 'Board Alert', details: 'Material incident classification — board notification recommended' },
            { timestamp: now, agent: 'Litigation Agent', action: 'Risk Prediction', details: 'High litigation probability assessed — legal hold recommended' },
            { timestamp: now, agent: 'Disclosure Agent', action: 'Notice Generation', details: 'Generated 2 disclosure notices: DPA filing + customer notification' },
        ],
        compliance_timeline: [
            { date: new Date(Date.now()).toISOString(), event: 'Incident Discovered & Contained', type: 'incident', status: 'completed' },
            { date: new Date(Date.now() + 2 * 3600000).toISOString(), event: 'Forensic Investigation Initiated', type: 'action', status: 'pending' },
            { date: new Date(Date.now() + 24 * 3600000).toISOString(), event: 'Legal Hold Issued', type: 'action', status: 'pending' },
            { date: new Date(Date.now() + 72 * 3600000).toISOString(), event: 'GDPR DPA Notification Deadline', type: 'deadline', status: 'pending' },
            { date: new Date(Date.now() + 7 * 24 * 3600000).toISOString(), event: 'Customer Notification Deadline', type: 'notification', status: 'pending' },
            { date: new Date(Date.now() + 30 * 24 * 3600000).toISOString(), event: 'DPIA Completion', type: 'filing', status: 'pending' },
        ],
    };
};

/**
 * Simulates progressive agent status updates, then calls the onComplete callback.
 */
export const simulateAgentProgress = (
    setAgentStatuses: (statuses: import('../types').AgentStatus[]) => void,
    onComplete: () => Promise<void>,
) => {
    const STEP_MS = 80;
    const targets = [100, 95, 98, 100, 92, 100];
    let progress = [0, 0, 0, 0, 0, 0];

    const interval = setInterval(() => {
        let allDone = true;
        progress = progress.map((p, i) => {
            const next = Math.min(p + Math.random() * 7 + 3, targets[i]);
            if (next < targets[i]) allDone = false;
            return next;
        });

        setAgentStatuses(progress.map((p, i) => ({
            id: String(i + 1),
            name: ['Regulatory Agent', 'Privacy Agent', 'Contract Agent', 'Governance Agent', 'Litigation Agent', 'Disclosure Agent'][i],
            status: (p >= targets[i] ? 'completed' : 'running') as import('../types').AgentStatus['status'],
            progress: Math.round(p),
        })));

        if (allDone) {
            clearInterval(interval);
            onComplete();
        }
    }, STEP_MS);
};
