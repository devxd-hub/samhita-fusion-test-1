
export enum MedicalSystem {
  ALLOPATHY = 'Allopathy',
  AYURVEDA = 'Ayurveda',
  HOMEOPATHY = 'Homeopathy',
  UNANI = 'Unani',
  SIDDHA = 'Siddha',
  TCM = 'Traditional Chinese Medicine'
}

export type UserRole = 'Doctor' | 'Researcher' | 'Patient' | 'Admin';

export interface User {
  email: string;
  name: string;
  role: UserRole;
  password?: string; // Mock DB only
}

export interface StandardizedTerm {
  originalTerm: string;
  standardizedCode: string; // WHO TM Code or ICD-11
  standardizedTerm: string;
  confidence: number;
  category: 'Disease' | 'Symptom' | 'Treatment' | 'Herb/Drug';
}

export interface PatientCase {
  id: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  primarySystem: MedicalSystem;
  clinicalNotes: string;
  mappedTerms: StandardizedTerm[];
  date: string;
  consentObtained: boolean;
}

export interface GraphNode {
  id: string;
  group: number; // 1: Disease, 2: Treatment, 3: Symptom
  description?: string; // Added for interactivity
  system?: string;      // Added context
  evidenceLevel?: 'High' | 'Medium' | 'Low';
}

export interface GraphLink {
  source: string;
  target: string;
  value: number;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

// --- Admin Types ---
export interface AdminSystemMetric {
  label: string;
  value: number; // 0-100
  status: 'optimal' | 'warning' | 'critical';
  unit: string;
}

export interface SecurityLog {
  id: number;
  timestamp: string;
  event: string;
  severity: 'low' | 'medium' | 'high';
  ip: string;
}

export interface PendingUser {
  id: number;
  name: string;
  role: UserRole;
  institution: string;
  status: 'pending' | 'verified' | 'rejected';
  date: string;
}
