import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Fingerprint, Menu, X, Lock } from 'lucide-react';
import { isLive } from '../lib/supabase';
import { useEffect } from 'react';

const links = [
  { to: '/assess', label: 'Build my passport' },
  { to: '/review', label: 'Reviewer view' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5" aria-label="PathProof home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand shadow-glow"><Fingerprint className="h-5 w-5" /></span>
            <span className="font-display text-xl font-extrabold">PathProof</span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `rounded-full px-4 py-2 text-sm ${isActive ? 'bg-white/10 font-semibold' : 'text-white/70 hover:text-white'}`}>{l.label}</NavLink>
            ))}
            <Link to="/assess" className="btn-primary ml-2 !py-2">Start free</Link>
          </div>
          <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && (
          <div className="space-y-1 border-t border-white/10 px-4 pb-4 pt-2 md:hidden">
            {links.map((l) => <Link key={l.to} to={l.to} className="block rounded-xl px-3 py-3 hover:bg-white/10">{l.label}</Link>)}
            <Link to="/assess" className="btn-primary mt-2 w-full">Start free</Link>
          </div>
        )}
      </header>

      {!isLive && (
        <div className="bg-brand/15 px-4 py-2 text-center text-xs text-white/85">
          Demo mode: Supabase and Claude are not connected, so scoring is simulated and data stays in this browser.
        </div>
      )}

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t border-white/10 bg-navy-950">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-white/60 sm:px-6 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold text-white">PathProof</p>
            <p className="mt-2">Unlocking Displaced Talent.</p>
          </div>
          <p className="flex gap-2"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />Consent-first: candidates choose exactly what employers can see. AI recommends, trained reviewers confirm.</p>
          <p>Work-rights information is a guide, not legal advice. Always confirm with the issuing authority.</p>
        </div>
      </footer>
    </div>
  );
}
