// Shared cookie-consent contract between the banner
// (components/CookieConsent.jsx) and anything optional that must not
// load before the visitor chooses (components/AdSenseLoader.jsx).
//
// Version 2 (Jan 1, 2027): the v1 banner told visitors there were "no
// advertising trackers right now" while the Google AdSense loader ran
// unconditionally in app/layout.js. A v1 "accept all" was therefore
// never informed consent for AdSense, so v1 records are ignored
// entirely: the banner asks again, and AdSense stays unloaded until a
// v2 choice with marketing: true exists.
export const CONSENT_KEY = 'kay_cookie_consent';
export const CONSENT_VERSION = 2;
export const CONSENT_EVENT = 'kay-cookie-consent';

// Parse a stored consent record. Returns null for missing, malformed,
// or pre-v2 records — callers must treat null as "no choice yet".
export function parseConsent(raw) {
  if (!raw) return null;
  try {
    const c = JSON.parse(raw);
    if (!c || c.v !== CONSENT_VERSION) return null;
    return {
      necessary: true,
      analytics: c.analytics === true,
      marketing: c.marketing === true,
      ts: typeof c.ts === 'number' ? c.ts : null,
    };
  } catch {
    return null;
  }
}

export function hasMarketingConsent(raw) {
  return parseConsent(raw)?.marketing === true;
}
