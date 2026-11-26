// The Verification Confidence Ladder: honest about how much we actually know.
export const TIERS = {
  1: { label: 'Self-declared', short: 'Claimed', blurb: 'The candidate says they have this skill. Not yet checked.' },
  2: { label: 'Evidence-backed', short: 'Evidenced', blurb: 'Portfolio, documents or work samples were provided.' },
  3: { label: 'Live-assessed', short: 'Assessed', blurb: 'Demonstrated in an interview and practical task.' },
  4: { label: 'Third-party confirmed', short: 'Confirmed', blurb: 'Confirmed by a referee, employer or institution.' },
};

// demonstrated by assessment → 3, else evidence supplied → 2, else → 1. (Tier 4 is added via referee confirmation.)
export function assignTier({ demonstrated, hasEvidence, level }) {
  if (demonstrated && level >= 3) return 3;
  if (hasEvidence && level >= 2) return 2;
  return 1;
}
