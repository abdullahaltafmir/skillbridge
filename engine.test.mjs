import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../public/engine.js';

const A = E.analyze(E.PRESETS[0]);
test('scores are 0-100 and ranked descending', () => {
  const s = A.ranked.map((r) => r.score);
  assert.ok(s.every((x) => x >= 0 && x <= 100));
  assert.deepEqual(s, [...s].sort((a, b) => b - a));
});
test('aisha: python/pandas matched, ML engineer outranks frontend', () => {
  assert.ok(A.have.has('python') && A.have.has('pandas') && A.have.has('sql'));
  assert.ok(A.byRole['ML Engineer'].score > A.byRole['Frontend Developer'].score);
});
test('project notes give partial credit only', () => {
  assert.ok(A.partial.has('prompt engineering') && !A.have.has('prompt engineering'));
});
test('missing skills sorted by weight', () => {
  const m = A.byRole['Data Analyst'].missing.map((x) => x.w);
  assert.deepEqual(m, [...m].sort((a, b) => b - a));
});
test('roadmap never exceeds weekly hours and covers every gap', () => {
  const rr = A.byRole['ML Engineer'];
  for (const hrs of [3, 8, 20]) {
    const wk = E.buildRoadmap(rr, hrs);
    assert.ok(wk.every((x) => x.hours <= hrs && x.hours > 0));
    const sk = new Set(wk.flatMap((x) => x.tasks.map((t) => t.skill)));
    for (const s of [...rr.missing, ...rr.partial]) assert.ok(sk.has(s.skill));
  }
  assert.ok(E.buildRoadmap(rr, 3).length > E.buildRoadmap(rr, 20).length);
});
test('completing tasks raises readiness to 100 when all done', () => {
  const rr = A.byRole['Data Analyst'], wk = E.buildRoadmap(rr, 8), done = new Set();
  const base = E.readiness(rr, wk, done);
  assert.equal(base, rr.score);
  done.add(wk[0].tasks[0].id);
  assert.ok(E.readiness(rr, wk, done) >= base);
  wk.forEach((x) => x.tasks.forEach((t) => done.add(t.id)));
  assert.equal(E.readiness(rr, wk, done), 100);
});
test('resume: weak vague bullet scores below quantified strong bullet', () => {
  const weak = E.analyzeResume('Worked on various things', 'Data Analyst');
  const good = E.analyzeResume('Built a SQL and pandas dashboard used by 40 analysts, cutting reporting time by 30%', 'Data Analyst');
  assert.ok(good.overall > weak.overall && weak.rows[0].issues.length >= 2);
  assert.ok(/\[N users/.test(E.mockRewrite('Helped with reports')));
});
test('interview: rubric rewards specific structured answers', () => {
  const q = E.QUESTIONS['Data Analyst'][0];
  const low = E.scoreAnswer('I would look.', q);
  const high = E.scoreAnswer('First I check the metric by segment in SQL, then compare weeks and form a hypothesis because sales dropped 12% in one region. The result was a pricing bug found after 3 queries over two days, and I fixed the data pipeline so the team sees the metric daily without manual work.', q);
  assert.ok(high.total > low.total && high.total <= 10);
});
