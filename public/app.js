import * as E from './engine.js';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const VIEWS = { profile: 'Profile & Career Fit', roadmap: 'Learning Roadmap', resume: 'Resume Studio', interview: 'Interview Practice', system: 'System & Methodology' };
const S = { view: 'profile', p: { ...E.PRESETS[0] }, a: null, role: null, weeks: [], done: new Set(), filter: 'all', rtext: '', rres: null, qi: 0, ans: '', fb: null, mock: false, preset: 0 };
const rr = () => S.a.byRole[S.role];
const bar = (v) => `<div class="bar" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><i style="width:${v}%"></i></div>`;
const chips = (arr, c = '') => arr.map((s) => `<span class="chip ${c}">${esc(s.skill || s)}${s.w ? ' · w' + s.w : ''}</span>`).join('') || '<em>none</em>';

function run() {
  S.a = E.analyze(S.p);
  S.role = S.p.target !== 'pick' && S.a.byRole[S.p.target] ? S.p.target : S.a.ranked[0].role;
  S.weeks = E.buildRoadmap(rr(), S.p.hours); S.done = new Set(); S.rres = null; S.fb = null; S.qi = 0; S.ans = '';
}
function read() {
  const g = (id) => $('#' + id)?.value;
  if ($('#f-skills')) S.p = { ...S.p, level: g('f-level'), target: g('f-target'), skills: g('f-skills'), notes: g('f-notes'), hours: Math.min(60, Math.max(1, Number(g('f-hours')) || 1)) };
}
const views = {
  profile() {
    const p = S.p, a = S.a, r = rr();
    return `<h2>Profile & Career Fit</h2><p class="sub">Pick a sample learner or enter your own details, then analyze.</p>
    <div class="row">${E.PRESETS.map((x, i) => `<button class="g" data-act="preset" data-i="${i}" aria-pressed="${S.preset === i}">${esc(x.name)}</button>`).join('')}<button class="g" data-act="blank" aria-pressed="${S.preset === -1}">Custom (blank)</button></div>
    <div class="card"><div class="grid"><div><label for="f-level">Education / level</label><select id="f-level">${E.LEVELS.map((l) => `<option ${l === p.level ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <label for="f-target">Target role</label><select id="f-target"><option value="pick" ${p.target === 'pick' ? 'selected' : ''}>Help me pick</option>${Object.keys(E.ROLES).map((x) => `<option ${x === p.target ? 'selected' : ''}>${x}</option>`).join('')}</select>
    <label for="f-hours">Weekly study hours</label><input id="f-hours" type="number" min="1" max="60" value="${p.hours}"></div>
    <div><label for="f-skills">Existing skills (comma separated)</label><input id="f-skills" value="${esc(p.skills)}"><label for="f-notes">Projects / experience notes</label><textarea id="f-notes">${esc(p.notes)}</textarea></div></div>
    <div class="row"><button class="b" data-act="analyze">Analyze my profile</button></div></div>
    <div class="grid"><div class="card"><h3>Top recommended roles</h3>${a.ranked.map((x) => `<button class="role" data-act="role" data-r="${esc(x.role)}" aria-pressed="${x.role === S.role}"><b>${esc(x.role)}</b> <span style="float:right">${x.score}%</span>${bar(x.score)}<small>${esc(E.ROLES[x.role].blurb)}</small></button>`).join('')}</div>
    <div class="card"><h3>${esc(S.role)}: readiness</h3><div class="big">${r.score}%</div>${bar(r.score)}<p>${esc(r.why)}</p>
    <h3>Matched</h3>${chips(r.matched)}<h3>Shown in projects (half credit)</h3>${chips(r.partial, 'p')}<h3>Missing core skills</h3>${chips(r.missing, 'm')}
    <p><small>Score = sum(weight x credit) / sum(weights). Credit: 1 listed skill, 0.5 project evidence, 0 missing.</small></p>
    <button class="b" data-act="go" data-v="roadmap">Build my roadmap</button></div></div>`;
  },
  roadmap() {
    const r = rr(), now = E.readiness(r, S.weeks, S.done), all = S.weeks.flatMap((w) => w.tasks), n = S.done.size;
    const show = (t) => S.filter === 'all' || (S.filter === 'done') === S.done.has(t.id);
    return `<h2>Learning Roadmap: ${esc(S.role)}</h2><p class="sub">${all.length} tasks over ${S.weeks.length} week(s) at ${S.p.hours} h/week.</p>
    <div class="card"><div class="row"><div><b>Readiness</b><div class="big">${now}%</div></div><div style="flex:1;min-width:200px">${bar(now)}<small>Started at ${r.score}% · ${n}/${all.length} tasks done</small></div></div>
    <div class="row">${['all', 'open', 'done'].map((f) => `<button class="g" data-act="filter" data-f="${f}" aria-pressed="${S.filter === f}">${f}</button>`).join('')}<button class="g" data-act="reset">Reset progress</button></div></div>
    ${S.weeks.length ? S.weeks.map((w) => `<div class="card"><h3>Week ${w.n} <small>(${w.hours} h)</small></h3>${w.tasks.filter(show).map((t) => `<label class="task ${S.done.has(t.id) ? 'd' : ''}" style="font-weight:400"><input type="checkbox" data-act="check" data-id="${esc(t.id)}" ${S.done.has(t.id) ? 'checked' : ''}><span><b>${esc(t.skill)}</b> · ${t.hours} h<br>${esc(t.text)}<br><small>Outcome: ${esc(t.outcome)}</small></span></label>`).join('') || '<small>No tasks match this filter.</small>'}</div>`).join('') : '<div class="card">No gaps for this role. Choose another role in Profile & Career Fit.</div>'}`;
  },
  resume() {
    const x = S.rres;
    return `<h2>Resume Studio</h2><p class="sub">Paste bullets or a summary (one per line). Feedback is scored against ${esc(S.role)}.</p>
    <div class="card"><label for="rt">Resume text</label><textarea id="rt" style="min-height:140px" placeholder="Built a ...">${esc(S.rtext)}</textarea>
    <div class="row"><button class="b" data-act="rscan">Diagnose resume</button><button class="g" data-act="rsample">Load sample</button><button class="g" data-act="mock" aria-pressed="${S.mock}">Mock-LLM rewrites: ${S.mock ? 'on' : 'off'}</button></div></div>
    ${x ? `<div class="grid">${[['Overall', x.overall], ['Clarity', x.clarity], ['Impact', x.impact], ['Role alignment', x.alignment]].map(([l, v]) => `<div class="card"><h3>${l}</h3><div class="big" style="font-size:32px">${v}%</div>${bar(v)}</div>`).join('')}</div>
    <div class="card"><h3>Skill alignment</h3>${x.missing.length ? `Not shown yet (add only if true): ${chips(x.missing, 'm')}` : 'All top skills for this role are evidenced.'}</div>
    <div class="card"><h3>Line by line</h3><table><tr><th>Line</th><th>Feedback</th></tr>${x.rows.map((r) => `<tr><td>${esc(r.line)}</td><td>${r.issues.length ? r.issues.map(esc).join('; ') : 'Strong'}${S.mock && r.issues.length ? `<br><i>Suggested: ${esc(E.mockRewrite(r.line))}</i>` : ''}</td></tr>`).join('')}</table></div>` : '<div class="card">Paste some text and choose Diagnose resume.</div>'}`;
  },
  interview() {
    const qs = E.QUESTIONS[S.role], q = qs[S.qi], f = S.fb;
    return `<h2>Interview Practice</h2><p class="sub">Role: ${esc(S.role)}. Answers are scored on a 10-point rubric.</p>
    <div class="row">${Object.keys(E.ROLES).map((x) => `<button class="g" data-act="irole" data-r="${esc(x)}" aria-pressed="${x === S.role}">${esc(x)}</button>`).join('')}</div>
    <div class="card"><h3>Question ${S.qi + 1} of ${qs.length}</h3><p>${esc(q.q)}</p><label for="ans">Your answer</label><textarea id="ans" style="min-height:140px">${esc(S.ans)}</textarea>
    <div class="row"><button class="b" data-act="iscore">Score my answer</button><button class="g" data-act="inext">Next question</button></div></div>
    ${f ? `<div class="card"><h3>Score: ${f.total}/10</h3><table><tr><td>Relevance (0-4)</td><td>${f.relevance}</td><td>Hit: ${f.hit.map(esc).join(', ') || 'none'}</td></tr><tr><td>Structure (0-3)</td><td>${f.structure}</td><td>Situation, action, result flow</td></tr><tr><td>Specificity (0-3)</td><td>${f.specificity}</td><td>Numbers and examples</td></tr></table>${f.tips.length ? `<ul>${f.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p>Strong answer.</p>'}</div>` : ''}`;
  },
  system() {
    return `<h2>System & Methodology</h2><p class="sub">Everything runs locally. No network calls, no keys.</p>
    <div class="card"><h3>Data flow</h3><pre>Profile form / preset
  -> detect(): keyword catalog -> skills set (listed) + partial set (projects)
  -> scoreRole(): weighted coverage per role -> ranked roles + gaps
  -> buildRoadmap(): gaps x hours-per-skill, packed into weekly-hour buckets
  -> checkboxes -> readiness(): finished skills count as full credit
  -> analyzeResume() / scoreAnswer(): rule-based rubrics per selected role</pre></div>
    <div class="card"><h3>Logic</h3><ul><li>Readiness = 100 x sum(weight x credit) / sum(weight); credit 1 / 0.5 / 0.</li><li>Roadmap: missing skills first (by weight), then partial skills at half hours. Each week holds at most your weekly hours; big skills split across weeks. A skill counts as learned when all its parts are checked.</li><li>Resume: clarity (action verb, 8-28 words, no vague phrases), impact (has a number), alignment (role skills present).</li><li>Interview: relevance 4 + structure 3 + specificity 3.</li></ul></div>
    <div class="card"><h3>Role catalog (skill weight 1-3)</h3><table>${Object.entries(E.ROLES).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${v.skills.map((s) => `${esc(s.skill)} (${s.w})`).join(', ')}</td></tr>`).join('')}</table></div>
    <div class="card"><h3>Skill resource catalog</h3><table><tr><th>Skill</th><th>Hours</th><th>Task</th></tr>${Object.entries(E.SKILLS).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.h}</td><td>${esc(v.t)}</td></tr>`).join('')}</table></div>
    <div class="card"><h3>Integrations</h3><table><tr><td>Local scoring engine</td><td>Active (public/engine.js)</td></tr><tr><td>Mock-LLM rewrite</td><td>${S.mock ? 'On' : 'Off'} (template-based; toggle in Resume Studio)</td></tr><tr><td>Real LLM API</td><td>Not connected. Reserved via .env.example</td></tr><tr><td>Job-market data</td><td>Static sample catalog only</td></tr></table></div>`;
  },
};
const sample = 'Worked on a dashboard for the sales team\nBuilt a Python and pandas pipeline cleaning 50,000 rows, cutting prep time by 40%\nResponsible for helping with SQL reports';
function render() {
  $('#tabs').innerHTML = Object.entries(VIEWS).map(([k, v]) => `<button data-act="go" data-v="${k}" ${k === S.view ? 'aria-current="page"' : ''}>${v}</button>`).join('');
  $('#app').innerHTML = views[S.view](); window.scrollTo(0, 0);
}
function keep() { // snapshot text fields before any re-render
  read(); if ($('#rt')) S.rtext = $('#rt').value; if ($('#ans')) S.ans = $('#ans').value;
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]'); if (!el || el.type === 'checkbox') return;
  const d = el.dataset; keep();
  switch (d.act) {
    case 'go': S.view = d.v; break;
    case 'preset': S.preset = +d.i; S.p = { ...E.PRESETS[S.preset] }; run(); break;
    case 'blank': S.preset = -1; S.p = { name: 'Custom', level: E.LEVELS[0], target: 'pick', skills: '', notes: '', hours: 5 }; run(); break;
    case 'analyze': run(); break;
    case 'role': S.role = d.r; S.weeks = E.buildRoadmap(rr(), S.p.hours); S.done = new Set(); S.rres = null; S.qi = 0; S.fb = null; break;
    case 'filter': S.filter = d.f; break;
    case 'reset': S.done = new Set(); break;
    case 'rscan': S.rres = E.analyzeResume(S.rtext, S.role); break;
    case 'rsample': S.rtext = sample; S.rres = E.analyzeResume(sample, S.role); break;
    case 'mock': S.mock = !S.mock; break;
    case 'irole': S.role = d.r; S.weeks = E.buildRoadmap(rr(), S.p.hours); S.done = new Set(); S.qi = 0; S.fb = null; S.ans = ''; break;
    case 'iscore': S.fb = E.scoreAnswer(S.ans, E.QUESTIONS[S.role][S.qi]); break;
    case 'inext': S.qi = (S.qi + 1) % E.QUESTIONS[S.role].length; S.fb = null; S.ans = ''; break;
  }
  render();
});
document.addEventListener('change', (e) => {
  if (e.target.dataset.act !== 'check') return;
  e.target.checked ? S.done.add(e.target.dataset.id) : S.done.delete(e.target.dataset.id); render();
});
fetch('/api/config').then((r) => r.json()).then((c) => { if (c.mode === 'mock') { S.mock = true; render(); } }).catch(() => {});
run(); render();
