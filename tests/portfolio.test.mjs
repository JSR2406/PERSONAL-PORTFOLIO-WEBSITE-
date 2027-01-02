import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { projects, contactDraft, galleryUrl } from '../src/data/portfolio.mjs';

const audited = new Set(JSON.parse(readFileSync(new URL('public-sources.json', import.meta.url), 'utf8')));
test('catalog unique and only reviewed public source URLs', () => {
  assert.equal(new Set(projects.map(p => p.dataProject)).size, projects.length);
  const links = projects.flatMap(p => p.github ? [p.github] : []);
  assert.equal(new Set(links).size, links.length);
  assert.deepEqual(new Set(links), audited);
  for (const p of projects) {
    assert.ok(p.title && p.description && p.tags.length && p.status);
    if (p.status.startsWith('Private')) assert.equal(p.github, undefined);
  }
  assert.equal(galleryUrl, 'https://jsr-s-achievement-gallery.vercel.app/');
});
test('email draft encodes user-controlled values without additional mail headers', () => {
  const uri = contactDraft('Test & ?bcc=bad@example.test', 'example@example.test', 'hello\r\nnew line & bcc=fake@example.test');
  const u = new URL(uri);
  assert.equal(u.protocol, 'mailto:');
  assert.equal(u.pathname, 'janmejay24.official@gmail.com');
  assert.deepEqual([...u.searchParams.keys()].sort(), ['body','subject']);
  assert.match(u.searchParams.get('body'), /Test & \?bcc=/);
  assert.match(u.searchParams.get('body'), /new line & bcc=/);
});
test('no fake send confirmation or unverified personal documents', () => {
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(app, /Message Sent!|docs\.google\.com|drive\.google\.com|Current CGPA: 9\.66/);
  assert.match(app, /Nothing has been sent/);
  assert.match(app, /legacy-mobile-nav/);
});

test('VentureOS runtime and SkillsBridge evidence are represented accurately', () => {
  const venture = projects.find(p => p.dataProject === 'ventureos');
  const skills = projects.find(p => p.dataProject === 'skills-bridge');
  assert.match(venture.description, /50 programme records/);
  assert.ok(venture.tags.includes('PostgreSQL') && venture.tags.includes('LSA'));
  assert.equal(venture.github, undefined);
  assert.match(skills.description, /2nd position at DevFusion, IIT Bombay/);
});
