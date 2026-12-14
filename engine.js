// SkillBridge engine: pure, deterministic, no network. Used by the UI and the tests.
export const SKILLS = {
  python: { h: 12, k: ['python', 'pandas', 'numpy', 'jupyter'], t: 'Finish a Python fundamentals course and solve 20 practice problems', o: 'Write scripts with functions, loops and file I/O' },
  sql: { h: 8, k: ['sql', 'mysql', 'postgres', 'sqlite'], t: 'Practise joins, GROUP BY and window functions on a sample database', o: 'Answer business questions with 10 queries' },
  statistics: { h: 10, k: ['statistic', 'hypothesis', 'regression', 'probability'], t: 'Study distributions, hypothesis tests and confidence intervals', o: 'Explain a p-value and run an A/B test analysis' },
  pandas: { h: 8, k: ['pandas', 'dataframe'], t: 'Clean and reshape a messy CSV with pandas', o: 'A reproducible notebook that cleans a real dataset' },
  'data visualization': { h: 6, k: ['visuali', 'matplotlib', 'tableau', 'power bi', 'dashboard', 'streamlit'], t: 'Build a 3-chart dashboard that tells one story', o: 'A shareable dashboard with a clear takeaway' },
  'machine learning': { h: 14, k: ['machine learning', 'scikit', 'sklearn', 'classification', 'model training', 'ml '], t: 'Train, validate and compare 3 models on a tabular dataset', o: 'A documented model with a train/test evaluation' },
  'deep learning': { h: 14, k: ['deep learning', 'pytorch', 'tensorflow', 'neural', 'cnn', 'teachable machine'], t: 'Build and train a small neural network in PyTorch', o: 'An image or text classifier with a learning curve' },
  mlops: { h: 8, k: ['mlops', 'docker', 'model deployment', 'monitoring'], t: 'Package a model behind an API and add basic monitoring', o: 'A containerised model service that runs locally' },
  git: { h: 3, k: ['git', 'version control'], t: 'Learn branching, merging and pull-request workflow locally', o: 'Confident team workflow' },
  'html/css': { h: 8, k: ['html', 'css', 'tailwind', 'responsive'], t: 'Rebuild two real landing pages with semantic HTML and flex/grid', o: 'Responsive pages that pass a keyboard check' },
  javascript: { h: 12, k: ['javascript', 'js ', 'node', 'dom'], t: 'Build 3 DOM-driven mini apps (todo, quiz, weather)', o: 'Comfort with async code and events' },
  react: { h: 12, k: ['react', 'jsx', 'next.js'], t: 'Build a multi-page React app with state and routing', o: 'A deployed-quality component-based app' },
  typescript: { h: 6, k: ['typescript', 'tsx'], t: 'Convert one JavaScript project to TypeScript', o: 'Typed props, models and API results' },
  apis: { h: 8, k: ['api', 'rest', 'flask', 'fastapi', 'express'], t: 'Design and build a small REST API with validation', o: 'A documented API with 5 endpoints' },
  databases: { h: 8, k: ['database', 'postgres', 'mongodb', 'mysql', 'schema'], t: 'Model a schema, add indexes, and write migrations', o: 'A normalised schema for a real app' },
  'system design': { h: 8, k: ['system design', 'architecture', 'scalab'], t: 'Sketch architectures for 3 common apps and explain trade-offs', o: 'A one-page design doc' },
  'product thinking': { h: 8, k: ['product', 'roadmap', 'prioriti', 'mvp', 'ui/ux', 'figma'], t: 'Write a PRD with problem, users, metrics and MVP scope', o: 'A one-page PRD you can present' },
  'user research': { h: 6, k: ['user research', 'interview', 'survey', 'persona', 'usability'], t: 'Interview 5 users and synthesise findings into insights', o: 'An insight summary with 3 evidence-backed needs' },
  communication: { h: 4, k: ['communicat', 'present', 'writing', 'stakeholder', 'team lead'], t: 'Record a 5-minute project walkthrough and refine it', o: 'A clear, structured project pitch' },
  'prompt engineering': { h: 5, k: ['prompt', 'llm', 'genai', 'generative'], t: 'Design and evaluate prompts for 3 tasks with a test set', o: 'A prompt library with measured quality' },
};
const w = (o) => Object.entries(o).map(([skill, wt]) => ({ skill, w: wt }));
export const ROLES = {
  'Data Analyst': { blurb: 'Turns data into decisions with SQL, stats and dashboards.', skills: w({ sql: 3, statistics: 3, 'data visualization': 3, python: 2, pandas: 2, communication: 2 }) },
  'ML Engineer': { blurb: 'Builds, evaluates and ships machine learning models.', skills: w({ python: 3, 'machine learning': 3, statistics: 2, 'deep learning': 2, pandas: 2, mlops: 2, git: 1, apis: 1 }) },
  'Frontend Developer': { blurb: 'Builds fast, accessible user interfaces.', skills: w({ 'html/css': 3, javascript: 3, react: 3, typescript: 2, git: 2, apis: 2 }) },
  'Backend Developer': { blurb: 'Designs APIs, data stores and reliable services.', skills: w({ apis: 3, databases: 3, python: 2, sql: 2, git: 2, 'system design': 2 }) },
  'AI Product Manager': { blurb: 'Defines what AI features to build and proves they work.', skills: w({ 'product thinking': 3, 'user research': 3, communication: 3, 'prompt engineering': 2, 'machine learning': 1, 'data visualization': 1, sql: 1, statistics: 1 }) },
};
export const PRESETS = [
  { name: 'Aisha - AI undergrad', level: 'Undergraduate (year 3)', target: 'pick', skills: 'Python, pandas, basic SQL, Jupyter', notes: 'Built a Streamlit churn dashboard and a GenAI resume assistant using prompt engineering. Led a 4-person team for a class project and presented findings.', hours: 8 },
  { name: 'Rahul - BCA web learner', level: 'Undergraduate (year 2)', target: 'Frontend Developer', skills: 'HTML, CSS, JavaScript, Git', notes: 'Made a responsive portfolio site and a todo app with the DOM. Curious about React.', hours: 10 },
  { name: 'Meera - career switcher', level: 'Postgraduate / career switcher', target: 'AI Product Manager', skills: 'Communication, Excel, presentation', notes: 'Ran customer surveys and user interviews at a retail job. Wrote weekly stakeholder updates.', hours: 6 },
];
export const LEVELS = ['High school', 'Undergraduate (year 1)', 'Undergraduate (year 2)', 'Undergraduate (year 3)', 'Undergraduate (year 4)', 'Postgraduate / career switcher'];

export const detect = (text) => {
  const t = ' ' + String(text || '').toLowerCase() + ' ';
  return new Set(Object.keys(SKILLS).filter((s) => SKILLS[s].k.some((k) => t.includes(k)) || t.includes(s)));
};

export function scoreRole(role, have, partial) {
  const all = ROLES[role].skills.map(({ skill, w: wt }) => ({ skill, w: wt, credit: have.has(skill) ? 1 : partial.has(skill) ? 0.5 : 0 }));
  const total = all.reduce((a, s) => a + s.w, 0);
  const score = Math.round((all.reduce((a, s) => a + s.w * s.credit, 0) / total) * 100);
  const matched = all.filter((s) => s.credit === 1), part = all.filter((s) => s.credit === 0.5), missing = all.filter((s) => s.credit === 0).sort((a, b) => b.w - a.w);
  const top = missing[0];
  const why = `${matched.length}/${all.length} core skills confirmed, ${part.length} only evidenced in projects (half credit).` + (top ? ` Biggest gap: ${top.skill} (weight ${top.w}).` : ' No gaps left.');
  return { role, score, all, matched, partial: part, missing, why };
}

export function analyze(p) {
  const have = detect(p.skills);
  const partial = new Set([...detect(p.notes)].filter((s) => !have.has(s)));
  const ranked = Object.keys(ROLES).map((r) => scoreRole(r, have, partial)).sort((a, b) => b.score - a.score || a.role.localeCompare(b.role));
  return { have, partial, ranked, byRole: Object.fromEntries(ranked.map((r) => [r.role, r])) };
}

export function buildRoadmap(rr, hours) {
  const cap = Math.max(1, Number(hours) || 1);
  const items = [...rr.missing.map((s) => ({ ...s, h: SKILLS[s.skill].h })), ...rr.partial.map((s) => ({ ...s, h: Math.ceil(SKILLS[s.skill].h / 2) }))];
  const weeks = []; let wk = { n: 1, left: cap, tasks: [] };
  for (const it of items) {
    let rem = it.h; const parts = Math.ceil(it.h / cap); let i = 0;
    while (rem > 0) {
      if (wk.left === 0) { weeks.push(wk); wk = { n: wk.n + 1, left: cap, tasks: [] }; }
      const take = Math.min(rem, wk.left); i++;
      const S = SKILLS[it.skill];
      wk.tasks.push({ id: `${it.skill}#${i}`, skill: it.skill, hours: take, text: parts > 1 ? `${S.t} (part ${i}/${parts})` : S.t, outcome: i === parts ? S.o : 'Progress toward: ' + S.o });
      rem -= take; wk.left -= take;
    }
  }
  if (wk.tasks.length) weeks.push(wk);
  return weeks.map(({ n, tasks }) => ({ n, tasks, hours: tasks.reduce((a, t) => a + t.hours, 0) }));
}

export const completedSkills = (weeks, done) => {
  const by = {};
  weeks.forEach((wk) => wk.tasks.forEach((t) => { (by[t.skill] ||= []).push(done.has(t.id)); }));
  return new Set(Object.keys(by).filter((s) => by[s].every(Boolean)));
};
export function readiness(rr, weeks, done) {
  const fin = completedSkills(weeks, done);
  const total = rr.all.reduce((a, s) => a + s.w, 0);
  return Math.round((rr.all.reduce((a, s) => a + s.w * (fin.has(s.skill) ? 1 : s.credit), 0) / total) * 100);
}

const STRONG = /^(built|designed|developed|led|created|implemented|analy[sz]ed|improved|reduced|increased|launched|automated|trained|deployed|wrote|presented|optimi[sz]ed|conducted|delivered)\b/i;
const WEAK = /(responsible for|worked on|helped|various|assisted|involved in|participated)/i;
export function analyzeResume(text, role) {
  const lines = String(text || '').split('\n').map((l) => l.replace(/^[\s\-*\u2022]+/, '').trim()).filter(Boolean);
  const rows = lines.map((l) => {
    const words = l.split(/\s+/).length, issues = [];
    if (!STRONG.test(l)) issues.push('Start with a strong action verb');
    if (WEAK.test(l)) issues.push('Replace vague phrasing with what you did');
    if (!/\d/.test(l)) issues.push('Add a number (users, %, time saved, size)');
    if (words < 8) issues.push('Too short: add tool and outcome');
    if (words > 28) issues.push('Too long: split into two bullets');
    return { line: l, issues, hasNum: /\d/.test(l), strong: STRONG.test(l) && !WEAK.test(l) && words >= 8 && words <= 28 };
  });
  const n = rows.length || 1;
  const clarity = Math.round((rows.filter((r) => r.strong).length / n) * 100);
  const impact = Math.round((rows.filter((r) => r.hasNum).length / n) * 100);
  const found = detect(text), need = ROLES[role].skills;
  const alignment = Math.round((need.filter((s) => found.has(s.skill)).reduce((a, s) => a + s.w, 0) / need.reduce((a, s) => a + s.w, 0)) * 100);
  const missing = need.filter((s) => !found.has(s.skill)).sort((a, b) => b.w - a.w).slice(0, 3).map((s) => s.skill);
  return { rows, clarity, impact, alignment, missing, overall: Math.round((clarity + impact + alignment) / 3) };
}
export const mockRewrite = (l) => {
  let s = l.replace(WEAK, 'Built').replace(/^./, (c) => c.toUpperCase());
  if (!STRONG.test(s)) s = 'Built ' + s.charAt(0).toLowerCase() + s.slice(1);
  return /\d/.test(s) ? s : s.replace(/\.?$/, ', reaching [N users / X% improvement].');
};

export const QUESTIONS = {
  'Data Analyst': [{ q: 'Walk me through how you would find why weekly sales dropped.', kw: ['data', 'sql', 'segment', 'compare', 'metric', 'hypothesis'] }, { q: 'How do you explain a statistical result to a non-technical manager?', kw: ['simple', 'chart', 'impact', 'confidence', 'audience', 'decision'] }, { q: 'Describe how you clean a messy dataset.', kw: ['missing', 'duplicate', 'outlier', 'validate', 'pandas', 'type'] }],
  'ML Engineer': [{ q: 'How do you know your model is not overfitting?', kw: ['validation', 'train', 'test', 'cross', 'regulariz', 'metric'] }, { q: 'Describe how you would deploy a model for real-time predictions.', kw: ['api', 'latency', 'monitor', 'docker', 'version', 'drift'] }, { q: 'Pick a metric for an imbalanced classification problem and defend it.', kw: ['precision', 'recall', 'f1', 'imbalance', 'threshold', 'auc'] }],
  'Frontend Developer': [{ q: 'How do you make a page accessible and responsive?', kw: ['semantic', 'aria', 'keyboard', 'contrast', 'media', 'grid'] }, { q: 'Explain state management in a React app you built.', kw: ['state', 'props', 'hook', 'context', 'render', 'component'] }, { q: 'A page loads slowly. What do you check?', kw: ['bundle', 'image', 'lazy', 'cache', 'network', 'lighthouse'] }],
  'Backend Developer': [{ q: 'Design an API for a todo app with users.', kw: ['endpoint', 'auth', 'validation', 'status', 'schema', 'rest'] }, { q: 'How do you speed up a slow database query?', kw: ['index', 'explain', 'join', 'cache', 'query', 'schema'] }, { q: 'How would your service handle 10x traffic?', kw: ['scale', 'cache', 'queue', 'load', 'database', 'stateless'] }],
  'AI Product Manager': [{ q: 'How would you decide whether an AI feature is worth building?', kw: ['user', 'problem', 'metric', 'feasib', 'cost', 'risk'] }, { q: 'Users distrust an AI recommendation. What do you do?', kw: ['explain', 'transparen', 'feedback', 'control', 'test', 'trust'] }, { q: 'Define success metrics for a resume-assistant product.', kw: ['activation', 'retention', 'quality', 'metric', 'baseline', 'north star'] }],
};
export function scoreAnswer(answer, qObj) {
  const a = String(answer || '').toLowerCase(), words = a.split(/\s+/).filter(Boolean).length;
  const hit = qObj.kw.filter((k) => a.includes(k));
  const relevance = Math.min(4, Math.round((hit.length / 4) * 4));
  const cues = ['situation', 'task', 'action', 'result', 'first', 'then', 'because', 'outcome', 'so that'].filter((c) => a.includes(c)).length;
  const structure = words < 25 ? 0 : Math.min(3, Math.ceil(cues / 2));
  const specificity = (/\d/.test(a) ? 2 : 0) + (words >= 60 ? 1 : 0);
  const tips = [];
  if (relevance < 3) tips.push(`Cover more of: ${qObj.kw.filter((k) => !hit.includes(k)).slice(0, 3).join(', ')}`);
  if (structure < 2) tips.push('Structure it: situation, action, result (use words like first, then, because)');
  if (specificity < 2) tips.push('Add a concrete number or a project example (aim for 60+ words)');
  return { relevance, structure, specificity, total: relevance + structure + specificity, hit, tips };
}
