// Run after npm run build with node --test scripts/test-credential-schema.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const app = join('.next', 'server', 'app');
const sitemap = readFileSync(join(app, 'sitemap.xml.body'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const documents = [
  ['2016-10-08', 'diploma', 'October 8, 2016'],
  ['2016-09-17', 'diploma', 'September 17, 2016'],
  ['2016-03-08', 'certificate', 'March 8, 2016'],
  ['2016-04-21', 'certificate', 'April 21, 2016'],
  ['2016-04-14', 'certificate', 'April 14, 2016'],
  ['2016-04-19', 'certificate', 'April 19, 2016'],
];

function readPage(path) {
  const html = readFileSync(join(app, path === '/' ? 'index.html' : path.slice(1) + '.html'), 'utf8');
  const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap(([, body]) => {
      const data = JSON.parse(body);
      return data['@graph'] ?? [data];
    });
  return { nodes, html };
}

test('all sitemap pages publish the correct credential dates and categories', () => {
  assert.ok(paths.includes('/') && paths.includes('/meet-jason'));
  for (const path of paths) {
    const { nodes } = readPage(path);
    const founder = nodes.find((n) => n['@type'] === 'MedicalBusiness')?.founder;
    assert.deepEqual(
      founder?.hasCredential.map((c) => [c.dateCreated, c.credentialCategory]).sort(),
      documents.map(([date, category]) => [date, category]).sort(),
      path,
    );
  }
});

test('profile matches the founder and keeps the printed dates visible', () => {
  const { nodes, html } = readPage('/meet-jason');
  const person = nodes.find((n) => n['@type'] === 'Person');
  const founder = nodes.find((n) => n['@type'] === 'MedicalBusiness').founder;
  assert.equal(person['@id'], founder['@id']);
  assert.deepEqual(person.hasCredential, founder.hasCredential);
  const text = html.replace(/<script\b[^>]*>.*?<\/script>/gs, '').replace(/<[^>]+>/g, '');
  for (const [, , label] of documents) assert.ok(text.includes(label), label);
});
