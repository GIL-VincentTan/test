import { supabase } from '../lib/supabaseClient';

export interface LookupValue {
  id: string;
  code: string;
  name: string;
  sort_order: number;
  status: string;
}

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  department: string;
  status: string;
}

export interface MasterFile {
  id: string;
  code: string;
  name: string | null;
  full_legal_name: string;
  master_file_type: string | null; // deprecated
  master_file_type_id: string | null;
  master_file_type_lookup?: LookupValue;
  category: string | null;
  status: string | null; // deprecated
  status_id: string | null;
  status_lookup?: LookupValue;
  jurisdiction_id: string | null;
  jurisdiction_lookup?: LookupValue;
  risk_rating_id: string | null;
  risk_rating_lookup?: LookupValue;
  nationality_id: string | null;
  nationality_lookup?: LookupValue;
  // Individual fields
  first_name: string | null;
  middle_name: string | null;
  last_name: string | null;
  date_of_birth: string | null;
  // Company fields
  incorporation_date: string | null;
  business_registration_number: string | null;
  industry_sector: string | null;
  company_size: string | null;
  // Common fields
  chinese_name: string | null;
  alternative_names: string | null;
  tags: string[] | null;
  assigned_group_id: string | null;
  assigned_group_code: string | null;
  assigned_group?: MasterFile;
  relationship_manager_id: string | null;
  relationship_manager?: User;
  data_completeness_score: number;
  // Original fields
  client_since: string | null;
  primary_contact_person: string | null;
  office_telephone: string | null;
  office_email: string | null;
  website: string | null;
  billing_entity: string | null;
  billing_contact: string | null;
  billing_address: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface MasterFileAddress {
  id: string;
  masterfile_id: string;
  mf_code: string;
  address_card_id: string;
  address_type: string;
  effective_date: string;
  end_date: string;
  is_active: boolean;
  remarks: string;
  address_card?: any;
}

export type ContactType = 'TM' | 'TO' | 'TD' | 'EB' | 'WA' | 'SK' | 'WC' | 'TG' | 'WS';

export interface Contact {
  id: string;
  masterfile_id: string;
  mf_code: string | null;
  contact_type: ContactType;
  contact_value: string;
  is_preferred: boolean;
  effective_date: string;
  end_date: string | null;
  is_active: boolean;
  remarks: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Relation {
  id: string;
  rel_class: string;
  from_entity_id: string;
  from_mf_code: string | null;
  to_entity_id: string;
  to_mf_code: string | null;
  relationship_type_id: string;
  effective_date: string;
  end_date: string | null;
  is_active: boolean;
  remarks: string | null;
  created_at?: string;
  updated_at?: string;
  from_masterfile?: MasterFile;
  to_masterfile?: MasterFile;
  relationship_type?: RelationshipType;
}

export interface RelationshipType {
  id: string;
  type_code: string;
  description: string;
  class: string;
  is_active: boolean;
}

export interface IdentityDetail {
  id: string;
  entity_type: string;
  entity_id: string;
  mf_code: string | null;
  identity_type_id: string;
  identity_number: string;
  issue_date: string;
  expiry_date: string;
  issuing_country: string;
  issuing_authority: string;
  remarks: string;
  is_primary: boolean;
  identity_type?: any;
}

export interface IdentityRegister {
  id: string;
  entity_type: string;
  entity_id: string;
  mf_code: string | null;
  identity_type_id: string;
  register_number: string;
  register_date: string;
  registration_authority: string;
  status: string;
  remarks: string;
  verified_by: string | null;
  verification_date: string | null;
  verification_method: string | null;
  identity_type?: any;
}

const TYPE_CODE_PREFIX: Record<string, string> = {
  C: 'MF',
  I: 'IND',
  T: 'MF',
  F: 'MF',
  P: 'MF',
  L: 'CL',
  R: 'PRJ',
};

export const masterfileService = {
  async generateNextCode(typeCode: string): Promise<string> {
    const prefix = TYPE_CODE_PREFIX[typeCode] || 'MF';
    const pattern = `${prefix}-%`;
    const { data, error } = await supabase
      .from('masterfiles')
      .select('code')
      .like('code', pattern)
      .order('code', { ascending: false })
      .limit(1);

    if (error) throw error;

    let nextNum = 1;
    if (data && data.length > 0) {
      const lastCode = data[0].code;
      const numPart = lastCode.split('-').pop();
      if (numPart) nextNum = parseInt(numPart, 10) + 1;
    }
    return `${prefix}-${String(nextNum).padStart(3, '0')}`;
  },

  // Utility: Get masterfile code by ID
  async getMasterFileCode(masterfileId: string): Promise<string | null> {
    const { data, error } = await supabase
      .from('masterfiles')
      .select('code')
      .eq('id', masterfileId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching masterfile code:', error);
      return null;
    }
    return data?.code || null;
  },

  // Get all masterfiles with lookup data
  async getAllMasterFiles() {
    const { data, error } = await supabase
      .from('masterfiles')
      .select(`
        *,
        master_file_type_lookup:master_file_type_id(id, code, name),
        status_lookup:status_id(id, code, name),
        jurisdiction_lookup:jurisdiction_id(id, code, name),
        risk_rating_lookup:risk_rating_id(id, code, name),
        relationship_manager:relationship_manager_id(id, first_name, last_name, email, department)
      `)
      .order('code', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Get masterfile by ID with lookup data
  async getMasterFileById(id: string) {
    const { data, error } = await supabase
      .from('masterfiles')
      .select(`
        *,
        master_file_type_lookup:master_file_type_id(id, code, name),
        status_lookup:status_id(id, code, name),
        jurisdiction_lookup:jurisdiction_id(id, code, name),
        risk_rating_lookup:risk_rating_id(id, code, name),
        nationality_lookup:nationality_id(id, code, name),
        relationship_manager:relationship_manager_id(id, first_name, last_name, email, department),
        assigned_group:assigned_group_id(id, code, full_legal_name)
      `)
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  // Get masterfile by CODE (primary routing key)
  async getMasterFileByCode(code: string) {
    const { data, error } = await supabase
      .from('masterfiles')
      .select(`
        *,
        master_file_type_lookup:master_file_type_id(id, code, name),
        status_lookup:status_id(id, code, name),
        jurisdiction_lookup:jurisdiction_id(id, code, name),
        risk_rating_lookup:risk_rating_id(id, code, name),
        nationality_lookup:nationality_id(id, code, name),
        relationship_manager:relationship_manager_id(id, first_name, last_name, email, department),
        assigned_group:assigned_group_id(id, code, full_legal_name)
      `)
      .eq('code', code)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  // Create masterfile
  async createMasterFile(masterfile: Partial<MasterFile>) {
    const { data, error } = await supabase
      .from('masterfiles')
      .insert(masterfile)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update masterfile
  async updateMasterFile(id: string, masterfile: Partial<MasterFile>) {
    if (masterfile.assigned_group_id && !masterfile.assigned_group_code) {
      masterfile.assigned_group_code = await this.getMasterFileCode(masterfile.assigned_group_id);
    }

    const dateFields = ['client_since', 'incorporation_date', 'date_of_birth'] as const;
    const sanitized = { ...masterfile } as Record<string, unknown>;
    for (const field of dateFields) {
      if (field in sanitized && sanitized[field] === '') {
        sanitized[field] = null;
      }
    }

    const { data, error } = await supabase
      .from('masterfiles')
      .update(sanitized)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete masterfile
  async deleteMasterFile(id: string) {
    const { error } = await supabase
      .from('masterfiles')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  // Get masterfile addresses
  async getMasterFileAddresses(masterfileId: string) {
    const { data, error } = await supabase
      .from('masterfile_addresses')
      .select('*, address_card:address_cards(*)')
      .eq('masterfile_id', masterfileId)
      .order('effective_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Add address to masterfile
  async addMasterFileAddress(address: Partial<MasterFileAddress>) {
    if (address.masterfile_id && !address.mf_code) {
      address.mf_code = await this.getMasterFileCode(address.masterfile_id);
    }

    const { data, error } = await supabase
      .from('masterfile_addresses')
      .insert(address)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update masterfile address
  async updateMasterFileAddress(id: string, address: Partial<MasterFileAddress>) {
    const { data, error } = await supabase
      .from('masterfile_addresses')
      .update(address)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete masterfile address
  async deleteMasterFileAddress(id: string) {
    const { error } = await supabase
      .from('masterfile_addresses')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  // Get contacts for masterfile
  async getContacts(masterfileId: string) {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .eq('masterfile_id', masterfileId)
      .order('is_preferred', { ascending: false })
      .order('contact_type', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Add contact
  async addContact(contact: Partial<Contact>) {
    if (contact.masterfile_id && !contact.mf_code) {
      contact.mf_code = await this.getMasterFileCode(contact.masterfile_id);
    }

    const { data, error } = await supabase
      .from('contacts')
      .insert(contact)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update contact
  async updateContact(id: string, contact: Partial<Contact>) {
    const { data, error } = await supabase
      .from('contacts')
      .update(contact)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete contact
  async deleteContact(id: string) {
    const { error } = await supabase
      .from('contacts')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async getAllRelationsForMasterfile(masterfileId: string) {
    const selectQuery = `
      *,
      from_masterfile:from_entity_id(id, code, full_legal_name, master_file_type, category, status, jurisdiction_id, jurisdiction_lookup:jurisdiction_id(id, code, name), status_lookup:status_id(id, code, name), relationship_manager:relationship_manager_id(id, first_name, last_name)),
      to_masterfile:to_entity_id(id, code, full_legal_name, master_file_type, category, status, jurisdiction_id, jurisdiction_lookup:jurisdiction_id(id, code, name), status_lookup:status_id(id, code, name), relationship_manager:relationship_manager_id(id, first_name, last_name)),
      relationship_type:relationship_types(id, type_code, description, class, is_active)
    `;

    const [fromResult, toResult] = await Promise.all([
      supabase
        .from('relations')
        .select(selectQuery)
        .eq('from_entity_id', masterfileId)
        .order('effective_date', { ascending: false }),
      supabase
        .from('relations')
        .select(selectQuery)
        .eq('to_entity_id', masterfileId)
        .order('effective_date', { ascending: false })
    ]);

    if (fromResult.error) throw fromResult.error;
    if (toResult.error) throw toResult.error;

    const seen = new Set<string>();
    const combined: typeof fromResult.data = [];
    for (const r of [...(fromResult.data || []), ...(toResult.data || [])]) {
      if (!seen.has(r.id)) {
        seen.add(r.id);
        combined.push(r);
      }
    }
    return combined;
  },

  // Get relations for a masterfile
  async getRelations(relClass: string, masterfileId: string) {
    const { data, error } = await supabase
      .from('relations')
      .select(`
        *,
        from_masterfile:from_entity_id(id, code, full_legal_name, master_file_type),
        to_masterfile:to_entity_id(id, code, full_legal_name, master_file_type),
        relationship_type:relationship_types(id, type_code, description, class, is_active)
      `)
      .eq('rel_class', relClass)
      .eq('from_entity_id', masterfileId)
      .order('effective_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Add relation
  async addRelation(relation: Partial<Relation>) {
    // Auto-populate mf_code fields if not provided
    if (relation.from_entity_id && !relation.from_mf_code) {
      relation.from_mf_code = await this.getMasterFileCode(relation.from_entity_id);
    }
    if (relation.to_entity_id && !relation.to_mf_code) {
      relation.to_mf_code = await this.getMasterFileCode(relation.to_entity_id);
    }

    // Set defaults
    if (relation.is_active === undefined) {
      relation.is_active = true;
    }
    if (!relation.effective_date) {
      relation.effective_date = new Date().toISOString().split('T')[0];
    }

    const { data, error } = await supabase
      .from('relations')
      .insert(relation)
      .select(`
        *,
        from_masterfile:from_entity_id(id, code, full_legal_name, master_file_type),
        to_masterfile:to_entity_id(id, code, full_legal_name, master_file_type),
        relationship_type:relationship_types(id, type_code, description, class, is_active)
      `)
      .single();

    if (error) throw error;
    return data;
  },

  // Update relation
  async updateRelation(id: string, relation: Partial<Relation>) {
    // Auto-set is_active based on end_date
    if (relation.end_date && relation.is_active !== false) {
      relation.is_active = false;
    }

    const { data, error } = await supabase
      .from('relations')
      .update(relation)
      .eq('id', id)
      .select(`
        *,
        from_masterfile:from_entity_id(id, code, full_legal_name, master_file_type),
        to_masterfile:to_entity_id(id, code, full_legal_name, master_file_type),
        relationship_type:relationship_types(id, type_code, description, class, is_active)
      `)
      .single();

    if (error) throw error;
    return data;
  },

  // Delete relation
  async deleteRelation(id: string) {
    const { error } = await supabase
      .from('relations')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  // Get relationship types by class
  async getRelationshipTypesByClass(classCode: string) {
    const { data, error } = await supabase
      .from('relationship_types')
      .select('*')
      .eq('class', classCode)
      .eq('is_active', true)
      .order('description', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Get all active relationship types
  async getAllRelationshipTypes() {
    const { data, error } = await supabase
      .from('relationship_types')
      .select('*')
      .eq('is_active', true)
      .order('class', { ascending: true })
      .order('description', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Get identity details
  async getIdentityDetails(entityType: string, entityId: string) {
    const { data, error } = await supabase
      .from('identity_details')
      .select('*, identity_type:identity_types(*)')
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .order('is_primary', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Add identity detail
  async addIdentityDetail(identity: Partial<IdentityDetail>) {
    if (identity.entity_type === 'masterfile' && identity.entity_id && !identity.mf_code) {
      identity.mf_code = await this.getMasterFileCode(identity.entity_id);
    }

    const { data, error } = await supabase
      .from('identity_details')
      .insert(identity)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update identity detail
  async updateIdentityDetail(id: string, identity: Partial<IdentityDetail>) {
    const { data, error } = await supabase
      .from('identity_details')
      .update(identity)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete identity detail
  async deleteIdentityDetail(id: string) {
    const { error } = await supabase
      .from('identity_details')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  // Get identity registers
  async getIdentityRegisters(entityType: string, entityId: string) {
    const { data, error } = await supabase
      .from('identity_register')
      .select('*, identity_type:identity_types(*)')
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .order('register_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Add identity register
  async addIdentityRegister(register: Partial<IdentityRegister>) {
    if (register.entity_type === 'masterfile' && register.entity_id && !register.mf_code) {
      register.mf_code = await this.getMasterFileCode(register.entity_id);
    }

    const { data, error } = await supabase
      .from('identity_register')
      .insert(register)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update identity register
  async updateIdentityRegister(id: string, register: Partial<IdentityRegister>) {
    const { data, error } = await supabase
      .from('identity_register')
      .update(register)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete identity register
  async deleteIdentityRegister(id: string) {
    const { error } = await supabase
      .from('identity_register')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async bulkVerifyRegisters(ids: string[], verifiedBy: string, verificationMethod: string = 'Documentary') {
    const { data, error } = await supabase
      .from('identity_register')
      .update({
        status: 'Active',
        verified_by: verifiedBy,
        verification_date: new Date().toISOString().split('T')[0],
        verification_method: verificationMethod
      })
      .in('id', ids)
      .select();

    if (error) throw error;
    return data;
  },

  // Get lookup values by table name
  async getLookupValues(tableName: string) {
    const { data: lookupTable, error: tableError } = await supabase
      .from('lookup_tables')
      .select('id')
      .eq('table_name', tableName)
      .maybeSingle();

    if (tableError) throw tableError;
    if (!lookupTable) return [];

    const { data, error } = await supabase
      .from('lookup_values')
      .select('*')
      .eq('lookup_table_id', lookupTable.id)
      .eq('status', 'Active')
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Get all users (for relationship manager dropdown)
  async getAllUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('id, first_name, last_name, email, department, status')
      .eq('status', 'Active')
      .order('first_name', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Search masterfiles (for assigned group lookup)
  async searchMasterFiles(searchTerm: string, limit: number = 10) {
    const { data, error } = await supabase
      .from('masterfiles')
      .select('id, code, full_legal_name, master_file_type, master_file_type_id, master_file_type_lookup:master_file_type_id(id, code, name)')
      .or(`code.ilike.%${searchTerm}%,full_legal_name.ilike.%${searchTerm}%`)
      .limit(limit);

    if (error) throw error;
    return data;
  },

  async getEntities() {
    const { data, error } = await supabase
      .from('masterfiles')
      .select(`
        *,
        master_file_type_lookup:master_file_type_id(id, code, name),
        status_lookup:status_id(id, code, name),
        jurisdiction_lookup:jurisdiction_id(id, code, name)
      `)
      .not('master_file_type', 'in', '("L","R","I")')
      .order('full_legal_name', { ascending: true });

    if (error) throw error;
    return data;
  },
};
