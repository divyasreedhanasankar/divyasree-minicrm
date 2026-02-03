export type LeadStatus = 'new' | 'contacted' | 'converted';

export interface Lead {
  id: string;
  name: string;
  email: string;
  source: string;
  status: LeadStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  source: string;
  status: LeadStatus;
  notes?: string;
}
