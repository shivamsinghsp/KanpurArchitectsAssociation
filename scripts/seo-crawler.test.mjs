import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeHtml, normalizeUrl } from './seo-crawler.mjs';

test('normalizes URLs and removes tracking fragments', () => {
  assert.equal(normalizeUrl('/architects/a/?utm_source=x#bio', 'https://example.test').href, 'https://example.test/architects/a');
});
test('rejects invalid and non-http URLs', () => {
  assert.equal(normalizeUrl('javascript:alert(1)', 'https://example.test'), null);
  assert.equal(normalizeUrl('http://[invalid', 'https://example.test'), null);
});
test('reports missing SEO essentials', () => {
  const result = analyzeHtml('<html><body><img src="/x"><a href="/about">About</a></body></html>', 'https://example.test/');
  const codes = result.issues.map(i => i.code);
  for (const code of ['missing_title', 'missing_description', 'missing_canonical', 'missing_h1', 'images_missing_alt']) assert.ok(codes.includes(code));
  assert.deepEqual(result.links, ['/about']);
});
test('parses metadata and detects noindex', () => {
  const html = '<title>Directory</title><meta name="description" content="Architects in Kanpur"><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://example.test/architects"><h1>Directory</h1><img alt="Building">';
  const result = analyzeHtml(html, 'https://example.test/architects');
  assert.equal(result.title, 'Directory');
  assert.equal(result.description, 'Architects in Kanpur');
  assert.equal(result.canonical, 'https://example.test/architects');
  assert.ok(result.issues.some(i => i.code === 'noindex'));
  assert.equal(result.imagesMissingAlt, 0);
});
