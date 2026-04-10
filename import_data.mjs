import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const envContent = readFileSync('.env', 'utf8');
const envVars = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^(\w+)=(.+)$/);
  if (match) {
    envVars[match[1]] = match[2];
  }
});

const supabaseUrl = envVars.VITE_SUPABASE_URL;
const supabaseKey = envVars.VITE_SUPABASE_ANON_KEY;
const data = JSON.parse(readFileSync('/tmp/exported_data.json', 'utf8'));

console.log('Connecting to database:', supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseKey);

async function insertData(tableName, records) {
  if (!records || records.length === 0) {
    console.log(`  ${tableName}: no data to insert`);
    return { success: 0, failed: 0 };
  }

  console.log(`  ${tableName}: inserting ${records.length} records...`);

  const { error } = await supabase.from(tableName).insert(records);

  if (error) {
    console.log(`  ${tableName}: ERROR - ${error.message}`);
    return { success: 0, failed: records.length };
  }

  console.log(`  ${tableName}: ✓ ${records.length} records inserted`);
  return { success: records.length, failed: 0 };
}

async function main() {
  console.log('Inserting data into current database...\n');

  const tables = [
    'user_groups', 'users', 'admin_groups', 'admin_group_members',
    'user_roles', 'user_group_roles', 'role_permissions',
    'lookup_tables', 'lookup_values', 'relationship_types',
    'identity_types', 'entity_types', 'template_categories',
    'form_templates', 'word_report_templates', 'excel_report_templates',
    'form_template_triggers', 'form_generation_queue',
    'address_cards', 'address_usage', 'address_audit_log'
  ];

  let totalSuccess = 0;
  let totalFailed = 0;

  for (const table of tables) {
    const result = await insertData(table, data[table]);
    totalSuccess += result.success;
    totalFailed += result.failed;
  }

  console.log(`\n=== Data Migration Complete ===`);
  console.log(`Total: ${totalSuccess} records inserted successfully`);
  if (totalFailed > 0) {
    console.log(`Failed: ${totalFailed} records`);
  }
}

main().catch(console.error);
