import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Stethoscope, Loader2, Send, RefreshCw, GraduationCap, Info, AlertTriangle, Link2 } from 'lucide-react';
import FlowSteps from '../components/FlowSteps';
import TierBadge from '../components/TierBadge';
import { useApp } from '../lib/store.jsx';
import { OCCUPATIONS, TOTAL_QUESTIONS, getOccupation } from '../data/occupations';
import { assignTier } from '../data/tiers';
import { nextQuestion, scoreAssessment } from '../lib/claude';

const icons = { Code2, Stethoscope };

export default function Assess() {
  const { state, update } = useApp();
  const [phase, setPhase] = useState(state.result ? 'done' : 'setup');
  const [current, setCurrent] = useState(null);
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ ...state.profile, occupationId: state.occupationId });

  const occupation = getOccupation(state.occupationId || form.occupationId);
  const history = state.history;

  async function fetchQuestion(hist) {
    setBusy(true); setError('');
    try {
      setCurrent(await nextQuestion({ occupation, history: hist }));
    } catch {
      // Never block the candidate: fall back to the built-in question bank.
      setCurrent(occupation.mock[hist.length]);
      setError('Live AI was unavailable, so a standard question is shown.');
    } finally { setBusy(false); }
  }

  async function start(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.occupationId) return;
    update({ profile: { name: form.name.trim(), origin: form.origin.trim(), evidence: form.evidence.trim() }, occupationId: form.occupationId, history: [], result: null, passportId: null });
    setPhase('interview');
    const occ = getOccupation(form.occupationId);
    setBusy(true);
    try { setCurrent(await nextQuestion({ occupation: occ, history: [] })); }
    catch { setCurrent(occ.mock[0]); }
    finally { setBusy(false); }
  }

  async function submit(e) {
    e.preventDefault();
    if (answer.trim().length < 5 || busy) return;
    const next = [...history, { ...current, a: answer.trim() }];
    update({ history: next });
    setAnswer('');
    if (next.length >= TOTAL_QUESTIONS) return score(next);
    fetchQuestion(next);
  }

  async function score(hist = history) {
    setPhase('scoring'); setError('');
    try {
      const raw = await scoreAssessment({ occupation, history: hist });
      const hasEvidence = state.profile.evidence.trim().length > 0;
      const skills = occupation.skills.map((s) => {
        const r = raw.skills.find((x) => x.id === s.id) || { level: 0, demonstrated: false, evidence: '' };
        const level = Math.max(0, Math.min(5, Math.round(Number(r.level) || 0)));
        return { id: s.id, label: s.label, level, demonstrated: !!r.demonstrated, evidence: r.evidence, tier: assignTier({ demonstrated: r.demonstrated, hasEvidence, level }) };
      });
      update({ result: { summary: raw.summary, skills } });
      setPhase('done');
    } catch (err) {
      setError('Scoring failed. Check your connection and try again.');
      setPhase('error');
    }
  }

  /* ---------- SETUP ---------- */
  if (phase === 'setup') {
    return (
      <>
        <FlowSteps current={1} />
        <form onSubmit={start} className="mx-auto max-w-2xl space-y-6 px-4 pb-20">
          <div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Let's prove what you can do.</h1>
            <p className="mt-2 text-white/70">Tell us who you are and the role you want. No documents are required.</p>
          </div>
          <div className="panel space-y-4 p-5 sm:p-7">
            <label className="block text-sm font-semibold">Full name
              <input className="field mt-1.5 font-normal" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ayom Leek" />
            </label>
            <label className="block text-sm font-semibold">Country of origin <span className="font-normal text-white/50">(optional)</span>
              <input className="field mt-1.5 font-normal" value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} placeholder="e.g. South Sudan" />
            </label>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Target role</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {OCCUPATIONS.map((o) => {
                  const Icon = icons[o.icon];
                  const on = form.occupationId === o.id;
                  return (
                    <label key={o.id} className={`cursor-pointer rounded-2xl border p-4 transition ${on ? 'border-brand bg-brand/15' : 'border-white/15 hover:bg-white/5'}`}>
                      <input type="radio" name="occ" className="sr-only" checked={on} onChange={() => setForm({ ...form, occupationId: o.id })} />
                      <Icon className="h-6 w-6 text-brand" />
                      <p className="mt-2 font-bold">{o.title}</p>
                      <p className="text-xs text-white/60">{o.blurb}</p>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <label className="block text-sm font-semibold"><span className="flex items-center gap-1.5"><Link2 className="h-4 w-4" />Evidence links <span className="font-normal text-white/50">(optional)</span></span>
              <textarea className="field mt-1.5 min-h-[80px] font-normal" value={form.evidence} onChange={(e) => setForm({ ...form, evidence: e.target.value })} placeholder="GitHub, portfolio, certificates, referee contact. Adding any lifts skills to Tier 2." />
            </label>
          </div>
          <p className="flex gap-2 text-xs text-white/55"><Info className="h-4 w-4 shrink-0 text-brand" />Your answers are used only to score your skills. You decide what an employer sees later.</p>
          <button className="btn-primary w-full sm:w-auto" disabled={!form.name.trim() || !form.occupationId}>Start assessment <ArrowRight className="h-4 w-4" /></button>
        </form>
      </>
    );
  }

  /* ---------- INTERVIEW ---------- */
  if (phase === 'interview') {
    const n = history.length + 1;
    const skill = occupation.skills.find((s) => s.id === current?.skill_focus);
    return (
      <>
        <FlowSteps current={1} />
        <div className="mx-auto max-w-2xl px-4 pb-20">
          <div className="mb-4 flex items-center justify-between text-sm text-white/65">
            <span>Question {Math.min(n, TOTAL_QUESTIONS)} of {TOTAL_QUESTIONS}</span>
            <span>{occupation.title}</span>
          </div>
          <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-brand transition-all" style={{ width: `${(history.length / TOTAL_QUESTIONS) * 100}%` }} /></div>

          <div className="panel p-5 sm:p-7">
            {busy || !current ? (
              <p className="flex items-center gap-3 py-10 text-white/70"><Loader2 className="h-5 w-5 animate-spin text-brand" />Preparing your next question…</p>
            ) : (
              <form onSubmit={submit}>
                {skill && <p className="mb-3 inline-block rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">Checking: {skill.label}{n === TOTAL_QUESTIONS ? ' (practical task)' : ''}</p>}
                <h2 className="text-xl font-bold leading-snug sm:text-2xl">{current.q}</h2>
                {error && <p className="mt-3 flex items-center gap-2 text-xs text-white/60"><AlertTriangle className="h-4 w-4 text-brand" />{error}</p>}
                <textarea className="field mt-5 min-h-[170px]" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer in your own words. Grammar and spelling are not scored." autoFocus />
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-white/45">{answer.length} characters</span>
                  <button className="btn-primary" disabled={answer.trim().length < 5}>{n === TOTAL_QUESTIONS ? 'Finish and score' : 'Submit answer'} <Send className="h-4 w-4" /></button>
                </div>
              </form>
            )}
          </div>
        </div>
      </>
    );
  }

  /* ---------- SCORING / ERROR ---------- */
  if (phase === 'scoring' || phase === 'error') {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        {phase === 'scoring' ? (
          <>
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-brand" />
            <h2 className="mt-5 text-2xl font-bold">Scoring your answers</h2>
            <p className="mt-2 text-white/65">Comparing them with the skills rubric for {occupation.title}.</p>
          </>
        ) : (
          <>
            <AlertTriangle className="mx-auto h-10 w-10 text-brand" />
            <h2 className="mt-5 text-2xl font-bold">{error}</h2>
            <button onClick={() => score()} className="btn-primary mt-6"><RefreshCw className="h-4 w-4" />Try scoring again</button>
          </>
        )}
      </div>
    );
  }

  /* ---------- RESULTS ---------- */
  const result = state.result;
  const gaps = result.skills.filter((s) => s.level < 3 || s.tier < 3);
  return (
    <>
      <FlowSteps current={1} />
      <div className="mx-auto max-w-3xl space-y-8 px-4 pb-20">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Your skills, with honest confidence levels.</h1>
          <p className="mt-3 text-white/70">{result.summary}</p>
          <p className="mt-2 text-xs text-white/45">{occupation.disclaimer}</p>
        </div>

        <section className="panel divide-y divide-white/10 p-2 sm:p-4" aria-label="Skill results">
          {result.skills.map((s) => (
            <div key={s.id} className="px-3 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{s.label}</p>
                <TierBadge tier={s.tier} />
              </div>
              <div className="mt-2 flex gap-1" aria-label={`Level ${s.level} of 5`}>
                {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2 flex-1 rounded-full ${n <= s.level ? 'bg-brand' : 'bg-white/10'}`} />)}
              </div>
              {s.evidence && <p className="mt-2 text-xs text-white/55">{s.evidence}</p>}
            </div>
          ))}
        </section>

        {gaps.length > 0 && (
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-bold"><GraduationCap className="h-6 w-6 text-brand" />Your bridging plan</h2>
            <p className="mt-1 text-sm text-white/65">Close these gaps to move up a tier. Costs are indicative, so confirm with each provider.</p>
            <ul className="mt-4 space-y-3">
              {gaps.flatMap((g) => (occupation.bridging[g.id] || []).map((b) => (
                <li key={g.id + b.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs text-white/50">To strengthen: {g.label}</p>
                  <p className="font-semibold">{b.title}</p>
                  <p className="text-sm text-white/65">{b.provider} · {b.cost}</p>
                </li>
              )))}
            </ul>
          </section>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/workready" className="btn-primary">Next: check my work rights <ArrowRight className="h-4 w-4" /></Link>
          <button onClick={() => { update({ result: null, history: [] }); setForm({ ...state.profile, occupationId: state.occupationId }); setPhase('setup'); }} className="btn-ghost"><RefreshCw className="h-4 w-4" />Retake assessment</button>
        </div>
      </div>
    </>
  );
}
