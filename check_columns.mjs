import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
const data = JSON.parse(readFileSync('/tmp/exported_data.json', 'utf8'));

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTable(tableName) {
  const { data: result, error } = await supabase.from(tableName).select('*').limit(1);
  
  if (error) {
    console.log(`${tableName}: ERROR - ${error.message}`);
    return;
  }
  
  const dbColumns = result && result.length > 0 ? Object.keys(result[0]) : [];
  const dataColumns = data[tableName] && data[tableName].length > 0 ? Object.keys(data[tableName][0]) : [];
  
  console.log(`\n${tableName}:`);
  console.log(`  DB columns: ${dbColumns.join(', ')}`);
  console.log(`  Data columns: ${dataColumns.join(', ')}`);
  
  const missing = dataColumns.filter(c => !dbColumns.includes(c));
  const extra = dbColumns.filter(c => !dataColumns.includes(c));
  
  if (missing.length > 0) console.log(`  Missing in DB: ${missing.join(', ')}`);
  if (extra.length > 0) console.log(`  Extra in DB: ${extra.join(', ')}`);
}

async function main() {
  const tables = ['excel_report_templates', 'form_template_triggers', 'form_generation_queue', 'template_categories'];
  
  for (const table of tables) {
    await checkTable(table);
  }
}

main().catch(console.error);
