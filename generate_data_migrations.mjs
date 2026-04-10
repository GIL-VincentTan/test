import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('/tmp/exported_data.json', 'utf8'));

function escapeString(str) {
  if (str === null || str === undefined) return 'NULL';
  if (typeof str === 'boolean') return str ? 'true' : 'false';
  if (typeof str === 'number') return str;
  if (typeof str === 'object') {
    const jsonStr = JSON.stringify(str);
    return "'" + jsonStr.replace(/'/g, "''").replace(/\\/g, '\\\\') + "'";
  }
  return "'" + String(str).replace(/'/g, "''").replace(/\\/g, '\\\\') + "'";
}

function generateInserts(tableName, records) {
  if (!records || records.length === 0) return '';
  const columns = Object.keys(records[0]);
  let sql = '';
  for (const record of records) {
    const values = columns.map(col => escapeString(record[col])).join(', ');
    const colList = columns.join(', ');
    sql += 'INSERT INTO ' + tableName + ' (' + colList + ') VALUES (' + values + ');\n';
  }
  return sql;
}

console.log('Generating data migrations...');

const m1 = '-- Core Configuration Data\n\n' +
  '-- user_groups\n' + generateInserts('user_groups', data.user_groups) +
  '\n-- users\n' + generateInserts('users', data.users) +
  '\n-- admin_groups\n' + generateInserts('admin_groups', data.admin_groups) +
  '\n-- admin_group_members\n' + generateInserts('admin_group_members', data.admin_group_members) +
  '\n-- user_roles\n' + generateInserts('user_roles', data.user_roles) +
  '\n-- user_group_roles\n' + generateInserts('user_group_roles', data.user_group_roles) +
  '\n-- role_permissions\n' + generateInserts('role_permissions', data.role_permissions) +
  '\n-- lookup_tables\n' + generateInserts('lookup_tables', data.lookup_tables) +
  '\n-- lookup_values\n' + generateInserts('lookup_values', data.lookup_values) +
  '\n-- relationship_types\n' + generateInserts('relationship_types', data.relationship_types) +
  '\n-- identity_types\n' + generateInserts('identity_types', data.identity_types) +
  '\n-- entity_types\n' + generateInserts('entity_types', data.entity_types);

writeFileSync('supabase/migrations/20251119_insert_core_configuration_data.sql', m1);
console.log('Created: core configuration data');

const m2 = '-- Template Management Data\n\n' +
  '-- template_categories\n' + generateInserts('template_categories', data.template_categories) +
  '\n-- form_templates\n' + generateInserts('form_templates', data.form_templates) +
  '\n-- word_report_templates\n' + generateInserts('word_report_templates', data.word_report_templates) +
  '\n-- excel_report_templates\n' + generateInserts('excel_report_templates', data.excel_report_templates) +
  '\n-- form_template_triggers\n' + generateInserts('form_template_triggers', data.form_template_triggers) +
  '\n-- form_generation_queue\n' + generateInserts('form_generation_queue', data.form_generation_queue);

writeFileSync('supabase/migrations/20251119_insert_template_management_data.sql', m2);
console.log('Created: template management data');

const m3 = '-- Address Card Data\n\n' +
  '-- address_cards\n' + generateInserts('address_cards', data.address_cards) +
  '\n-- address_usage\n' + generateInserts('address_usage', data.address_usage) +
  '\n-- address_audit_log\n' + generateInserts('address_audit_log', data.address_audit_log);

writeFileSync('supabase/migrations/20251119_insert_address_card_data.sql', m3);
console.log('Created: address card data');

console.log('\nAll migrations created!');
