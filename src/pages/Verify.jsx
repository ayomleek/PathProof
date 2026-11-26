import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  Fingerprint,
  Loader2,
  LockKeyhole,
  Printer,
  SearchX,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import EmployerCard from '../components/EmployerCard';
import { getPassport } from '../lib/passports';
import { sha256 } from '../lib/hash';

export default function Verify() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const p = await getPassport(id);
        if (!p) return live && setState({ loading: false, missing: true });
        const recomputed = await sha256(p.payload);
        live && setState({ loading: false, p, integrity: recomputed === p.hash ? 'valid' : 'tampered' });
      } catch {
        live && setState({ loading: false, missing: true });
      }
    })();
    return () => { live = false; };
  }, [id]);

  if (state.loading) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center justify-center px-4 py-20 sm:px-6 lg:px-10">
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 text-white/70">
          <Loader2 className="h-5 w-5 animate-spin text-brand" />
          <div>
            <p className="font-semibold text-white">Checking passport</p>
            <p className="mt-0.5 text-sm">Verifying the digital seal and shared details…</p>
          </div>
        </div>
      </div>
    );
  }

  if (state.missing) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-7xl items-center justify-center px-4 py-16 sm:px-6 lg:px-10">
        <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 text-center sm:p-12">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand/10 text-brand">
            <SearchX className="h-8 w-8" />
          </span>
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-brand">Passport not found</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">This link doesn’t lead to a passport.</h1>
          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-white/65">
            Check the link or QR code for a typo, or ask the candidate to share their passport again.
          </p>
          <Link to="/" className="btn-primary mt-8">Back to home</Link>
        </div>
      </div>
    );
  }

  const { p, integrity } = state;
  const isAuthentic = integrity === 'valid';
  const issuedDate = p.payload.issued_at
    ? new Date(p.payload.issued_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Date unavailable';

  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(ellipse_at_55%_0%,rgba(255,81,91,0.12),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] opacity-30 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <main className="mx-auto w-full max-w-[1600px] px-4 pb-14 pt-6 sm:px-6 sm:pb-20 sm:pt-10 lg:px-10 xl:px-14">
        <section className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c1927] p-5 shadow-2xl shadow-black/20 sm:rounded-[2rem] sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-brand/10 sm:h-[30rem] sm:w-[30rem]" />
          <div className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-brand/10 sm:h-[22rem] sm:w-[22rem]" />

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white/55">
              <Fingerprint className="h-5 w-5 text-brand" />
              <span>PathProof <span className="mx-1.5 text-white/25">/</span> Employer portal</span>
            </div>
            <button onClick={() => window.print()} className="btn-ghost !px-4 !py-2.5">
              <Printer className="h-4 w-4" />
              <span>Print passport</span>
            </button>
          </div>

          <div className="relative mt-10 grid items-center gap-8 sm:mt-14 lg:grid-cols-[1fr_0.72fr] lg:gap-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand">A profile you can trust</p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
                Talent, with proof built in.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
                A shareable skills and work-readiness passport, created by the candidate and checked for integrity.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/60">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-brand" />
                  Issued {issuedDate}
                </span>
                <span className="flex items-center gap-2">
                  <LockKeyhole className="h-4 w-4 text-brand" />
                  Candidate-controlled sharing
                </span>
              </div>
            </div>

            <div className={`relative overflow-hidden rounded-2xl border p-5 sm:p-6 ${isAuthentic ? 'border-emerald-300/20 bg-emerald-300/[0.06]' : 'border-brand/30 bg-brand/[0.08]'}`}>
              <div className={`absolute inset-y-0 left-0 w-1 ${isAuthentic ? 'bg-emerald-300' : 'bg-brand'}`} />
              <div className="flex items-start gap-4">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${isAuthentic ? 'bg-emerald-300/10 text-emerald-300' : 'bg-brand/15 text-brand'}`}>
                  {isAuthentic ? <ShieldCheck className="h-6 w-6" /> : <ShieldAlert className="h-6 w-6" />}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">Digital seal</p>
                  <h2 className={`mt-1 font-display text-xl font-bold sm:text-2xl ${isAuthentic ? 'text-emerald-200' : 'text-brand-400'}`}>
                    {isAuthentic ? 'Integrity confirmed' : 'Seal mismatch detected'}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {isAuthentic
                      ? 'The passport contents match the original digital seal and have not been altered.'
                      : 'The passport contents do not match the original seal. Confirm these details directly with the candidate.'}
                  </p>
                </div>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">Passport reference</p>
                <p className="mt-1 break-all font-mono text-xs text-white/65">{p.id}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-9 sm:mt-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Shared by the candidate</p>
              <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Candidate profile</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/50">
              Only information selected for sharing appears in this passport.
            </p>
          </div>
          <EmployerCard payload={p.payload} status={p.reviewer_status} integrity={integrity} />
        </section>
      </main>
    </div>
  );
}
