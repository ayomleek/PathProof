import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Banknote, Building2, CheckCircle2, CircleDashed, CircleDot, Download, Globe, Loader2, Phone, ScrollText, ShieldAlert, Scale, AlertTriangle } from 'lucide-react';
import FlowSteps from '../components/FlowSteps';
import { useApp } from '../lib/store.jsx';
import { loadRules } from '../lib/rulesLoader';
import { COUNTRIES, STATUSES, WORK_TYPES, getRule } from '../data/rules';
import { computeReadiness } from '../lib/readiness';

const authMeta = {
  allowed: { text: 'Work is permitted', cls: 'bg-brand' },
  conditional: { text: 'Work is permitted with the right documents', cls: 'bg-brand/80' },
  restricted: { text: 'Work is restricted: confirm eligibility first', cls: 'border border-brand bg-brand/10' },
};
const states = [
  { id: 'missing', label: 'Missing', icon: CircleDashed },
  { id: 'progress', label: 'In progress', icon: CircleDot },
  { id: 'done', label: 'Done', icon: CheckCircle2 },
];

function Pills({ options, value, onChange, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.code || o.id} role="radio" aria-checked={value === (o.code || o.id)} onClick={() => onChange(o.code || o.id)}
          className={`rounded-full border px-4 py-2 text-sm transition ${value === (o.code || o.id) ? 'border-brand bg-brand font-semibold' : 'border-white/20 text-white/75 hover:bg-white/10'}`}>
          {o.flag ? `${o.flag} ` : ''}{o.name || o.label}
        </button>
      ))}
    </div>
  );
}

export default function WorkReady() {
  const { state, update } = useApp();
  const [rules, setRules] = useState(null);
  const { country, status, workType } = state.work;
  useEffect(() => { loadRules().then(setRules); }, []);

  const setWork = (patch) => update({ work: { ...state.work, ...patch } });
  const setItem = (label, v) => update({ checklist: { ...state.checklist, [label]: v } });

  if (!rules) return <p className="flex items-center justify-center gap-3 py-32 text-white/70"><Loader2 className="h-5 w-5 animate-spin text-brand" />Loading country rules…</p>;

  const rule = getRule(rules, { country, status, workType });
  const r = computeReadiness(rule, state.checklist);

  function downloadKit() {
    const c = COUNTRIES.find((x) => x.code === country)?.name;
    const text = [
      `PathProof employer onboarding checklist: ${c}`,
      `Candidate status: ${STATUSES.find((s) => s.id === status)?.label}`,
      '', 'DOCUMENTS TO SEE:', ...rule.requirements.map((q) => `[ ] ${q.label}`),
      '', 'EMPLOYER STEPS:', ...rule.employer_steps.map((s) => `[ ] ${s}`),
      '', 'PAYMENT OPTIONS:', ...rule.payment_routes.map((p) => `- ${p.name}`),
      '', `Source: ${rule.source_name} (last checked ${rule.last_verified}).`, 'This is guidance, not legal advice.',
    ].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    a.download = `employer-checklist-${country}.txt`;
    a.click();
  }

  return (
    <>
      <FlowSteps current={2} />
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Can you legally work and get paid?</h1>
        <p className="mt-2 max-w-2xl text-white/70">Choose where you will work. We show what is cleared, what is blocking, and what to do next.</p>

        <div className="mt-8 space-y-4">
          <div><p className="mb-2 text-sm font-semibold">Country</p><Pills label="Country" options={COUNTRIES} value={country} onChange={(v) => setWork({ country: v })} /></div>
          <div><p className="mb-2 text-sm font-semibold">Your status</p><Pills label="Status" options={STATUSES} value={status} onChange={(v) => setWork({ status: v })} /></div>
          <div><p className="mb-2 text-sm font-semibold">Type of work</p><Pills label="Work type" options={WORK_TYPES} value={workType} onChange={(v) => setWork({ workType: v })} /></div>
        </div>

        {!rule ? (
          <p className="mt-10 rounded-2xl border border-white/15 p-6 text-white/70">No rules are available for this combination yet. Add a rule object in <code>src/data/rules.js</code> or the Supabase <code>work_rules</code> table.</p>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-8">
              <div className={`rounded-3xl p-6 ${authMeta[rule.authorization].cls}`}>
                <p className="flex items-center gap-2 font-display text-xl font-bold"><Scale className="h-5 w-5" />{authMeta[rule.authorization].text}</p>
                <p className="mt-2 text-sm text-white/90">{rule.summary}</p>
              </div>

              <section>
                <h2 className="flex items-center gap-2 text-2xl font-bold"><ScrollText className="h-6 w-6 text-brand" />Your checklist</h2>
                <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                  {rule.requirements.map((q) => {
                    const v = state.checklist[q.label] || 'missing';
                    return (
                      <li key={q.label} className="py-4">
                        <p className="font-semibold">{q.label}</p>
                        <p className="text-sm text-white/60">{q.detail}</p>
                        <div className="mt-3 inline-flex overflow-hidden rounded-full border border-white/20" role="radiogroup" aria-label={q.label}>
                          {states.map((s) => (
                            <button key={s.id} role="radio" aria-checked={v === s.id} onClick={() => setItem(q.label, s.id)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition sm:text-sm ${v === s.id ? 'bg-brand font-semibold' : 'text-white/65 hover:bg-white/10'}`}>
                              <s.icon className="h-3.5 w-3.5" />{s.label}
                            </button>
                          ))}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section>
                <h2 className="flex items-center gap-2 text-2xl font-bold"><Banknote className="h-6 w-6 text-brand" />How you can be paid</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {rule.payment_routes.map((p) => (
                    <li key={p.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <p className="flex items-center gap-2 font-semibold"><Globe className="h-4 w-4 text-brand" />{p.name}</p>
                      <p className="mt-1 text-sm text-white/60">{p.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="flex items-center gap-2 text-2xl font-bold"><Building2 className="h-6 w-6 text-brand" />Employer compliance kit</h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-white/80">{rule.employer_steps.map((s) => <li key={s}>{s}</li>)}</ol>
                <button onClick={downloadKit} className="btn-ghost mt-5"><Download className="h-4 w-4" />Download employer checklist</button>
              </section>

              <section className="text-sm text-white/60">
                <p className="flex items-center gap-2 font-semibold text-white"><Phone className="h-4 w-4 text-brand" />Who to contact</p>
                <ul className="mt-2 list-disc pl-5">{rule.contacts.map((c) => <li key={c}>{c}</li>)}</ul>
                <p className="mt-5">Source: {rule.source_name}. Last checked {rule.last_verified}.</p>
                {!rule.verified && <p className="mt-2 flex items-start gap-2 text-white/75"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand" />Seed data: this rule is awaiting verification against the official source.</p>}
                <p className="mt-2 flex items-start gap-2"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand" />This is guidance, not legal advice. Confirm with the issuing authority or a legal-aid partner.</p>
              </section>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="panel p-6">
                <p className="text-sm text-white/65">Work-readiness</p>
                <p className="font-display text-6xl font-extrabold">{r.pct}%</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-brand transition-all" style={{ width: `${r.pct}%` }} /></div>
                <p className="mt-3 text-sm text-white/70">{r.done} of {r.total} items done.</p>
                {r.blockers[0] && <p className="mt-4 rounded-xl bg-white/5 p-3 text-sm"><b>Next action:</b> {r.blockers[0].label}</p>}
                <Link to="/passport" className="btn-primary mt-6 w-full">Create my passport <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
