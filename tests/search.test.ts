import test from 'node:test';
import assert from 'node:assert/strict';
import { search } from '../lib/search.ts';
import { buildDocs } from '../lib/docs.ts';
import { PROJECTS, EXPERIENCES, SKILL_GROUPS, LANGS, UI, evidenceFor } from '../data/content.ts';

const en = buildDocs('en');
const id = buildDocs('id');
const top = (q: string, docs = en) => search(q, docs)[0]?.id;

test('finds the right evidence in English', () => {
  assert.equal(top('Have you used Laravel in a real job?'), 'ptdi');
  assert.equal(top('What is your thesis about?'), 'person-reidentification');
  assert.equal(top('What is your GPA?'), 'education');
  assert.equal(top('Any robotics?'), 'esp32-robot-chassis');
  assert.equal(top('Have you used OR-Tools?'), 'solveria-task-scheduler');
  assert.equal(top('Chart.js'), 'hydroponics-monitor');
  assert.equal(top('how can I contact you'), 'contact');
});

test('finds the right evidence in Indonesian', () => {
  assert.equal(top('Skripsinya tentang apa? skripsi', id), 'person-reidentification');
  assert.equal(top('Berapa IPK kamu?', id), 'education');
  assert.equal(top('Pernah magang di mana?', id), 'ptdi');
  assert.equal(top('hidroponik', id), 'hydroponics-monitor');
  assert.equal(top('aplikasi penjadwalan', id), 'solveria-task-scheduler');
  assert.match(top('Pernah memimpin tim?', id) ?? '', /^(hmif|inku|nasa)/);
});

test('a question in the other language still works', () => {
  assert.equal(top('skripsi', en), 'person-reidentification');
  assert.equal(top('internship', id), 'ptdi');
});

test('every suggested question returns an answer', () => {
  for (const lang of LANGS) {
    for (const q of UI[lang].ask.suggestions) assert.ok(search(q, buildDocs(lang)).length > 0, `${lang}: ${q}`);
  }
});

test('the opening question shows only the thesis', () => {
  for (const lang of LANGS) {
    assert.deepEqual(search(UI[lang].ask.suggestions[0], buildDocs(lang)).map((h) => h.id), ['person-reidentification'], lang);
  }
});

test('a broad AI question leads with the thesis', () => {
  assert.equal(top('What have you done with AI?'), 'person-reidentification');
  assert.equal(top('Sudah buat apa dengan AI?', id), 'person-reidentification');
});

test('unknown, empty and odd questions return nothing', () => {
  for (const q of ['', '   ', '???', 'blockchain', 'constructor', '🙂', 'what do you have']) {
    assert.deepEqual(search(q, en), [], q);
  }
});

test('answers are sentences that exist in the content', () => {
  for (const hit of search('python deep learning', en)) {
    assert.ok(en.find((d) => d.id === hit.id)?.sentences.includes(hit.sentence));
  }
});

test('content is complete in both languages', () => {
  const walk = (value: unknown, path: string) => {
    if (typeof value === 'string') return assert.ok(value.trim(), `empty text at ${path}`);
    if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
  };
  walk(PROJECTS, 'projects');
  walk(EXPERIENCES, 'experiences');
  walk(UI, 'ui');
  assert.equal(new Set(PROJECTS.map((p) => p.slug)).size, PROJECTS.length);
});

test('every listed skill has evidence', () => {
  for (const g of SKILL_GROUPS) for (const s of g.skills) assert.ok(evidenceFor(s).length > 0, s);
});
