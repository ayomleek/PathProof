<div align="center">
# PathProof
 
### Verified. Payable. Hireable.
 
A skills passport that proves what refugees can do, shows whether they can legally work, and maps how they can be paid.
 
**[Live demo](https://REPLACE-WITH-YOUR-LIVE-LINK)** · **[Pitch deck](https://REPLACE-WITH-YOUR-DECK-LINK)** · Built for the **ILO Mini-Hackathon: Unlocking Displaced Talent**
 
![React](https://img.shields.io/badge/React-18-101E2E?logo=react&logoColor=FF515B)
![Vite](https://img.shields.io/badge/Vite-5-101E2E?logo=vite&logoColor=FF515B)
![Tailwind](https://img.shields.io/badge/Tailwind-3-101E2E?logo=tailwindcss&logoColor=FF515B)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-101E2E?logo=supabase&logoColor=FF515B)
 
<!-- Add a hero screenshot: ![PathProof](./docs/hero.png) -->
 
</div>
---
 
## The problem
 
Skilled refugees arrive with degrees, technical skills and experience, yet systemic roadblocks push them into underemployment, often called "brain waste". Employers say no for three reasons:
 
1. **Can I trust this skill?** There is no diploma, transcript or recognised proof.
2. **Is it legal to hire them?** Work-authorisation rules are unclear to candidates and employers alike.
3. **Can I actually pay them?** Banking and mobile-money access stalls the hire.
PathProof removes all three in one flow.
 
## What PathProof does
 
| Module | What it does |
|---|---|
| **Skills Verifier** | A structured, role-specific interview and practical task, scored against a skills rubric. Evidence links are optional. |
| **WorkReady Engine** | Country, status and work type go in. A sourced, plain-language checklist, payment routes and an employer compliance kit come out. |
| **Employer Card** | One shareable page and QR code showing skills with confidence tiers, work-rights status and payment routes. |
| **Reviewer Desk** | A human reviewer reads the answers and confirms the assessment. |
 
### The Verification Confidence Ladder
 
PathProof does not stamp a skill "verified" and hope for the best. Every skill shows how sure we are, and candidates climb as more proof arrives.
 
| Tier | Meaning |
|---|---|
| **Tier 1: Self-declared** | The candidate says they have the skill. Not yet checked. |
| **Tier 2: Evidence-backed** | Portfolio, documents or work samples were provided. |
| **Tier 3: Live-assessed** | Demonstrated in the interview and practical task. |
| **Tier 4: Third-party confirmed** | Confirmed by a referee, employer or institution. *(Roadmap)* |
 
## How it works
 
```mermaid
flowchart LR
  A[Pick a role] --> B[Structured interview<br/>5 questions]
  B --> C[Rubric scoring<br/>and tiers]
  C --> D[Work-rights checklist<br/>country + status + work type]
  D --> E[Choose what to share<br/>consent toggles]
  E --> F[Issue passport<br/>SHA-256 seal + QR]
  F --> G[Employer scans QR<br/>integrity check]
  F --> H[Reviewer confirms<br/>assessment]
```
 
**Scoring.** Each answer is checked for key concepts in the role rubric plus answer detail. A skill reaches Tier 3 only when the answer is detailed and covers enough key concepts. Grammar and spelling are not scored. Tier logic lives in `src/data/tiers.js`, so it is transparent and easy to audit.
 
**Tamper evidence.** When a passport is issued, the shared fields are serialised in a stable order and hashed with SHA-256. The public verification page recomputes the hash and compares it with the stored seal, showing "Authentic" or a warning.
 
## Key design decisions
 
- **Paperless by design.** The flow starts with zero documents and builds proof from a live assessment.
- **Honest about uncertainty.** Tiers replace a binary "verified".
- **Rules as data.** Country rules are structured data with source names and last-checked dates. Adding a country means adding data, not code.
- **Consent first.** Candidates choose which fields employers see. Only those fields are stored in the public passport.
- **Humans stay in the loop.** The rubric recommends and a reviewer confirms.
- **Mobile first.** Light pages, large tap targets and a QR code that works on any device.
- **Open frameworks.** Occupations map to ISCO-08 and ESCO so any employer reads them the same way.
## Tech stack
 
- **Frontend:** React 18, Vite, React Router, Tailwind CSS, lucide-react, qrcode.react
- **Backend:** Supabase (Postgres, Row Level Security, RPC functions)
- **Hosting:** Vercel (SPA rewrites in `vercel.json`)
## Project structure
 
```
pathproof/
├── public/images/            # Drop real images here
├── src/
│   ├── components/           # Layout, EmployerCard, TierBadge, FlowSteps, ImagePlaceholder
│   ├── pages/                # Landing, Assess, WorkReady, Passport, Verify, Review
│   ├── data/
│   │   ├── occupations.js    # Roles, skill rubric, written questions, bridging plans
│   │   ├── rules.js          # Country work-rights rules (rules as data)
│   │   └── tiers.js          # Confidence ladder and tier logic
│   └── lib/
│       ├── claude.js         # Question bank and rubric scoring
│       ├── passports.js      # Save, load and confirm passports
│       ├── rulesLoader.js    # Loads rules from Supabase, falls back to local data
│       ├── hash.js           # Stable stringify and SHA-256
│       ├── readiness.js      # Work-readiness calculation
│       ├── store.jsx         # App state, saved in the browser
│       └── supabase.js       # Supabase client
├── supabase/
│   └── schema.sql            # Tables, RLS and RPC functions
├── .env.example
├── tailwind.config.js        # Brand colours
└── vercel.json
```
 
## Getting started
 
### Prerequisites
 
- Node.js 18 or newer
- A free [Supabase](https://supabase.com) project
### 1. Install
 
```bash
git clone https://github.com/YOUR-USERNAME/pathproof.git
cd pathproof
npm install
```
 
### 2. Set up Supabase
 
1. Create a project at supabase.com.
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql` and run it.
3. Open **Project Settings → API** and copy the **Project URL** and **anon public key**.
### 3. Add environment variables
 
Create `.env.local` in the project root:
 
```env
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```
 
### 4. Run
 
```bash
npm run dev
```
 
Open the local URL printed in the terminal (usually `http://localhost:5173`). Without the Supabase variables the app runs in **demo mode** and keeps data in the browser.
 
### 5. Deploy
 
Push to GitHub, import the repository in Vercel, add the two `VITE_` variables under **Environment Variables**, then deploy.
 
## Data model
 
| Table or function | Purpose |
|---|---|
| `passports` | Issued passports: shared payload, SHA-256 hash, reviewer status and the review pack. |
| `work_rules` | Optional country rules. The app falls back to `src/data/rules.js` when empty. |
| `create_passport` | Inserts a passport. |
| `get_passport` | Returns the public passport (payload, hash, review status) by ID. |
| `get_review_pack` | Returns interview answers and scores for reviewers. |
| `confirm_passport` | Marks a passport as confirmed by a reviewer. |
 
Row Level Security is enabled and there is no direct table access for the public. All reads and writes go through the functions above.
 
### Adding a country
 
Add one object to `src/data/rules.js` (or one row in `work_rules`):
 
```js
{
  country: 'XX', status: 'refugee', authorization: 'allowed',
  summary: 'Plain-language summary of work rights.',
  requirements: [{ label: 'Refugee ID', detail: 'Issued by ...' }],
  employer_steps: ['Verify the ID', 'Register for social security'],
  payment_routes: [{ name: 'Mobile money', detail: 'ID needed ...' }],
  contacts: ['Refugee authority'],
  source_name: 'Law or policy name', source_url: 'https://official-source',
  last_verified: '2026-11-25', verified: true,
}
```
 
### Adding a role
 
Copy a block in `src/data/occupations.js` and set the `skills`, the five written questions (`mock`), the `bridging` courses and the matching keywords in `src/lib/claude.js`.
 
## How PathProof maps to the hackathon criteria
 
| Criterion | Weight | How PathProof addresses it |
|---|---|---|
| Credential & Skills Verification | 30% | Paperless assessment, Confidence Ladder, bridging plan, tamper-evident passport |
| Access & Compliance Readiness | 25% | Country rules engine, readiness checklist, employer kit, payment routes |
| Practical & Market Fit | 20% | ESCO and ISCO mapping, role-specific questions, ready-to-hire Employer Card |
| Sustainability & Scalability | 15% | Rules as data, reviewer network, framework-based skills |
| Social & SDG Impact | 10% | SDG 4, 8, 10, 16 and 17 |
 
## Safeguards
 
- **Consent-first sharing.** Name and role are always included. Origin, skills, work status and payment routes are optional.
- **Data minimisation.** Interview answers go only to reviewers and never appear on the employer card.
- **Fair scoring.** Grammar, accent and second-language English are not scored.
- **Guidance, not legal advice.** Work-rights information is a guide. Always confirm with the issuing authority or a legal-aid partner.
## Limitations
 
- Work-rights rules are **seed data** until each rule is verified against its official source. Unverified rules are labelled in the interface.
- The passport seal is a SHA-256 hash, which is tamper-evident but not a full W3C Verifiable Credential signature.
- The reviewer desk is open by passport ID in this prototype. A production version needs authenticated reviewer accounts.
- Scoring uses key concepts and answer detail, so unusual but correct wording can score lower. Human review covers this gap.
- The nursing assessment is a **knowledge screen only**. Clinical practice must be verified by the national regulator.
- Tier 4 (third-party confirmation) and payment-platform integrations are not built yet.
## Roadmap
 
- [x] Skills assessment, tiers and bridging plan
- [x] Work-rights checklist for Kenya and Uganda
- [x] Passport with QR seal, employer view and reviewer desk
- [ ] Verify every rule at source and publish sources
- [ ] Authenticated reviewer accounts and audit trail
- [ ] Tier 4 referee confirmation
- [ ] Signed credentials (W3C Verifiable Credentials)
- [ ] More countries and occupations
- [ ] Payment-platform and employer-of-record integrations
- [ ] Offline-friendly mode
## Optional: re-enable AI-assisted scoring
 
The app ships without AI. If you want adaptive questions and AI scoring, restore `claude.backup.js` as `src/lib/claude.js`, deploy the `claude-proxy` Supabase Edge Function, and store your Anthropic key as a Supabase secret (never in `.env`). Questions and scoring then fall back to the built-in set if the AI is unavailable.
 
## Sustainability model
 
Free for candidates. Funded by employer access, partner licences (UN agencies, NGOs, universities) and donor-sponsored assessments. Pricing will be validated in pilots.
 
## Author
 
**Ayom Leek**: founder and technical lead
`ayomleek@gmail.com`
 
## Acknowledgements
 
Built for the ILO Mini-Hackathon. Aligned with ESCO, ISCO-08 and complementary to the UNESCO Qualifications Passport. Refugee population figures used in the pitch are from UNHCR.
 
## License
 
MIT. See `LICENSE`.
 