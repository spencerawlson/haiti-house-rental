// Compliance basics (Jan 2027): Law 25 privacy copy, terms page,
// 14+ age gate + terms acceptance at public signup (server-enforced),
// and opt-in external notifications with STOP wording. Draft legal
// copy — these tests pin the mechanics and the ht/fr/en coverage, not
// legal sufficiency.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PRIVACY, TERMS, LEGAL_VERSION } from '../lib/legal-content.js';
import { getDict } from '../lib/dictionaries.js';
import { BASE, ADMIN_PASSWORD, client, sha, uniq } from './helpers.mjs';

const skip = !ADMIN_PASSWORD && 'needs ADMIN_PASSWORD';
const run = uniq();
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

test('privacy and terms exist in ht/fr/en with Law 25, 14+, COPPA, STOP', () => {
  for (const locale of ['ht', 'fr', 'en']) {
    for (const doc of [PRIVACY[locale], TERMS[locale]]) {
      assert.ok(doc.title && doc.intro && doc.sections.length >= 7, `${locale} sections`);
      for (const s of doc.sections) assert.ok(s.h && s.items.length >= 1, `${locale} ${s.h}`);
    }
    const privacyText = JSON.stringify(PRIVACY[locale]);
    assert.match(privacyText, /Lwa 25|Loi 25|Law 25/, `${locale} Law 25`);
    assert.match(privacyText, /COPPA/, `${locale} COPPA`);
    assert.match(privacyText, /STOP/, `${locale} STOP`);
    assert.match(privacyText, /14/, `${locale} 14+`);
    assert.match(JSON.stringify(TERMS[locale]), /14/, `${locale} terms 14+`);
    const t = getDict(locale);
    for (const key of ['terms', 'ageConfirm14', 'ageRequired', 'termsAgree', 'termsRequired',
      'notifyConsentLabel', 'notifyConsentHelp', 'externalNotifications', 'notifyStopLine']) {
      assert.ok(t[key], `${locale}.${key}`);
    }
    assert.match(t.notifyStopLine, /STOP/);
  }
  assert.match(LEGAL_VERSION, /^\d{4}-\d{2}-\d{2}$/);
});

test('terms page, footer/account links, signup checkboxes, notify gate are wired', () => {
  assert.match(read('../app/[locale]/terms/page.js'), /TERMS/);
  assert.match(read('../app/[locale]/privacy/page.js'), /PRIVACY/);
  assert.match(read('../app/page.js'), /\/terms/);
  assert.match(read('../app/sitemap.js'), /\/terms/);
  for (const page of ['../app/[locale]/signup/page.js', '../app/[locale]/tenant-signup/page.js']) {
    const src = read(page);
    assert.match(src, /ageConfirm14/, page);
    assert.match(src, /termsAgree/, page);
    assert.match(src, /notifyConsentLabel/, page);
    assert.match(src, /\/terms/, page);
    assert.match(src, /\/privacy/, page);
  }
  assert.match(read('../app/[locale]/account/page.js'), /notify-consent/);
  const notify = read('../lib/notify-server.js');
  assert.match(notify, /notify_consent !== true/);
  assert.match(notify, /notifyStopLine/);
  const route = read('../app/api/accounts/route.js');
  assert.match(route, /age_confirmation_required/);
  assert.match(route, /terms_acceptance_required/);
});

test('signup without 14+ confirmation or terms is refused; with both it records consent', { skip }, async () => {
  const base = { name: 'Cora Compliance', passwordHash: sha('pw-c'), phone: '+509 3000 0009', role: 'tenant' };
  const noAge = await client()('/api/accounts', {
    method: 'POST',
    body: { ...base, username: `cnoage_${run}`, termsAccepted: true },
  });
  assert.equal(noAge.status, 400);
  assert.equal(noAge.data.error, 'age_confirmation_required');

  const noTerms = await client()('/api/accounts', {
    method: 'POST',
    body: { ...base, username: `cnoterms_${run}`, ageConfirmed: true },
  });
  assert.equal(noTerms.status, 400);
  assert.equal(noTerms.data.error, 'terms_acceptance_required');

  const as = client();
  const ok = await as('/api/accounts', {
    method: 'POST',
    body: { ...base, username: `cok_${run}`, ageConfirmed: true, termsAccepted: true },
  });
  assert.equal(ok.status, 200, JSON.stringify(ok.data));
  assert.ok(ok.data.account.ageAttestedAt > 0, 'age attestation recorded');
  assert.ok(ok.data.account.termsAcceptedAt > 0, 'terms acceptance recorded');
  // Notification consent is opt-in: absent means off.
  assert.equal(ok.data.account.notifyConsent, false);

  // Opt in, then back out (the STOP equivalent) from the account API.
  const on = await as('/api/accounts/notify-consent', { method: 'POST', body: { consent: true } });
  assert.equal(on.status, 200);
  assert.equal((await as('/api/accounts/me')).data.account.notifyConsent, true);
  const off = await as('/api/accounts/notify-consent', { method: 'POST', body: { consent: false } });
  assert.equal(off.status, 200);
  assert.equal((await as('/api/accounts/me')).data.account.notifyConsent, false);
  // Signed-out and malformed calls are refused.
  assert.equal((await client()('/api/accounts/notify-consent', { method: 'POST', body: { consent: true } })).status, 401);
  assert.equal((await as('/api/accounts/notify-consent', { method: 'POST', body: { consent: 'yes' } })).status, 400);
});

test('privacy and terms pages serve in ht/fr/en', { skip }, async () => {
  for (const locale of ['ht', 'fr', 'en']) {
    for (const page of ['privacy', 'terms']) {
      const res = await fetch(`${BASE}/${locale}/${page}`);
      assert.equal(res.status, 200, `${locale}/${page}`);
      const html = await res.text();
      assert.ok(html.includes(LEGAL_VERSION), `${locale}/${page} version`);
      assert.match(html, /14/, `${locale}/${page} 14+`);
    }
    const privacy = await (await fetch(`${BASE}/${locale}/privacy`)).text();
    assert.match(privacy, /STOP/, `${locale} privacy STOP`);
    assert.ok(privacy.includes(`/${locale}/terms`), `${locale} privacy links terms`);
  }
});
