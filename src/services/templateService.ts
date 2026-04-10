import { supabase } from '../lib/supabaseClient';

export interface TemplateCategory {
  id: string;
  category_name: string;
  parent_id?: string;
  template_type: 'form' | 'word' | 'excel';
  description?: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FormTemplate {
  id: string;
  form_name: string;
  description?: string;
  jurisdiction?: string;
  form_type: 'Statutory' | 'General';
  category_id?: string;
  status: 'Active' | 'Inactive';
  auto_generate: boolean;
  created_at: string;
  updated_at: string;
}

export interface WordReportTemplate {
  id: string;
  report_name: string;
  description?: string;
  category_id?: string;
  applicable_entity_types: string[];
  output_format: 'word' | 'pdf';
  status: 'Active' | 'Inactive';
  created_at: string;
  updated_at: string;
}

export interface ExcelReportTemplate {
  id: string;
  report_name: string;
  description?: string;
  category_id?: string;
  data_sources: string[];
  output_format: 'excel' | 'csv' | 'xml' | 'json';
  field_mappings: Record<string, any>;
  status: 'Active' | 'Inactive';
  created_at: string;
  updated_at: string;
}

export interface FormTemplateTrigger {
  id: string;
  form_template_id: string;
  trigger_name: string;
  trigger_type: 'event' | 'date' | 'workflow' | 'field_change';
  event_code?: string;
  priority: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TriggerCondition {
  id: string;
  trigger_id: string;
  condition_type: 'jurisdiction' | 'entity_type' | 'field_value' | 'date_range' | 'workflow_stage';
  condition_field?: string;
  condition_operator: 'equals' | 'not_equals' | 'contains' | 'in' | 'not_in' | 'greater_than' | 'less_than' | 'between';
  condition_value: any;
  logic_operator: 'AND' | 'OR';
  created_at: string;
}

export interface TemplatePlaceholder {
  id: string;
  template_id: string;
  template_type: 'form' | 'word' | 'excel';
  placeholder_key: string;
  placeholder_label: string;
  data_source: string;
  field_path?: string;
  data_type: 'text' | 'date' | 'number' | 'boolean' | 'array' | 'object';
  is_required: boolean;
  created_at: string;
}

export interface TemplateVersion {
  id: string;
  template_id: string;
  template_type: 'form' | 'word' | 'excel';
  version_number: string;
  change_notes?: string;
  old_data?: any;
  new_data: any;
  changed_by: string;
  changed_at: string;
}

export interface TemplateUsageLog {
  id: string;
  template_id: string;
  template_type: 'form' | 'word' | 'excel';
  entity_id?: number;
  entity_type?: string;
  generated_by: string;
  generated_at: string;
  trigger_id?: string;
  generation_status: 'success' | 'failed';
  error_message?: string;
}

export interface FormGenerationQueue {
  id: string;
  form_template_id: string;
  entity_id: number;
  entity_type: string;
  entity_name: string;
  trigger_id?: string;
  triggered_by: string;
  triggered_at: string;
  status: 'pending' | 'approved' | 'rejected' | 'generated';
  reviewed_by?: string;
  reviewed_at?: string;
  expires_at?: string;
  notes?: string;
}

export const getTemplateCategories = async (templateType?: 'form' | 'word' | 'excel'): Promise<TemplateCategory[]> => {
  let query = supabase
    .from('template_categories')
    .select('*')
    .order('sort_order', { ascending: true });

  if (templateType) {
    query = query.eq('template_type', templateType);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
};

export const createTemplateCategory = async (category: Omit<TemplateCategory, 'id' | 'created_at' | 'updated_at'>): Promise<TemplateCategory> => {
  const { data, error } = await supabase
    .from('template_categories')
    .insert([category])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateTemplateCategory = async (id: string, updates: Partial<TemplateCategory>): Promise<TemplateCategory> => {
  const { data, error } = await supabase
    .from('template_categories')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteTemplateCategory = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('template_categories')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getFormTemplates = async (): Promise<FormTemplate[]> => {
  const { data, error } = await supabase
    .from('form_templates')
    .select('*')
    .order('form_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getFormTemplateById = async (id: string): Promise<FormTemplate | null> => {
  const { data, error } = await supabase
    .from('form_templates')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const createFormTemplate = async (template: Omit<FormTemplate, 'id' | 'created_at' | 'updated_at'>): Promise<FormTemplate> => {
  const { data, error } = await supabase
    .from('form_templates')
    .insert([template])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateFormTemplate = async (id: string, updates: Partial<FormTemplate>): Promise<FormTemplate> => {
  const { data, error } = await supabase
    .from('form_templates')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteFormTemplate = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('form_templates')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const bulkUpdateFormTemplates = async (ids: string[], updates: Partial<FormTemplate>): Promise<void> => {
  const { error } = await supabase
    .from('form_templates')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .in('id', ids);

  if (error) throw error;
};

export const getWordReportTemplates = async (): Promise<WordReportTemplate[]> => {
  const { data, error } = await supabase
    .from('word_report_templates')
    .select('*')
    .order('report_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getWordReportTemplateById = async (id: string): Promise<WordReportTemplate | null> => {
  const { data, error } = await supabase
    .from('word_report_templates')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const createWordReportTemplate = async (template: Omit<WordReportTemplate, 'id' | 'created_at' | 'updated_at'>): Promise<WordReportTemplate> => {
  const { data, error } = await supabase
    .from('word_report_templates')
    .insert([template])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateWordReportTemplate = async (id: string, updates: Partial<WordReportTemplate>): Promise<WordReportTemplate> => {
  const { data, error } = await supabase
    .from('word_report_templates')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteWordReportTemplate = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('word_report_templates')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getExcelReportTemplates = async (): Promise<ExcelReportTemplate[]> => {
  const { data, error } = await supabase
    .from('excel_report_templates')
    .select('*')
    .order('report_name', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const getExcelReportTemplateById = async (id: string): Promise<ExcelReportTemplate | null> => {
  const { data, error } = await supabase
    .from('excel_report_templates')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const createExcelReportTemplate = async (template: Omit<ExcelReportTemplate, 'id' | 'created_at' | 'updated_at'>): Promise<ExcelReportTemplate> => {
  const { data, error } = await supabase
    .from('excel_report_templates')
    .insert([template])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateExcelReportTemplate = async (id: string, updates: Partial<ExcelReportTemplate>): Promise<ExcelReportTemplate> => {
  const { data, error } = await supabase
    .from('excel_report_templates')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteExcelReportTemplate = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('excel_report_templates')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getFormTemplateTriggers = async (formTemplateId: string): Promise<FormTemplateTrigger[]> => {
  const { data, error } = await supabase
    .from('form_template_triggers')
    .select('*')
    .eq('form_template_id', formTemplateId)
    .order('priority', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const createFormTemplateTrigger = async (trigger: Omit<FormTemplateTrigger, 'id' | 'created_at' | 'updated_at'>): Promise<FormTemplateTrigger> => {
  const { data, error } = await supabase
    .from('form_template_triggers')
    .insert([trigger])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateFormTemplateTrigger = async (id: string, updates: Partial<FormTemplateTrigger>): Promise<FormTemplateTrigger> => {
  const { data, error } = await supabase
    .from('form_template_triggers')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteFormTemplateTrigger = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('form_template_triggers')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getTriggerConditions = async (triggerId: string): Promise<TriggerCondition[]> => {
  const { data, error } = await supabase
    .from('trigger_conditions')
    .select('*')
    .eq('trigger_id', triggerId);

  if (error) throw error;
  return data || [];
};

export const createTriggerCondition = async (condition: Omit<TriggerCondition, 'id' | 'created_at'>): Promise<TriggerCondition> => {
  const { data, error } = await supabase
    .from('trigger_conditions')
    .insert([condition])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteTriggerCondition = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('trigger_conditions')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getTemplatePlaceholders = async (templateId: string, templateType: 'form' | 'word' | 'excel'): Promise<TemplatePlaceholder[]> => {
  const { data, error } = await supabase
    .from('template_placeholders')
    .select('*')
    .eq('template_id', templateId)
    .eq('template_type', templateType);

  if (error) throw error;
  return data || [];
};

export const getTemplateVersions = async (templateId: string, templateType: 'form' | 'word' | 'excel'): Promise<TemplateVersion[]> => {
  const { data, error } = await supabase
    .from('template_versions')
    .select('*')
    .eq('template_id', templateId)
    .eq('template_type', templateType)
    .order('changed_at', { ascending: false });

  if (error) throw error;
  return data || [];
};

export const createTemplateVersion = async (version: Omit<TemplateVersion, 'id' | 'changed_at'>): Promise<TemplateVersion> => {
  const { data, error } = await supabase
    .from('template_versions')
    .insert([version])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getTemplateUsageLogs = async (templateId: string, templateType: 'form' | 'word' | 'excel'): Promise<TemplateUsageLog[]> => {
  const { data, error } = await supabase
    .from('template_usage_logs')
    .select('*')
    .eq('template_id', templateId)
    .eq('template_type', templateType)
    .order('generated_at', { ascending: false });

  if (error) throw error;
  return data || [];
};

export const getTemplateUsageStats = async (): Promise<{ template_id: string; template_type: string; count: number; last_used: string }[]> => {
  const { data, error } = await supabase
    .from('template_usage_logs')
    .select('template_id, template_type, generated_at');

  if (error) throw error;

  const stats = new Map<string, { count: number; last_used: string }>();

  data?.forEach(log => {
    const key = `${log.template_id}-${log.template_type}`;
    const existing = stats.get(key);

    if (!existing || new Date(log.generated_at) > new Date(existing.last_used)) {
      stats.set(key, {
        count: (existing?.count || 0) + 1,
        last_used: log.generated_at
      });
    } else {
      stats.set(key, {
        ...existing,
        count: existing.count + 1
      });
    }
  });

  return Array.from(stats.entries()).map(([key, value]) => {
    const [template_id, template_type] = key.split('-');
    return { template_id, template_type, ...value };
  });
};

export const getFormGenerationQueue = async (status?: string): Promise<FormGenerationQueue[]> => {
  let query = supabase
    .from('form_generation_queue')
    .select('*')
    .order('triggered_at', { ascending: false });

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
};

export const createFormGenerationQueueItem = async (item: Omit<FormGenerationQueue, 'id' | 'triggered_at'>): Promise<FormGenerationQueue> => {
  const { data, error } = await supabase
    .from('form_generation_queue')
    .insert([item])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateFormGenerationQueueItem = async (id: string, updates: Partial<FormGenerationQueue>): Promise<FormGenerationQueue> => {
  const { data, error } = await supabase
    .from('form_generation_queue')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const bulkUpdateQueueItems = async (ids: string[], updates: Partial<FormGenerationQueue>): Promise<void> => {
  const { error } = await supabase
    .from('form_generation_queue')
    .update(updates)
    .in('id', ids);

  if (error) throw error;
};

export const deleteFormGenerationQueueItem = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('form_generation_queue')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const getTemplateCategoryCounts = async (templateType: 'form' | 'word' | 'excel'): Promise<Record<string, number>> => {
  let query = supabase.from('template_categories').select('id');

  if (templateType === 'form') {
    const { data: templates } = await supabase
      .from('form_templates')
      .select('category_id');

    const counts: Record<string, number> = {};
    templates?.forEach(t => {
      if (t.category_id) {
        counts[t.category_id] = (counts[t.category_id] || 0) + 1;
      }
    });
    return counts;
  } else if (templateType === 'word') {
    const { data: templates } = await supabase
      .from('word_report_templates')
      .select('category_id');

    const counts: Record<string, number> = {};
    templates?.forEach(t => {
      if (t.category_id) {
        counts[t.category_id] = (counts[t.category_id] || 0) + 1;
      }
    });
    return counts;
  } else {
    const { data: templates } = await supabase
      .from('excel_report_templates')
      .select('category_id');

    const counts: Record<string, number> = {};
    templates?.forEach(t => {
      if (t.category_id) {
        counts[t.category_id] = (counts[t.category_id] || 0) + 1;
      }
    });
    return counts;
  }
};
