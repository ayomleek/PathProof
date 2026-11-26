import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Banknote, Eye, Lock, Scale, ShieldCheck, Smartphone, UserCheck, Sparkles, Globe, Layers } from 'lucide-react';
import ImagePlaceholder from '../components/ImagePlaceholder';
import TierBadge from '../components/TierBadge';
import { TIERS } from '../data/tiers';

const reasons = [
  { icon: ShieldCheck, q: 'Can I trust this skill?', a: 'No diploma, no transcript. PathProof builds proof from a live assessment and states exactly how sure it is.' },
  { icon: Scale, q: 'Is it legal to hire them?', a: 'A country-aware checklist turns permit rules into plain steps for the candidate and the employer.' },
  { icon: Banknote, q: 'Can I actually pay them?', a: 'Mobile money, bank and platform routes are mapped, so a hire never stalls at payroll.' },
];

const safeguards = [
  { icon: UserCheck, t: 'Humans confirm', d: 'AI recommends. A trained reviewer signs off before a passport counts as confirmed.' },
  { icon: Lock, t: 'Consent first', d: 'Candidates choose which fields an employer can see. Nothing else is stored in the passport.' },
  { icon: Eye, t: 'Honest about doubt', d: 'Every skill shows a confidence tier instead of a blanket “verified” stamp.' },
  { icon: Smartphone, t: 'Built for phones', d: 'Light pages and a QR code that works even on a low-end device.' },
];

export default function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/25 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
          <div className="animate-rise">
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
              Skills don't need paperwork to be proven.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              PathProof gives skilled refugees a passport that shows what they can do, whether they can legally work, and how they can be paid. It answers the three questions every employer asks before saying yes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/assess" className="btn-primary">Build my passport <ArrowRight className="h-4 w-4" /></Link>
              <a href="#ladder" className="btn-ghost">See how trust is scored</a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/55"><Sparkles className="h-4 w-4 text-brand" />Takes about 10 minutes. No documents needed to start.</p>
          </div>

          {/* Passport preview */}
          <div className="relative mx-auto w-full max-w-sm animate-drift">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-navy-700 to-navy-800 p-5 shadow-glow">
              <div className="flex items-center gap-3">
                <ImagePlaceholder src="/images/card.png" label="Candidate portrait" round className="h-14 w-14" />
                <div>
                  <p className="font-display text-lg font-bold">Ayom L.</p>
                  <p className="text-xs text-white/60">Junior Backend Developer</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-brand p-3 text-sm font-semibold"><BadgeCheck className="h-5 w-5" />Ready to hire</div>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-center justify-between">Python <TierBadge tier={3} compact /></li>
                <li className="flex items-center justify-between">SQL <TierBadge tier={2} compact /></li>
                <li className="flex items-center justify-between">REST APIs <TierBadge tier={3} compact /></li>
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-dashed border-white/20 pt-4 text-xs text-white/60">
                <span className="flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" />Kenya · Permit cleared</span>
                <span className="flex items-center gap-1.5"><Banknote className="h-3.5 w-3.5" />M-Pesa ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three reasons */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">We remove the three reasons employers say no.</h2>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {reasons.map((r) => (
            <div key={r.q} className="grid gap-3 py-7 md:grid-cols-[auto_1fr_1.4fr] md:items-center md:gap-8">
              <r.icon className="h-8 w-8 text-brand" aria-hidden />
              <h3 className="text-xl font-bold">{r.q}</h3>
              <p className="text-white/70">{r.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Confidence ladder */}
      <section id="ladder" className="bg-navy-950 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">A ladder of confidence, not a yes or no.</h2>
            <p className="mt-4 max-w-lg text-white/70">
              Most tools stamp a skill “verified” and hope for the best. PathProof tells employers how sure it is, and lets candidates climb a tier at a time as more proof arrives.
            </p>
            <Link to="/assess" className="btn-primary mt-7">Start climbing <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ol className="flex flex-col-reverse gap-3" aria-label="Verification confidence tiers">
            {[1, 2, 3, 4].map((t) => (
              <li key={t} style={{ width: `${55 + t * 11}%` }} className={`rounded-2xl p-4 ${t >= 3 ? 'bg-brand' : 'border border-white/15 bg-white/[0.04]'}`}>
                <p className="font-display text-lg font-bold">Tier {t}: {TIERS[t].label}</p>
                <p className="text-sm text-white/80">{TIERS[t].blurb}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold sm:text-4xl">From “no papers” to “hired” in three steps.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { n: 1, t: 'Prove your skills', d: 'Answer an AI-led interview and a short practical task for your role. Add links or documents if you have them.', img: 'A learner building digital skills', src: '/images/section1.jpg' },
            { n: 2, t: 'Check your work rights', d: 'Pick your country and status. See what is cleared, what is blocking, and your next action.', img: 'A group learning together', src: '/images/section2.jpg' },
            { n: 3, t: 'Share your passport', d: 'Get a QR code and an employer card showing verified skills, work rights and payment route.', img: 'Young people sharing a success moment', src: '/images/section3.jpeg' },
          ].map((s) => (
            <div key={s.n} className="panel overflow-hidden">
              <ImagePlaceholder src={s.src} label={s.img} className="h-56 w-full !rounded-none border-0 border-b" />
              <div className="p-6">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-bold">{s.n}</span>
                <h3 className="mt-3 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-sm text-white/70">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safeguards */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <ImagePlaceholder src="/images/work.jpg" label="A professional developing digital skills at work" className="h-72 w-full lg:h-96" />
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Trust is designed in, not added later.</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {safeguards.map((s) => (
                <div key={s.t}>
                  <s.icon className="h-6 w-6 text-brand" aria-hidden />
                  <h3 className="mt-2 font-bold">{s.t}</h3>
                  <p className="mt-1 text-sm text-white/65">{s.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-white/60">
              <Layers className="h-4 w-4 text-brand" />Supports
              {['SDG 4', 'SDG 8', 'SDG 10', 'SDG 16', 'SDG 17'].map((s) => <span key={s} className="rounded-full border border-white/20 px-3 py-1 text-xs">{s}</span>)}
            </p>
          </div>
        </div>
      </section>

      {/* Partners + CTA */}
      <section className="border-t border-white/10 bg-navy-950 py-14">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">Proof with dignity. Opportunity without borders.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {['Candidate-led', 'Human-reviewed', 'Consent-first', 'Mobile-ready'].map((value) => (
              <span key={value} className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/70">{value}</span>
            ))}
          </div>
          <h2 className="mx-auto mt-14 max-w-2xl text-3xl font-bold sm:text-4xl">Ready to turn real skills into a hire?</h2>
          <Link to="/assess" className="btn-primary mt-7">Build my passport <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}
