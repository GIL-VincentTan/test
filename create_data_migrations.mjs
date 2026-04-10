import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('/tmp/exported_data.json', 'utf8'));

function escapeString(str) {
  if (str === null || str === undefined) return 'NULL';
  if (typeof str === 'boolean') return str ? 'true' : 'false';
  if (typeof str === 'number') return str;
  if (typeof str === 'object') return "'" + JSON.stringify(str).replace(/'/g, "''") + "'";
  return "'" + String(str).replace(/'/g, "''") + "'";
}

function generateInserts(tableName, records) {
  if (!records || records.length === 0) return '';
  
  const columns = Object.keys(records[0]);
  let sql = '';
  
  for (const record of records) {
    const values = columns.map(col => escapeString(record[col])).join(', ');
    sql += `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES (${values});\n`;
  }
  
  return sql;
}

// Migration 1: Core Configuration Data
let migration1 = `/*
  # Core Configuration Data Migration
  
  Migrates data for:
  - user_groups (4 records)
  - users (12 records)
  - admin_groups (4 records)
  - admin_group_members (19 records)
  - user_roles (9 records)
  - user_group_roles (24 records)
  - role_permissions (27 records)
  - lookup_tables (6 records)
  - lookup_values (48 records)
  - relationship_types (12 records)
  - identity_types (6 records)
  - entity_types (15 records)
*/

`;

migration1 += '-- Insert user_groups\n';
migration1 += generateInserts('user_groups', data.user_groups);
migration1 += '\n-- Insert users\n';
migration1 += generateInserts('users', data.users);
migration1 += '\n-- Insert admin_groups\n';
migration1 += generateInserts('admin_groups', data.admin_groups);
migration1 += '\n-- Insert admin_group_members\n';
migration1 += generateInserts('admin_group_members', data.admin_group_members);
migration1 += '\n-- Insert user_roles\n';
migration1 += generateInserts('user_roles', data.user_roles);
migration1 += '\n-- Insert user_group_roles\n';
migration1 += generateInserts('user_group_roles', data.user_group_roles);
migration1 += '\n-- Insert role_permissions\n';
migration1 += generateInserts('role_permissions', data.role_permissions);
migration1 += '\n-- Insert lookup_tables\n';
migration1 += generateInserts('lookup_tables', data.lookup_tables);
migration1 += '\n-- Insert lookup_values\n';
migration1 += generateInserts('lookup_values', data.lookup_values);
migration1 += '\n-- Insert relationship_types\n';
migration1 += generateInserts('relationship_types', data.relationship_types);
migration1 += '\n-- Insert identity_types\n';
migration1 += generateInserts('identity_types', data.identity_types);
migration1 += '\n-- Insert entity_types\n';
migration1 += generateInserts('entity_types', data.entity_types);

writeFileSync('supabase/migrations/20251119_insert_core_configuration_data.sql', migration1);
console.log('Created migration 1: core configuration data');

// Migration 2: Template Management Data
let migration2 = `/*
  # Template Management Data Migration
  
  Migrates data for:
  - template_categories (17 records)
  - form_templates (20 records)
  - word_report_templates (25 records)
  - excel_report_templates (25 records)
  - form_template_triggers (4 records)
  - form_generation_queue (3 records)
*/

`;

migration2 += '-- Insert template_categories\n';
migration2 += generateInserts('template_categories', data.template_categories);
migration2 += '\n-- Insert form_templates\n';
migration2 += generateInserts('form_templates', data.form_templates);
migration2 += '\n-- Insert word_report_templates\n';
migration2 += generateInserts('word_report_templates', data.word_report_templates);
migration2 += '\n-- Insert excel_report_templates\n';
migration2 += generateInserts('excel_report_templates', data.excel_report_templates);
migration2 += '\n-- Insert form_template_triggers\n';
migration2 += generateInserts('form_template_triggers', data.form_template_triggers);
migration2 += '\n-- Insert form_generation_queue\n';
migration2 += generateInserts('form_generation_queue', data.form_generation_queue);

writeFileSync('supabase/migrations/20251119_insert_template_management_data.sql', migration2);
console.log('Created migration 2: template management data');

// Migration 3: Address Card Data
let migration3 = `/*
  # Address Card Data Migration
  
  Migrates data for:
  - address_cards (26 records)
  - address_usage (18 records)
  - address_audit_log (5 records)
*/

`;

migration3 += '-- Insert address_cards\n';
migration3 += generateInserts('address_cards', data.address_cards);
migration3 += '\n-- Insert address_usage\n';
migration3 += generateInserts('address_usage', data.address_usage);
migration3 += '\n-- Insert address_audit_log\n';
migration3 += generateInserts('address_audit_log', data.address_audit_log);

writeFileSync('supabase/migrations/20251119_insert_address_card_data.sql', migration3);
console.log('Created migration 3: address card data');

console.log('\nAll data migration files created successfully!');
