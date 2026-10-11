import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeHtml, normalizeUrl } from './seo-crawler.mjs';

test('normalizeUrl removes fragments and tracking parameters and normalizes trailing slash', () => {
  const url = normalizeUrl('/architects/abc/?utm_source=newsletter#bio', 'https://example.test');
  assert.equal(url.href, 'https://example.test/architects/abc');
});

test('normalizeUrl rejects non-http schemes and malformed URLs', () => {
  assert.equal(normalizeUrl('javascript:alert(1)', 'https://example.test'), null);
  assert.equal(normalizeUrl('http://[invalid', 'https://example.test'), null);
});

test('analyzeHtml reports missing metadata, headings, canonical, and image alt text', () => {
  const result = analyzeHtml('<html><head></head><body><img src="/a.jpg"><a href="/about">About</a></body></html>', 'https://example.test/');
  const codes = result.issues.map((issue) => issue.code);
  assert.ok(codes.includes('missing_title'));
  assert.ok(codes.includes('missing_description'));
  assert.ok(codes.includes('missing_canonical'));
  assert.ok(codes.includes('missing_h1'));
  assert.ok(codes.includes('images_missing_alt'));
  assert.deepEqual(result.links, ['/about']);
});

test('analyzeHtml parses valid metadata and flags noindex', () => {
  const html = '<html><head><title>Architect Directory</title><meta name="description" content="Find architects in Kanpur."><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://example.test/architects"></head><body><h1>Architects</h1><img alt="Building" src="/building.jpg"></body></html>';
  const result = analyzeHtml(html, 'https://example.test/architects');
  assert.equal(result.title, 'Architect Directory');
  assert.equal(result.description, 'Find architects in Kanpur.');
  assert.equal(result.canonical, 'https://example.test/architects');
  assert.equal(result.h1Count, 1);
  assert.equal(result.imagesMissingAlt, 0);
  assert.ok(result.issues.some((issue) => issue.code === 'noindex'));
  assert.ok(!result.issues.some((issue) => issue.code === 'missing_title'));
});
