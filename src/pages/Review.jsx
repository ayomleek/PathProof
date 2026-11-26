import { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Loader2, Search, UserCheck } from 'lucide-react';
import { getPassport, getReviewPack, confirmPassport, myPassportIds } from '../lib/passports';
import TierBadge from '../components/TierBadge';

// 🔒 Production: protect this route with Supabase Auth (reviewer role). In the demo, reviewers open a passport by ID.
export default function Review() {
  const [id, setId] = useState('');
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const mine = myPassportIds();

  async function load(pid) {
    setBusy(true); setMsg(''); setData(null);
    try {
      const p = await getPassport(pid.trim());
      const pack = await getReviewPack(pid.trim());
      if (!p) setMsg('No passport found with that ID.'); else setData({ p, pack });
    } catch { setMsg('Could not load that passport.'); }
    setBusy(false);
  }
  useEffect(() => { if (mine[0]) { setId(mine[0]); load(mine[0]); } /* eslint-disable-next-line */ }, []);

  async function confirm() {
    await confirmPassport(data.p.id);
    setData({ ...data, p: { ...data.p, reviewer_status: 'confirmed' } });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="flex items-center gap-3 text-3xl font-extrabold"><ClipboardCheck className="h-8 w-8 text-brand" />Reviewer desk</h1>
      <p className="mt-2 text-white/70">AI proposes, people decide. Read the answers and the AI's evidence, then confirm or leave the passport pending.</p>

      <form onSubmit={(e) => { e.preventDefault(); load(id); }} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input className="field" value={id} onChange={(e) => setId(e.target.value)} placeholder="Paste a passport ID" aria-label="Passport ID" />
        <button className="btn-primary" disabled={!id.trim() || busy}><Search className="h-4 w-4" />Open</button>
      </form>
      {mine.length > 0 && <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/50">Recent in this browser:{mine.map((m) => <button key={m} onClick={() => { setId(m); load(m); }} className="rounded-full border border-white/20 px-2.5 py-1 hover:bg-white/10">{m.slice(0, 8)}…</button>)}</p>}

      {busy && <p className="mt-10 flex items-center gap-3 text-white/70"><Loader2 className="h-5 w-5 animate-spin text-brand" />Loading…</p>}
      {msg && <p className="mt-8 text-white/70">{msg}</p>}

      {data && (
        <div className="mt-8 space-y-6">
          <div className="panel flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="font-display text-xl font-bold">{data.p.payload.candidate.name}</p>
              <p className="text-sm text-white/60">{data.p.payload.occupation.title}</p>
            </div>
            {data.p.reviewer_status === 'confirmed'
              ? <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy"><CheckCircle2 className="h-4 w-4" />Confirmed</span>
              : <button onClick={confirm} className="btn-primary"><UserCheck className="h-4 w-4" />Confirm assessment</button>}
          </div>

          {data.pack?.summary && <p className="text-sm text-white/70">AI summary: {data.pack.summary}</p>}

          <section>
            <h2 className="text-xl font-bold">Skill scores</h2>
            <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
              {data.pack?.skills?.map((s) => (
                <li key={s.id} className="flex flex-wrap items-start justify-between gap-2 py-3">
                  <div><p className="font-medium">{s.label} <span className="text-white/50">· level {s.level}/5</span></p><p className="text-xs text-white/55">{s.evidence}</p></div>
                  <TierBadge tier={s.tier} compact />
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold">Interview answers</h2>
            <div className="mt-3 space-y-4">
              {data.pack?.history?.map((h, i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold">{i + 1}. {h.q}</p>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-white/70">{h.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
