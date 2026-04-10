/*
  # Template Management Tables Migration
  
  This migration creates tables for managing form templates, word reports, excel reports,
  and related template functionality including versioning, placeholders, and auto-generation.
  
  ## New Tables Created
  
  ### 1. template_categories
  - Hierarchical categories for organizing templates
  - Columns: id, category_name, parent_id, template_type, description, sort_order, is_active, created_at, updated_at
  - Primary key: id (uuid)
  - Self-referencing foreign key: parent_id (for hierarchy)
  - Supports form, word, and excel template types
  
  ### 2. form_templates
  - Statutory and internal forms library
  - Columns: id, form_name, description, jurisdiction, form_type, category_id, status, auto_generate, created_at, updated_at
  - Primary key: id (uuid)
  - Foreign key: category_id references template_categories
  
  ### 3. word_report_templates
  - Word document report templates
  - Columns: id, report_name, description, category_id, applicable_entity_types, output_format, status, created_at, updated_at
  - Primary key: id (uuid)
  - Foreign key: category_id references template_categories
  - Uses JSONB for applicable_entity_types array
  
  ### 4. excel_report_templates
  - Excel spreadsheet report templates
  - Columns: id, report_name, description, category_id, data_source, grouping_level, output_format, status, created_at, updated_at
  - Primary key: id (uuid)
  - Foreign key: category_id references template_categories
  
  ### 5. template_files
  - Stores actual template file data and metadata
  - Columns: id, template_id, template_type, file_name, file_path, file_size, mime_type, version, is_current, uploaded_at, uploaded_by
  - Primary key: id (uuid)
  - Generic template_id to reference any template type
  
  ### 6. template_placeholders
  - Defines placeholders used in templates for data merging
  - Columns: id, template_id, template_type, placeholder_name, data_source, field_path, format_string, is_required, created_at
  - Primary key: id (uuid)
  
  ### 7. template_versions
  - Tracks version history of templates
  - Columns: id, template_id, template_type, version_number, change_description, changed_by, changed_at
  - Primary key: id (uuid)
  
  ### 8. template_usage_logs
  - Audit log of template usage
  - Columns: id, template_id, template_type, entity_id, generated_by, generated_at, output_file_path, notes
  - Primary key: id (uuid)
  
  ### 9. form_template_triggers
  - Defines automatic form generation rules
  - Columns: id, form_template_id, trigger_event, entity_type, description, is_active, created_at, updated_at
  - Primary key: id (uuid)
  - Foreign key: form_template_id references form_templates
  
  ### 10. trigger_conditions
  - Conditional logic for form auto-generation
  - Columns: id, trigger_id, condition_field, condition_operator, condition_value, logical_operator, created_at
  - Primary key: id (uuid)
  - Foreign key: trigger_id references form_template_triggers
  
  ### 11. form_generation_queue
  - Queue for auto-generated forms
  - Columns: id, form_template_id, entity_id, trigger_id, status, priority, scheduled_for, generated_at, error_message, created_at
  - Primary key: id (uuid)
  - Foreign keys: form_template_id, trigger_id
  
  ## Security
  - RLS enabled on all tables
  - Policies created for authenticated and anonymous user access
  
  ## Notes
  - Tables created in dependency order
  - JSONB used for flexible array storage
  - Supports hierarchical category structure
  - Template versioning and audit trails included
*/

-- Create template_categories
CREATE TABLE IF NOT EXISTS template_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_name text NOT NULL,
  parent_id uuid REFERENCES template_categories(id) ON DELETE CASCADE,
  template_type text NOT NULL CHECK (template_type IN ('form', 'word', 'excel')),
  description text,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create form_templates
CREATE TABLE IF NOT EXISTS form_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_name text NOT NULL,
  description text,
  jurisdiction text,
  form_type text,
  category_id uuid REFERENCES template_categories(id),
  status text DEFAULT 'Active',
  auto_generate boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create word_report_templates
CREATE TABLE IF NOT EXISTS word_report_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_name text NOT NULL,
  description text,
  category_id uuid REFERENCES template_categories(id),
  applicable_entity_types jsonb DEFAULT '[]'::jsonb,
  output_format text DEFAULT 'DOCX',
  status text DEFAULT 'Active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create excel_report_templates
CREATE TABLE IF NOT EXISTS excel_report_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_name text NOT NULL,
  description text,
  category_id uuid REFERENCES template_categories(id),
  data_source text,
  grouping_level text,
  output_format text DEFAULT 'XLSX',
  status text DEFAULT 'Active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create template_files
CREATE TABLE IF NOT EXISTS template_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id uuid NOT NULL,
  template_type text NOT NULL CHECK (template_type IN ('form', 'word', 'excel')),
  file_name text NOT NULL,
  file_path text NOT NULL,
  file_size bigint,
  mime_type text,
  version integer DEFAULT 1,
  is_current boolean DEFAULT true,
  uploaded_at timestamptz DEFAULT now(),
  uploaded_by text
);

-- Create template_placeholders
CREATE TABLE IF NOT EXISTS template_placeholders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id uuid NOT NULL,
  template_type text NOT NULL CHECK (template_type IN ('form', 'word', 'excel')),
  placeholder_name text NOT NULL,
  data_source text,
  field_path text,
  format_string text,
  is_required boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create template_versions
CREATE TABLE IF NOT EXISTS template_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id uuid NOT NULL,
  template_type text NOT NULL CHECK (template_type IN ('form', 'word', 'excel')),
  version_number integer NOT NULL,
  change_description text,
  changed_by text,
  changed_at timestamptz DEFAULT now()
);

-- Create template_usage_logs
CREATE TABLE IF NOT EXISTS template_usage_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id uuid NOT NULL,
  template_type text NOT NULL CHECK (template_type IN ('form', 'word', 'excel')),
  entity_id integer,
  generated_by text,
  generated_at timestamptz DEFAULT now(),
  output_file_path text,
  notes text
);

-- Create form_template_triggers
CREATE TABLE IF NOT EXISTS form_template_triggers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_template_id uuid REFERENCES form_templates(id) ON DELETE CASCADE,
  trigger_event text NOT NULL,
  entity_type text,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create trigger_conditions
CREATE TABLE IF NOT EXISTS trigger_conditions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trigger_id uuid REFERENCES form_template_triggers(id) ON DELETE CASCADE,
  condition_field text NOT NULL,
  condition_operator text NOT NULL,
  condition_value text,
  logical_operator text DEFAULT 'AND',
  created_at timestamptz DEFAULT now()
);

-- Create form_generation_queue
CREATE TABLE IF NOT EXISTS form_generation_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_template_id uuid REFERENCES form_templates(id),
  entity_id integer NOT NULL,
  trigger_id uuid REFERENCES form_template_triggers(id),
  status text DEFAULT 'Pending',
  priority integer DEFAULT 5,
  scheduled_for timestamptz,
  generated_at timestamptz,
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_template_categories_parent_id ON template_categories(parent_id);
CREATE INDEX IF NOT EXISTS idx_template_categories_template_type ON template_categories(template_type);
CREATE INDEX IF NOT EXISTS idx_form_templates_category_id ON form_templates(category_id);
CREATE INDEX IF NOT EXISTS idx_word_report_templates_category_id ON word_report_templates(category_id);
CREATE INDEX IF NOT EXISTS idx_excel_report_templates_category_id ON excel_report_templates(category_id);
CREATE INDEX IF NOT EXISTS idx_template_files_template_id ON template_files(template_id, template_type);
CREATE INDEX IF NOT EXISTS idx_template_placeholders_template_id ON template_placeholders(template_id, template_type);
CREATE INDEX IF NOT EXISTS idx_template_versions_template_id ON template_versions(template_id, template_type);
CREATE INDEX IF NOT EXISTS idx_template_usage_logs_template_id ON template_usage_logs(template_id);
CREATE INDEX IF NOT EXISTS idx_form_template_triggers_form_template_id ON form_template_triggers(form_template_id);
CREATE INDEX IF NOT EXISTS idx_trigger_conditions_trigger_id ON trigger_conditions(trigger_id);
CREATE INDEX IF NOT EXISTS idx_form_generation_queue_status ON form_generation_queue(status);
CREATE INDEX IF NOT EXISTS idx_form_generation_queue_form_template_id ON form_generation_queue(form_template_id);

-- Enable Row Level Security
ALTER TABLE template_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE word_report_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE excel_report_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_placeholders ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_usage_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_template_triggers ENABLE ROW LEVEL SECURITY;
ALTER TABLE trigger_conditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_generation_queue ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies for authenticated users
CREATE POLICY "Authenticated users can view template_categories"
  ON template_categories FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view form_templates"
  ON form_templates FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view word_report_templates"
  ON word_report_templates FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view excel_report_templates"
  ON excel_report_templates FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view template_files"
  ON template_files FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view template_placeholders"
  ON template_placeholders FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view template_versions"
  ON template_versions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view template_usage_logs"
  ON template_usage_logs FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view form_template_triggers"
  ON form_template_triggers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view trigger_conditions"
  ON trigger_conditions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view form_generation_queue"
  ON form_generation_queue FOR SELECT
  TO authenticated
  USING (true);

-- Allow anonymous access to template categories and templates
CREATE POLICY "Anonymous users can view template_categories"
  ON template_categories FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can view form_templates"
  ON form_templates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can view word_report_templates"
  ON word_report_templates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can view excel_report_templates"
  ON excel_report_templates FOR SELECT
  TO anon
  USING (true);