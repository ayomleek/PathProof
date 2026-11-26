# PathProof

A verified, payable, hireable passport for skilled refugees. Built for the ILO Mini-Hackathon (Unlocking Displaced Talent).

**Flow:** Skills assessment (AI + rubric) → Work-rights checklist (rules-as-data) → Tamper-evident passport with QR → Employer view → Human reviewer confirmation.

## Stack
React + Vite, Tailwind, lucide-react, Supabase (database + edge function), Claude API (via the edge function).

## Run locally (demo mode works with no keys)
```bash
npm install
npm run dev
```
Without Supabase keys the app runs in **demo mode**: simulated scoring, data kept in the browser. Good for a fallback demo.

## Go live in 4 steps

### 1. Supabase project
1. Create a project at supabase.com.
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Project Settings → API → copy the **Project URL** and **anon public key**.

### 2. Environment variables
Copy `.env.example` to `.env` and fill in the two values:
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### 3. Claude API key (kept server-side)
```bash
npm i -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set ANTHROPIC_API_KEY=sk-ant-xxxxxxxx
supabase functions deploy claude-proxy --no-verify-jwt
```
Optional: `supabase secrets set CLAUDE_MODEL=<model-id>` (default `claude-sonnet-5-5`).
Never put the Anthropic key in `.env` or any `VITE_` variable: it would be exposed in the browser.

### 4. Deploy
Push to GitHub → import in Vercel → add the two `VITE_` variables → deploy. `vercel.json` handles SPA routing.

## Where to edit data
| What | File |
|---|---|
| Occupations, skill rubric, mock questions, bridging courses | `src/data/occupations.js` |
| Country work-rights rules (rules-as-data) | `src/data/rules.js` or Supabase `work_rules` table |
| Confidence tier logic | `src/data/tiers.js` |
| Prompts sent to Claude | `src/lib/claude.js` |
| Brand colors | `tailwind.config.js` (`brand`, `navy`) |
| Images | `<ImagePlaceholder />` usages → add files to `public/images/` |

## Before you submit (credibility checklist)
- [ ] Verify every rule in `rules.js` against the official source, add `source_url`, set `verified: true`.
- [ ] Add each occupation's ESCO URI in `occupations.js`.
- [ ] Replace image placeholders.
- [ ] Test the full flow in an incognito window with the live link.
- [ ] Say clearly in the pitch: AI recommends, reviewers confirm; Tier 4 and payments integration are roadmap.

## Honest limitations
- The passport seal is a SHA-256 hash (tamper-evident), not a full W3C Verifiable Credential signature. Roadmap: sign with a server-held key.
- Reviewer desk is open by ID in the demo. Production needs Supabase Auth with a reviewer role.
- Work-rights data is seed data until verified. Not legal advice.
