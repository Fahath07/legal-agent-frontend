export type RiskLevel = 'low' | 'moderate' | 'significant' | 'high' | 'critical';

export interface ComplianceScore {
    privacy: number;
    contracts: number;
    regulatory: number;
    governance: number;
    disclosure: number;
    overall: number;
}

export interface AgentStatus {
    id: string;
    name: string;
    status: 'idle' | 'running' | 'completed' | 'error';
    progress: number;
    message?: string;
    duration?: number;
}

export interface Regulation {
    name: string;
    article?: string;
    section?: string;
    description: string;
    applicable: boolean;
    severity: RiskLevel;
}

export interface LegalFinding {
    id: string;
    category: string;
    title: string;
    description: string;
    severity: RiskLevel;
    regulations: Regulation[];
    recommendation: string;
    reasoning: string;
    confidence?: string;
    business_impact?: string;
}

export interface ConfidenceScore {
    score: number;
    evidence_strength: string;
    reasoning_depth: string;
    matched_regulations: number;
}

export interface EvidenceItem {
    source: string;
    timestamp: string;
    status: string;
    integrity: string;
}

export interface PenaltyEstimate {
    regulation: string;
    min_amount: number;
    max_amount: number;
    currency: string;
    basis: string;
}

export interface DisclosureNotice {
    type: string;
    audience: string;
    deadline: string;
    content: string;
    regulatory_requirement: string;
}

export interface ComplianceAction {
    priority: 'immediate' | 'short_term' | 'long_term';
    action: string;
    owner: string;
    deadline: string;
    legal_basis: string;
}

export interface AnalysisReport {
    id: string;
    incident_id: string;
    created_at: string;
    incident_summary: string;
    incident_type: string;
    risk_level: RiskLevel;
    compliance_scores: ComplianceScore;
    legal_findings: LegalFinding[];
    regulations_triggered: Regulation[];
    penalty_estimates: PenaltyEstimate[];
    immediate_actions: ComplianceAction[];
    long_term_actions: ComplianceAction[];
    disclosure_notices: DisclosureNotice[];
    legal_hold_recommended: boolean;
    executive_summary: string;
    ai_reasoning: string;
    audit_trail: AuditEntry[];
    compliance_timeline: TimelineEvent[];
    export_urls?: { pdf?: string; json?: string; md?: string };
    confidence_score?: ConfidenceScore;
    evidence?: EvidenceItem[];
}

export interface AuditEntry {
    timestamp: string;
    agent: string;
    action: string;
    details: string;
}

export interface TimelineEvent {
    date: string;
    event: string;
    type: 'incident' | 'notification' | 'action' | 'deadline' | 'filing';
    status: 'pending' | 'completed' | 'overdue';
}

export interface IncidentInput {
    description: string;
    incident_type?: string;
    affected_systems?: string[];
    affected_data_types?: string[];
    jurisdiction?: string;
    company_size?: string;
    industry?: string;
    api_key?: string;
}

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'error' | 'success';
    timestamp: string;
    read: boolean;
}
