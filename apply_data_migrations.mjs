import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function runMigration(filename) {
  console.log(`\nApplying ${filename}...`);
  const sql = readFileSync(`supabase/migrations/${filename}`, 'utf8');
  
  const statements = sql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.startsWith('--'));
  
  console.log(`  ${statements.length} statements to execute`);
  
  let success = 0;
  let failed = 0;
  
  for (const statement of statements) {
    const { error } = await supabase.rpc('exec_sql', { sql: statement + ';' });
    if (error) {
      failed++;
      if (failed <= 3) {
        console.log(`  Error: ${error.message}`);
      }
    } else {
      success++;
    }
  }
  
  console.log(`  Completed: ${success} successful, ${failed} failed`);
  return { success, failed };
}

async function main() {
  console.log('Starting data migration...\n');
  
  const migrations = [
    '20251119_insert_core_configuration_data.sql',
    '20251119_insert_template_management_data.sql',
    '20251119_insert_address_card_data.sql'
  ];
  
  let totalSuccess = 0;
  let totalFailed = 0;
  
  for (const migration of migrations) {
    const result = await runMigration(migration);
    totalSuccess += result.success;
    totalFailed += result.failed;
  }
  
  console.log(`\n=== Migration Complete ===`);
  console.log(`Total: ${totalSuccess} successful, ${totalFailed} failed`);
}

main();
