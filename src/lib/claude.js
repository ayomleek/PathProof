// No-AI version: questions come from src/data/occupations.js, scoring is a transparent rubric.

const KEYWORDS = {
  programming: ['function', 'variable', 'loop', 'class', 'python', 'javascript', 'java', 'api', 'database', 'test', 'library', 'framework', 'built', 'developed'],
  databases: ['select', 'join', 'group by', 'sum', 'order by', 'desc', 'customer', 'total', 'table', 'where', 'index'],
  apis: ['get', 'post', 'put', 'delete', '200', '201', '400', '404', 'endpoint', 'json', 'rest', 'status'],
  git: ['conflict', 'merge', 'branch', 'commit', 'pull', 'rebase', 'resolve', 'markers', 'push', 'review'],
  debugging: ['empty', 'len(', 'zero', 'divide', 'division', 'edge case', 'return', 'exception', 'check', 'error'],
  assessment: ['airway', 'breathing', 'circulation', 'vital', 'history', 'pain', 'ecg', 'blood pressure', 'oxygen', 'pulse', 'allergies', 'assess'],
  medication: ['five rights', 'right patient', 'right dose', 'allergy', 'expiry', 'prescription', 'route', 'identity', 'dose', 'document', 'check'],
  infection: ['hand', 'hygiene', 'gloves', 'ppe', 'sterile', 'isolation', 'clean', 'disinfect', 'waste', 'sharps', 'gown'],
  communication: ['simple', 'language', 'empathy', 'listen', 'consent', 'record', 'document', 'confidential', 'questions', 'interpreter', 'understand'],
  emergency: ['danger', 'call', 'help', 'cpr', 'compressions', 'airway', 'defibrillator', 'aed', 'breathing', 'recovery', 'pulse', 'emergency'],
};

/** Questions are the written ones in occupations.js (kept async so Assess.jsx needs no change). */
export async function nextQuestion({ occupation, history }) {
  return occupation.mock[history.length];
}

/** Rubric scoring: counts key concepts mentioned plus answer depth. Same output shape as before. */
export async function scoreAssessment({ occupation, history }) {
  const skills = occupation.skills.map((s) => {
    const entry = history.find((h) => h.skill_focus === s.id);
    const answer = (entry?.a || '').toLowerCase();
    const hits = (KEYWORDS[s.id] || []).filter((k) => answer.includes(k)).length;
    const depth = answer.length > 350 ? 2 : answer.length > 150 ? 1 : 0;
    const level = answer.length < 20 ? 0 : Math.min(5, 1 + Math.min(hits, 3) + depth);
    const demonstrated = hits >= 2 && answer.length >= 150;
    return {
      id: s.id,
      level,
      demonstrated,
      evidence: demonstrated
        ? `Covered ${hits} key concepts with a detailed answer.`
        : `Covered ${hits} key concept${hits === 1 ? '' : 's'}; a more detailed answer would raise this.`,
    };
  });
  return { summary: 'Scored against the role rubric using key concepts and answer detail. A reviewer confirms the result.', skills };
}