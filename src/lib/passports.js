import { supabase } from './supabase';

// Works in both modes: Supabase (live) or this browser's storage (demo).
const LOCAL = 'pathproof:passports:v1';
const readLocal = () => { try { return JSON.parse(localStorage.getItem(LOCAL) || '{}'); } catch { return {}; } };
const writeLocal = (o) => { try { localStorage.setItem(LOCAL, JSON.stringify(o)); } catch { /* ignore */ } };

export async function savePassport({ id, payload, hash, reviewPack }) {
  if (supabase) {
    const { error } = await supabase.rpc('create_passport', { pid: id, p_payload: payload, p_hash: hash, p_pack: reviewPack });
    if (error) throw error;
  } else {
    const all = readLocal();
    all[id] = { id, payload, hash, reviewPack, reviewer_status: 'pending', created_at: new Date().toISOString() };
    writeLocal(all);
  }
  // remember ids created in this browser for the reviewer demo
  const mine = JSON.parse(localStorage.getItem('pathproof:mine') || '[]');
  localStorage.setItem('pathproof:mine', JSON.stringify([id, ...mine.filter((x) => x !== id)].slice(0, 10)));
}

export async function getPassport(id) {
  if (supabase) {
    const { data, error } = await supabase.rpc('get_passport', { pid: id });
    if (error) throw error;
    return data?.[0] || null;
  }
  return readLocal()[id] || null;
}

export async function getReviewPack(id) {
  if (supabase) {
    const { data, error } = await supabase.rpc('get_review_pack', { pid: id });
    if (error) throw error;
    return data;
  }
  return readLocal()[id]?.reviewPack || null;
}

export async function confirmPassport(id) {
  if (supabase) {
    const { error } = await supabase.rpc('confirm_passport', { pid: id });
    if (error) throw error;
  } else {
    const all = readLocal();
    if (all[id]) { all[id].reviewer_status = 'confirmed'; writeLocal(all); }
  }
}

export const myPassportIds = () => { try { return JSON.parse(localStorage.getItem('pathproof:mine') || '[]'); } catch { return []; } };
