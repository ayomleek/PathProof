// ⚠️ SEED DATA. Every rule below is a starting point and is marked verified:false.
// 👉 STEP: before you submit, check each rule against the official source, then paste the real URL in `source_url`,
//    update `last_verified` and set `verified: true`. Honest labelling is a strength with judges.
//
// Rules-as-data: add a country by adding one object here (or one row in the Supabase `work_rules` table). No code changes.

export const COUNTRIES = [
  { code: 'KE', name: 'Kenya', flag: '🇰🇪' },
  { code: 'UG', name: 'Uganda', flag: '🇺🇬' },
];
export const STATUSES = [
  { id: 'refugee', label: 'Recognised refugee' },
  { id: 'asylum_seeker', label: 'Asylum seeker' },
];
export const WORK_TYPES = [
  { id: 'formal_employment', label: 'Local employment' },
  { id: 'remote_work', label: 'Remote or online work' },
];

const base = { verified: false, last_verified: '2026-11-25', source_url: 'https://REPLACE-WITH-OFFICIAL-SOURCE-URL' };

export const LOCAL_RULES = [
  {
    ...base, country: 'KE', status: 'refugee', authorization: 'conditional',
    summary: 'Recognised refugees in Kenya are generally permitted to work. Employers usually need to see valid refugee documentation and the correct work permit class for refugees.',
    requirements: [
      { label: 'Refugee ID or registration document', detail: 'Issued by the Refugee Services Department.' },
      { label: 'Work permit or documented work authorisation', detail: 'Confirm the current permit class and process with the issuing office.' },
      { label: 'KRA PIN (tax number)', detail: 'Needed for payroll tax. Apply through the Kenya Revenue Authority.' },
    ],
    employer_steps: ['Copy and verify the refugee ID and permit', 'Register the employee for NSSF and Social Health Authority', 'Deduct PAYE and statutory levies and issue payslips', 'Use a written contract (template in your HR pack)'],
    payment_routes: [
      { name: 'M-Pesa mobile wallet', detail: 'SIM registration needs an accepted ID. Confirm which refugee documents the operator accepts.' },
      { name: 'Bank account', detail: 'Several banks open accounts with refugee ID. Ask about tiered KYC options.' },
    ],
    contacts: ['Refugee Services Department', 'UNHCR Kenya', 'Refugee Consortium of Kenya (legal aid)'],
    source_name: 'Refugees Act, 2021 (Kenya)',
    remote_extra: {
      requirements: [{ label: 'Written remote contract with a foreign employer or platform', detail: 'State who pays, in what currency and how tax is handled.' }],
      employer_steps: ['Use an employer-of-record or payment platform if you have no Kenyan entity', 'Agree currency, invoicing and tax responsibility in the contract'],
      payment_routes: [{ name: 'Payment platform or employer-of-record', detail: 'Payout to M-Pesa or bank. Check what ID the platform requires.' }],
    },
  },
  {
    ...base, country: 'KE', status: 'asylum_seeker', authorization: 'restricted',
    summary: 'Work rights for asylum seekers in Kenya are more limited and depend on the documentation held. Get legal advice before accepting formal employment.',
    requirements: [
      { label: 'Asylum-seeker registration pass', detail: 'Proof of registration with the Refugee Services Department.' },
      { label: 'Legal advice on work eligibility', detail: 'Confirm whether work is allowed on your current document.' },
    ],
    employer_steps: ['Do not hire until work eligibility is confirmed in writing', 'Refer the candidate to a legal-aid partner'],
    payment_routes: [{ name: 'Mobile wallet in own name', detail: 'Check which ID the operator accepts.' }],
    contacts: ['Refugee Consortium of Kenya (legal aid)', 'UNHCR Kenya'],
    source_name: 'Refugees Act, 2021 (Kenya)',
    remote_extra: {
      requirements: [{ label: 'Written contract with a foreign employer or platform', detail: 'Seek legal advice on tax and eligibility.' }],
      employer_steps: ['Use an employer-of-record for compliance'],
      payment_routes: [{ name: 'Payment platform payout', detail: 'Confirm the ID the platform accepts.' }],
    },
  },
  {
    ...base, country: 'UG', status: 'refugee', authorization: 'allowed',
    summary: 'Uganda\'s refugee framework allows recognised refugees to work and run businesses. Employers usually need to see the refugee identity document.',
    requirements: [
      { label: 'Refugee ID or attestation card', detail: 'Issued through the Office of the Prime Minister (OPM).' },
      { label: 'TIN (tax number)', detail: 'Apply through the Uganda Revenue Authority.' },
    ],
    employer_steps: ['Verify and copy the refugee ID', 'Register the employee for NSSF Uganda', 'Deduct PAYE and issue payslips', 'Use a written contract'],
    payment_routes: [
      { name: 'Mobile money (MTN MoMo, Airtel Money)', detail: 'Registration needs an accepted ID. Confirm refugee documents are accepted.' },
      { name: 'Bank account', detail: 'Some banks accept refugee ID. Ask about tiered KYC.' },
    ],
    contacts: ['Office of the Prime Minister (Refugees)', 'UNHCR Uganda'],
    source_name: 'Refugees Act, 2006 (Uganda)',
    remote_extra: {
      requirements: [{ label: 'Written remote contract with a foreign employer or platform', detail: 'State currency, payer and tax handling.' }],
      employer_steps: ['Use an employer-of-record or payment platform if no local entity'],
      payment_routes: [{ name: 'Payment platform payout to mobile money', detail: 'Check ID rules of the platform.' }],
    },
  },
  {
    ...base, country: 'UG', status: 'asylum_seeker', authorization: 'conditional',
    summary: 'Registered asylum seekers in Uganda receive documentation from OPM. Confirm what that document allows before starting formal work.',
    requirements: [
      { label: 'Asylum-seeker registration document', detail: 'Issued through OPM.' },
      { label: 'Written confirmation of work eligibility', detail: 'Ask OPM or a legal-aid partner.' },
    ],
    employer_steps: ['Confirm eligibility in writing before hiring', 'Refer the candidate to a legal-aid partner'],
    payment_routes: [{ name: 'Mobile money in own name', detail: 'Check which ID the operator accepts.' }],
    contacts: ['Office of the Prime Minister (Refugees)', 'UNHCR Uganda'],
    source_name: 'Refugees Act, 2006 (Uganda)',
    remote_extra: {
      requirements: [{ label: 'Written contract with a foreign employer or platform', detail: 'Confirm tax and eligibility.' }],
      employer_steps: ['Use an employer-of-record'],
      payment_routes: [{ name: 'Payment platform payout', detail: 'Confirm the ID the platform accepts.' }],
    },
  },
];

export function getRule(rules, { country, status, workType }) {
  const r = rules.find((x) => x.country === country && x.status === status);
  if (!r) return null;
  if (workType !== 'remote_work') return r;
  const e = r.remote_extra || {};
  return {
    ...r,
    requirements: [...r.requirements, ...(e.requirements || [])],
    employer_steps: [...r.employer_steps, ...(e.employer_steps || [])],
    payment_routes: [...r.payment_routes, ...(e.payment_routes || [])],
  };
}
