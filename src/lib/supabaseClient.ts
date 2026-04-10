import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AddressCard {
  id: string;
  name?: string;
  address_line_1: string;
  address_line_2?: string;
  address_line_3?: string;
  address_line_4?: string;
  address_line_5?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
  formatting?: string;
  statutory: boolean;
  restricted: boolean;
  status: string;
  created_at: string;
  updated_at: string;
  created_by?: string;
  updated_by?: string;
  usage_count?: number;
}

export interface AddressUsage {
  id: string;
  address_card_id: string;
  entity_type: string;
  entity_id: number;
  usage_type: string;
  effective_date: string;
  end_date?: string;
  remarks?: string;
  created_at: string;
}

export interface AddressAuditLog {
  id: string;
  address_card_id?: string;
  action: string;
  old_values?: Record<string, unknown>;
  new_values?: Record<string, unknown>;
  merge_details?: Record<string, unknown>;
  performed_by: string;
  performed_at: string;
  reason?: string;
}
