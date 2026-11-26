import { BadgeCheck, Banknote, Clock, Globe, Scale, ShieldAlert, ShieldCheck, UserRoundCheck } from 'lucide-react';
import TierBadge from './TierBadge';
import ImagePlaceholder from './ImagePlaceholder';

const authLabel = { allowed: 'Work permitted', conditional: 'Work permitted with documents', restricted: 'Work restricted: confirm eligibility' };

export default function EmployerCard({ payload, status = 'pending', integrity = null }) {
  const { candidate, occupation, skills, work, ready } = payload;
  return (
    <article className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-navy-700 to-navy-800 shadow-glow">
      <div className="h-2 bg-brand" />
      <div className="p-5 sm:p-7">
        <div className="flex items-start gap-4">
          <ImagePlaceholder src="/images/card.png" label="Candidate portrait" round className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-2xl font-extrabold">{candidate.name || 'Candidate'}</h3>
            <p className="text-sm text-white/70">{occupation.title}</p>
            {candidate.origin && <p className="mt-0.5 text-xs text-white/50">From {candidate.origin}</p>}
            <p className="mt-0.5 text-xs text-white/40">ISCO-08 {occupation.isco}</p>
          </div>
        </div>

        <div className={`mt-5 flex items-center gap-3 rounded-2xl p-4 ${ready ? 'bg-brand' : 'border border-white/20 bg-white/5'}`}>
          {ready ? <BadgeCheck className="h-7 w-7 shrink-0" /> : <Clock className="h-7 w-7 shrink-0 text-white/70" />}
          <div>
            <p className="font-display text-lg font-bold leading-tight">{ready ? 'Ready to hire' : 'Almost ready'}</p>
            <p className="text-xs text-white/85">
              {ready ? 'Verified skills, work rights and payment route are in place.' : 'Some skills or work-rights steps are still in progress.'}
            </p>
          </div>
        </div>

        {skills && (
          <section className="mt-6" aria-label="Skills">
            <h4 className="mb-3 text-sm font-semibold text-white/70">Skills and confidence</h4>
            <ul className="divide-y divide-white/10">
              {skills.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <span className="text-sm">{s.label}</span>
                  <span className="flex items-center gap-3">
                    <span className="flex gap-0.5" aria-label={`Level ${s.level} of 5`}>
                      {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-1.5 w-4 rounded-full ${n <= s.level ? 'bg-brand' : 'bg-white/15'}`} />)}
                    </span>
                    <TierBadge tier={s.tier} compact />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {work && (
          <section className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Work readiness">
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold"><Scale className="h-4 w-4 text-brand" />Work rights</p>
              <p className="mt-1.5 text-sm text-white/80">{work.country_name}: {authLabel[work.authorization]}</p>
              <p className="mt-1 text-xs text-white/50">{work.status_label} · {work.work_type_label}</p>
              <p className="mt-2 text-xs text-white/70">Checklist cleared: <b>{work.readiness_pct}%</b></p>
            </div>
            <div className="rounded-2xl bg-white/5 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold"><Banknote className="h-4 w-4 text-brand" />Payment routes</p>
              <ul className="mt-1.5 space-y-1 text-sm text-white/80">
                {(work.payment_routes || []).map((p) => <li key={p} className="flex items-center gap-2"><Globe className="h-3.5 w-3.5 text-white/40" />{p}</li>)}
              </ul>
            </div>
          </section>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${status === 'confirmed' ? 'bg-white text-navy font-semibold' : 'border border-white/25 text-white/75'}`}>
            <UserRoundCheck className="h-3.5 w-3.5" />{status === 'confirmed' ? 'Confirmed by human reviewer' : 'AI-assessed · pending human review'}
          </span>
          {integrity === 'valid' && <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><ShieldCheck className="h-3.5 w-3.5 text-brand" />Authentic: not altered since issue</span>}
          {integrity === 'tampered' && <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 font-semibold"><ShieldAlert className="h-3.5 w-3.5" />Warning: data does not match its seal</span>}
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-white/40">{occupation.disclaimer} Work-rights information is guidance, not legal advice.</p>
      </div>
    </article>
  );
}
