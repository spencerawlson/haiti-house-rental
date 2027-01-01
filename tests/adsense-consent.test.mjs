import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseConsent, hasMarketingConsent, CONSENT_VERSION } from '../lib/cookie-consent.js';

const rec = (o) => JSON.stringify({ v: CONSENT_VERSION, necessary: true, ts: 1, ...o });

test('marketing consent only from a current-version accepting record', () => {
  assert.equal(hasMarketingConsent(rec({ marketing: true })), true);
  assert.equal(hasMarketingConsent(rec({ marketing: false })), false);
  assert.equal(hasMarketingConsent(rec({})), false);
  assert.equal(hasMarketingConsent(null), false);
  assert.equal(hasMarketingConsent('not json'), false);
});

test('pre-v2 records are not informed AdSense consent and are ignored', () => {
  // v1 banner said "no advertising trackers" while AdSense ran anyway.
  const v1 = JSON.stringify({ necessary: true, analytics: true, marketing: true, ts: 1 });
  assert.equal(parseConsent(v1), null);
  assert.equal(hasMarketingConsent(v1), false);
});

test('layout serves no AdSense script; loader is consent-gated', () => {
  const layout = readFileSync(new URL('../app/layout.js', import.meta.url), 'utf8');
  assert.doesNotMatch(layout, /googlesyndication/);
  assert.match(layout, /<AdSenseLoader \/>/);
  const loader = readFileSync(new URL('../components/AdSenseLoader.jsx', import.meta.url), 'utf8');
  assert.match(loader, /hasMarketingConsent/);
  assert.match(loader, /ca-pub-7457789518091238/);
});

test('banner copy names AdSense in ht/fr/en, no "no trackers" claim', () => {
  const banner = readFileSync(new URL('../components/CookieConsent.jsx', import.meta.url), 'utf8');
  assert.equal((banner.match(/Google AdSense/g) || []).length, 3);
  assert.doesNotMatch(banner, /Pa gen okenn tracker|Aucun traqueur|No advertising trackers/);
});
