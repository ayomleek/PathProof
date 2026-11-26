import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const KEY = 'pathproof:session:v1';

const initial = {
  profile: { name: '', origin: '', evidence: '' },
  occupationId: null,
  history: [], // [{ q, skill_focus, a }]
  result: null, // scored assessment (with tiers)
  work: { country: 'KE', status: 'refugee', workType: 'formal_employment' },
  checklist: {}, // { [requirementLabel]: 'missing' | 'progress' | 'done' }
  consent: { origin: false, skills: true, work: true, payment: true },
  passportId: null,
};

const Ctx = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try { return { ...initial, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return initial; }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
  }, [state]);

  const update = useCallback((patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) })), []);
  const reset = useCallback(() => setState(initial), []);

  return <Ctx.Provider value={{ state, update, reset }}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);
