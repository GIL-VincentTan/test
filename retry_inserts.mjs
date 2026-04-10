import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
const data = JSON.parse(readFileSync('/tmp/exported_data.json', 'utf8'));

const supabase = createClient(supabaseUrl, supabaseKey);

async function insertData(tableName, records) {
  if (!records || records.length === 0) {
    console.log(tableName + ': no data');
    return 0;
  }
  
  console.log(tableName + ': inserting ' + records.length + ' records...');
  
  const result = await supabase.from(tableName).insert(records);
  
  if (result.error) {
    console.log(tableName + ': ERROR - ' + result.error.message);
    return 0;
  }
  
  console.log(tableName + ': SUCCESS - ' + records.length + ' records');
  return records.length;
}

async function main() {
  console.log('Retrying failed inserts...\n');
  
  let total = 0;
  
  total += await insertData('template_categories', data.template_categories);
  total += await insertData('form_templates', data.form_templates);
  total += await insertData('word_report_templates', data.word_report_templates);
  total += await insertData('excel_report_templates', data.excel_report_templates);
  total += await insertData('form_template_triggers', data.form_template_triggers);
  total += await insertData('form_generation_queue', data.form_generation_queue);
  
  console.log('\n=== Retry Complete ===');
  console.log('Total: ' + total + ' records inserted');
}

main().catch(console.error);
