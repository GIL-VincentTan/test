import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zhanvrutwqzpeilctybl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpoYW52cnV0d3F6cGVpbGN0eWJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwOTY3MDYsImV4cCI6MjA3NTY3MjcwNn0.8YKC92hC7Rg3j4nZ452ulQotZIMME7WadMqvG-bQ7dU';

const supabase = createClient(supabaseUrl, supabaseKey);

async function fetchAllTables() {
  const tables = ['users', 'admin_groups', 'admin_group_members', 'user_groups', 'user_roles', 'user_group_roles', 'role_permissions', 'lookup_tables', 'lookup_values', 'relationship_types', 'identity_types', 'entity_types', 'template_categories', 'form_templates', 'word_report_templates', 'excel_report_templates', 'template_files', 'template_placeholders', 'template_versions', 'template_usage_logs', 'form_template_triggers', 'trigger_conditions', 'form_generation_queue', 'address_cards', 'address_usage', 'address_audit_log'];

  for (const table of tables) {
    const result = await supabase.from(table).select('*', { count: 'exact', head: true });
    console.log(table + ': ' + (result.count || 0) + ' records');
  }
}

fetchAllTables();
