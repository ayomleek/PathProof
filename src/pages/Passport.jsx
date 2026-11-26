import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, ExternalLink, Loader2, Lock, Printer, QrCode, Sparkles, Stamp } from 'lucide-react';
import FlowSteps from '../components/FlowSteps';
import EmployerCard from '../components/EmployerCard';
import { useApp } from '../lib/store.jsx';
import { loadRules } from '../lib/rulesLoader';
import { COUNTRIES, STATUSES, WORK_TYPES, getRule } from '../data/rules';
import { getOccupation } from '../data/occupations';
import { computeReadiness } from '../lib/readiness';
import { sha256 } from '../lib/hash';
import { savePassport, getPassport } from '../lib/passports';

const toggles = [
  { id: 'origin', label: 'Country of origin' },
  { id: 'skills', label: 'Skills and confidence tiers' },
  { id: 'work', label: 'Work-rights status' },
  { id: 'payment', label: 'Payment routes' },
];

export default function Passport() {
  const { state, update } = useApp();
  const [rules, setRules] = useState(null);
  const [issued, setIssued] = useState(null); // { id, payload, hash }
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => { loadRules().then(setRules); }, []);
  useEffect(() => {
    if (state.passportId) getPassport(state.passportId).then((p) => p && setIssued({ id: p.id, payload: p.payload, hash: p.hash })).catch(() => {});
  }, [state.passportId]);

  const occupation = getOccupation(state.occupationId);
  const rule = rules ? getRule(rules, state.work) : null;
  const c = state.consent;

  const preview = useMemo(() => {
    if (!occupation || !state.result) return null;
    const readiness = computeReadiness(rule, state.checklist);
    const strong = state.result.skills.filter((s) => s.tier >= 3).length;
    const p = {
      v: 1,
      candidate: { name: state.profile.name, ...(c.origin && state.profile.origin ? { origin: state.profile.origin } : {}) },
      occupation: { id: occupation.id, title: occupation.title, isco: occupation.isco, esco_label: occupation.esco_label, disclaimer: occupation.disclaimer },
      ready: strong >= 3 && readiness.pct >= 75,
      method: 'AI-assisted rubric assessment; human review status shown separately',
    };
    if (c.skills) p.skills = state.result.skills.map((s) => ({ id: s.id, label: s.label, level: s.level, tier: s.tier }));
    if (c.work && rule) {
      p.work = {
        country_name: COUNTRIES.find((x) => x.code === state.work.country)?.name,
        status_label: STATUSES.find((x) => x.id === state.work.status)?.label,
        work_type_label: WORK_TYPES.find((x) => x.id === state.work.workType)?.label,
        authorization: rule.authorization,
        readiness_pct: readiness.pct,
        payment_routes: c.payment ? rule.payment_routes.map((r) => r.name) : [],
      };
    }
    return p;
  }, [occupation, state, rule, c]);

  if (!state.result || !occupation) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <Stamp className="mx-auto h-10 w-10 text-brand" />
        <h1 className="mt-4 text-2xl font-bold">Your passport starts with an assessment.</h1>
        <Link to="/assess" className="btn-primary mt-6">Start assessment</Link>
      </div>
    );
  }
  if (!rules) return <p className="flex items-center justify-center gap-3 py-32 text-white/70"><Loader2 className="h-5 w-5 animate-spin text-brand" />Loading…</p>;

  async function issue() {
    setBusy(true); setErr('');
    try {
      const id = crypto.randomUUID();
      const payload = JSON.parse(JSON.stringify({ ...preview, issued_at: new Date().toISOString() }));
      const hash = await sha256(payload);
      const reviewPack = { history: state.history, skills: state.result.skills, summary: state.result.summary };
      await savePassport({ id, payload, hash, reviewPack });
      update({ passportId: id });
      setIssued({ id, payload, hash });
    } catch (e) {
      setErr('Could not issue the passport. Check your Supabase setup and try again.');
    } finally { setBusy(false); }
  }

  const link = issued ? `${window.location.origin}/verify/${issued.id}` : '';
  const copy = async () => { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1800); };

  return (
    <>
      <FlowSteps current={3} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Your passport, your rules.</h1>
            <p className="mt-2 text-white/70">Choose what an employer can see. Only these fields are saved in your passport.</p>
          </div>

          <fieldset className="panel divide-y divide-white/10 p-2">
            <legend className="sr-only">Sharing choices</legend>
            {toggles.map((t) => (
              <label key={t.id} className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5">
                <span className="text-sm font-medium">{t.label}</span>
                <input type="checkbox" className="peer sr-only" checked={!!c[t.id]} onChange={(e) => update({ consent: { ...c, [t.id]: e.target.checked } })} />
                <span className="relative h-6 w-11 rounded-full bg-white/15 transition peer-checked:bg-brand after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" aria-hidden />
              </label>
            ))}
          </fieldset>
          <p className="flex gap-2 text-xs text-white/55"><Lock className="h-4 w-4 shrink-0 text-brand" />Your name and role are always included. Interview answers go only to human reviewers.</p>

          <button onClick={issue} disabled={busy} className="btn-primary w-full sm:w-auto">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}{issued ? 'Re-issue with these settings' : 'Issue my passport'}
          </button>
          {err && <p className="text-sm text-brand-400">{err}</p>}

          {issued && (
            <div className="panel space-y-5 p-6">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="rounded-2xl bg-white p-3"><QRCodeSVG value={link} size={132} fgColor="#101E2E" /></div>
                <div className="min-w-0 text-center sm:text-left">
                  <p className="flex items-center justify-center gap-2 font-display text-lg font-bold sm:justify-start"><QrCode className="h-5 w-5 text-brand" />Scan to verify</p>
                  <p className="mt-1 break-all text-xs text-white/55">{link}</p>
                  <p className="mt-2 break-all text-[11px] text-white/35">Seal: {issued.hash.slice(0, 24)}…</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={copy} className="btn-ghost !py-2">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? 'Copied' : 'Copy link'}</button>
                <Link to={`/verify/${issued.id}`} className="btn-ghost !py-2"><ExternalLink className="h-4 w-4" />Open employer view</Link>
                <button onClick={() => window.print()} className="btn-ghost !py-2"><Printer className="h-4 w-4" />Print</button>
              </div>
              <p className="text-xs text-white/50">Next: ask a reviewer to confirm your assessment on the <Link to="/review" className="underline">reviewer page</Link>.</p>
            </div>
          )}
        </div>

        <div>
          <p className="mb-3 text-sm text-white/60">{issued ? 'Issued passport' : 'Live preview'}</p>
          <EmployerCard payload={issued ? issued.payload : { ...preview, issued_at: '' }} integrity={issued ? 'valid' : null} />
        </div>
      </div>
    </>
  );
}
