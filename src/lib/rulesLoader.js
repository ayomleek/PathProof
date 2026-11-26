import { supabase } from './supabase';
import { LOCAL_RULES } from '../data/rules';

// Rules-as-data: try the Supabase table `work_rules` first, fall back to src/data/rules.js
export async function loadRules() {
  if (!supabase) return LOCAL_RULES;
  try {
    const { data, error } = await supabase.from('work_rules').select('data');
    if (error || !data?.length) return LOCAL_RULES;
    return data.map((r) => r.data);
  } catch {
    return LOCAL_RULES;
  }
}
