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

function transformExcelReports(records) {
  return records.map(record => {
    const { data_sources, field_mappings, ...rest } = record;
    if (Array.isArray(data_sources)) {
      rest.data_source = data_sources.join(', ');
    }
    return rest;
  });
}

function transformFormTriggers(records) {
  return records.map(record => {
    const { event_code, priority, trigger_name, trigger_type, ...rest } = record;
    if (event_code) {
      rest.trigger_event = event_code;
    }
    return rest;
  });
}

function transformFormQueue(records) {
  return records.map(record => {
    const { entity_name, entity_type, triggered_by, triggered_at, reviewed_by, reviewed_at, expires_at, notes, ...rest } = record;
    return rest;
  });
}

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

  let totalSuccess = 0;
  let totalFailed = 0;

  const simpleTables = [
    'user_groups', 'users', 'admin_groups', 'admin_group_members',
    'user_roles', 'user_group_roles', 'role_permissions',
    'lookup_tables', 'lookup_values', 'relationship_types',
    'identity_types', 'entity_types', 'template_categories',
    'form_templates', 'word_report_templates',
    'address_cards', 'address_usage', 'address_audit_log'
  ];

  for (const table of simpleTables) {
    const result = await insertData(table, data[table]);
    totalSuccess += result.success;
    totalFailed += result.failed;
  }

  const excelReports = transformExcelReports(data['excel_report_templates'] || []);
  const result1 = await insertData('excel_report_templates', excelReports);
  totalSuccess += result1.success;
  totalFailed += result1.failed;

  const formTriggers = transformFormTriggers(data['form_template_triggers'] || []);
  const result2 = await insertData('form_template_triggers', formTriggers);
  totalSuccess += result2.success;
  totalFailed += result2.failed;

  const formQueue = transformFormQueue(data['form_generation_queue'] || []);
  const result3 = await insertData('form_generation_queue', formQueue);
  totalSuccess += result3.success;
  totalFailed += result3.failed;

  console.log(`\n=== Data Migration Complete ===`);
  console.log(`Total: ${totalSuccess} records inserted successfully`);
  if (totalFailed > 0) {
    console.log(`Failed: ${totalFailed} records`);
  }
}

main().catch(console.error);
