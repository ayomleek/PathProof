// 👉 Occupation + skill rubric. Add more occupations by copying one block.
// ESCO URIs: look up each occupation at https://esco.ec.europa.eu/en/classification/occupation_main and paste the URI into `esco_uri`.
export const OCCUPATIONS = [
  {
    id: 'software_developer',
    title: 'Junior Backend Developer',
    icon: 'Code2',
    isco: '2512',
    esco_label: 'software developer',
    esco_uri: '', // 👉 paste ESCO URI here
    blurb: 'APIs, databases and the code behind products.',
    skills: [
      { id: 'programming', label: 'Programming fundamentals' },
      { id: 'databases', label: 'Databases and SQL' },
      { id: 'apis', label: 'REST API design' },
      { id: 'git', label: 'Version control (Git)' },
      { id: 'debugging', label: 'Debugging and problem solving' },
    ],
    bridging: {
      programming: [{ title: 'CS50x Introduction to Computer Science', provider: 'Harvard / edX', cost: 'Free to learn; certificate fee may be waivable' }],
      databases: [{ title: 'SQL practice course', provider: 'freeCodeCamp / Khan Academy', cost: 'Free' }],
      apis: [{ title: 'Back End Development and APIs certification', provider: 'freeCodeCamp', cost: 'Free' }],
      git: [{ title: 'Git and GitHub crash course', provider: 'Open learning platforms', cost: 'Free' }],
      debugging: [{ title: 'Pair-programming mentorship session', provider: 'PathProof mentor network', cost: 'Volunteer-led' }],
    },
    disclaimer: 'Skills are assessed from written answers and a practical task. Employers may run their own technical test.',
    mock: [
      { q: 'Tell us about a program you built or maintained. What did it do, and which language did you use?', skill_focus: 'programming' },
      { q: 'You have tables "customers" and "orders". Describe the SQL you would write to list each customer with their total order value, highest first.', skill_focus: 'databases' },
      { q: 'How would you design the endpoints for a simple "tasks" API? Mention methods, URLs and status codes.', skill_focus: 'apis' },
      { q: 'You and a teammate edited the same file and Git shows a merge conflict. Walk us through how you resolve it.', skill_focus: 'git' },
      { q: 'Practical task: a function should return the average of a list of numbers but crashes on an empty list. Write the corrected function (any language) and explain your fix.', skill_focus: 'debugging' },
    ],
  },
  {
    id: 'registered_nurse',
    title: 'Registered Nurse (knowledge screen)',
    icon: 'Stethoscope',
    isco: '2221',
    esco_label: 'nursing professional',
    esco_uri: '', // 👉 paste ESCO URI here
    blurb: 'Clinical reasoning and patient safety knowledge.',
    skills: [
      { id: 'assessment', label: 'Patient assessment' },
      { id: 'medication', label: 'Medication safety' },
      { id: 'infection', label: 'Infection prevention' },
      { id: 'communication', label: 'Patient communication and records' },
      { id: 'emergency', label: 'Emergency response' },
    ],
    bridging: {
      assessment: [{ title: 'Competency bridging module', provider: 'Local nursing school (confirm with regulator)', cost: 'Varies' }],
      medication: [{ title: 'Medication calculation refresher', provider: 'Open learning platforms', cost: 'Free' }],
      infection: [{ title: 'Infection prevention and control basics', provider: 'WHO OpenWHO', cost: 'Free' }],
      communication: [{ title: 'Clinical documentation workshop', provider: 'Partner hospital', cost: 'Varies' }],
      emergency: [{ title: 'Basic Life Support certification', provider: 'Red Cross / accredited provider', cost: 'Varies; ask about fee waivers' }],
    },
    disclaimer: 'This is a knowledge screen only. Clinical practice must be verified by the national nursing regulator and a licensed reviewer.',
    mock: [
      { q: 'Describe how you carry out a first assessment of an adult patient who arrives with chest pain.', skill_focus: 'assessment' },
      { q: 'What checks do you make before giving any medication to a patient?', skill_focus: 'medication' },
      { q: 'Explain how you prevent cross-infection when caring for several patients in one ward.', skill_focus: 'infection' },
      { q: 'How do you explain a new diagnosis to a worried patient, and what do you record afterwards?', skill_focus: 'communication' },
      { q: 'Practical case: an adult collapses and is not breathing normally. List your actions in order.', skill_focus: 'emergency' },
    ],
  },
];

export const TOTAL_QUESTIONS = 5;
export const getOccupation = (id) => OCCUPATIONS.find((o) => o.id === id);
