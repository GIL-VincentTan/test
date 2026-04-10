import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function countRecords(tableName) {
  const result = await supabase.from(tableName).select('*', { count: 'exact', head: true });
  return result.count || 0;
}

async function main() {
  console.log('Verifying migration...\n');
  
  const tables = [
    'users', 'admin_groups', 'admin_group_members', 'user_groups', 'user_roles',
    'user_group_roles', 'role_permissions', 'lookup_tables', 'lookup_values',
    'relationship_types', 'identity_types', 'entity_types', 'template_categories',
    'form_templates', 'word_report_templates', 'excel_report_templates',
    'form_template_triggers', 'form_generation_queue', 'address_cards',
    'address_usage', 'address_audit_log'
  ];
  
  const expected = {
    users: 12, admin_groups: 4, admin_group_members: 19, user_groups: 4,
    user_roles: 9, user_group_roles: 24, role_permissions: 27,
    lookup_tables: 6, lookup_values: 48, relationship_types: 12,
    identity_types: 6, entity_types: 15, template_categories: 17,
    form_templates: 20, word_report_templates: 25, excel_report_templates: 25,
    form_template_triggers: 4, form_generation_queue: 3, address_cards: 26,
    address_usage: 18, address_audit_log: 5
  };
  
  let totalRecords = 0;
  let allMatch = true;
  
  for (const table of tables) {
    const count = await countRecords(table);
    const exp = expected[table] || 0;
    const match = count === exp ? '✓' : 'X';
    
    console.log(match + ' ' + table + ': ' + count + ' records (expected: ' + exp + ')');
    totalRecords += count;
    
    if (count !== exp) allMatch = false;
  }
  
  console.log('\n=== Migration Verification ===');
  console.log('Total records in database: ' + totalRecords);
  console.log('Expected total: 325');
  console.log('Status: ' + (allMatch ? 'SUCCESS - All data migrated correctly!' : 'PARTIAL - Some discrepancies found'));
}

main().catch(console.error);
