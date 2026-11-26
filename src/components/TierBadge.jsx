import { TIERS } from '../data/tiers';
import { ShieldCheck, ShieldQuestion, FileCheck2, UserCheck } from 'lucide-react';

const icons = { 1: ShieldQuestion, 2: FileCheck2, 3: ShieldCheck, 4: UserCheck };

export default function TierBadge({ tier, compact = false }) {
  const Icon = icons[tier];
  const strong = tier >= 3;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        strong ? 'bg-brand text-white' : 'border border-white/25 text-white/80'
      }`}
      title={TIERS[tier].blurb}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      Tier {tier}{compact ? '' : ` · ${TIERS[tier].short}`}
    </span>
  );
}
