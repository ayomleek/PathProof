import { Check } from 'lucide-react';

const steps = ['Prove skills', 'Check work rights', 'Get your passport'];

export default function FlowSteps({ current }) {
  return (
    <ol className="mx-auto mb-8 flex max-w-2xl items-center gap-2 px-4 pt-6 text-xs sm:text-sm" aria-label="Progress">
      {steps.map((s, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={s} className="flex flex-1 items-center gap-2" aria-current={active ? 'step' : undefined}>
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${done || active ? 'bg-brand' : 'border border-white/25 text-white/50'}`}>
              {done ? <Check className="h-4 w-4" /> : n}
            </span>
            <span className={`hidden sm:inline ${active ? 'font-semibold' : 'text-white/55'}`}>{s}</span>
            {n < steps.length && <span className="h-px flex-1 bg-white/15" />}
          </li>
        );
      })}
    </ol>
  );
}
