'use client';

import { useEffect, useState } from 'react';
import { CONSENT_EVENT, CONSENT_KEY, CONSENT_VERSION, parseConsent } from '@/lib/cookie-consent';

// Cookie consent banner (R-04). Essential cookies (session, language)
// always run; Ventoryn analytics is first-party and cookieless. Google
// AdSense advertising is the optional tracker: it loads only when the
// visitor grants marketing consent here (components/AdSenseLoader.jsx
// reads the same record). Declining or ignoring this banner loads
// nothing from Google.
//
// Records are versioned (lib/cookie-consent.js): the v1 banner said
// "no advertising trackers" while AdSense ran unconditionally, so a
// v1 choice was never informed consent for AdSense — v1 records are
// ignored and the banner asks again.
//
// The banner renders on the server (visible by default) so it is in
// the HTML a crawler sees; after hydration it hides itself when a
// current-version choice is already stored.

const STRINGS = {
  ht: {
    text: 'Nou itilize cookie esansyèl (sesyon, lang). Piblisite Google AdSense chaje sèlman si ou aksepte maketing; si ou refize, li pa chaje ditou.',
    accept: 'Aksepte tout',
    decline: 'Refize',
    prefs: 'Preferans',
    save: 'Sere preferans',
    essential: 'Esansyèl (toujou aktive)',
    analytics: 'Analitik',
    marketing: 'Maketing',
    privacy: 'Règ sou vi prive',
  },
  fr: {
    text: 'Nous utilisons des cookies essentiels (session, langue). La publicité Google AdSense ne se charge que si vous acceptez le marketing ; si vous refusez, elle ne se charge pas du tout.',
    accept: 'Tout accepter',
    decline: 'Refuser',
    prefs: 'Préférences',
    save: 'Enregistrer mes préférences',
    essential: 'Essentiels (toujours actifs)',
    analytics: 'Analytique',
    marketing: 'Marketing',
    privacy: 'Politique de confidentialité',
  },
  en: {
    text: 'We use essential cookies (session, language). Google AdSense advertising loads only if you accept marketing; if you decline, it does not load at all.',
    accept: 'Accept all',
    decline: 'Decline',
    prefs: 'Preferences',
    save: 'Save preferences',
    essential: 'Essential (always on)',
    analytics: 'Analytics',
    marketing: 'Marketing',
    privacy: 'Privacy policy',
  },
};

export default function CookieConsent() {
  const [visible, setVisible] = useState(true);
  const [showPrefs, setShowPrefs] = useState(false);
  const [locale, setLocale] = useState('ht');
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      if (parseConsent(localStorage.getItem(CONSENT_KEY))) {
        setVisible(false);
        return;
      }
    } catch {}
    const m = document.cookie.match(/(?:^|; )kay_locale=(ht|fr|en)/);
    if (m) setLocale(m[1]);
  }, []);

  function save(choice) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: CONSENT_VERSION, necessary: true, analytics: choice.analytics, marketing: choice.marketing, ts: Date.now() }));
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {}
    setVisible(false);
  }

  if (!visible) return null;
  const t = STRINGS[locale] || STRINGS.ht;
  return (
    <section id="cookie-consent" data-testid="cookie-consent" className="cookie-banner" role="region" aria-label="Cookie consent">
      <p style={{ margin: 0 }}>{t.text} <a href={`/${locale}/privacy`}>{t.privacy}</a></p>
      {showPrefs && (
        <div className="cookie-prefs">
          <label><input type="checkbox" checked disabled /> {t.essential}</label>
          <label><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> {t.analytics}</label>
          <label><input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} /> {t.marketing}</label>
        </div>
      )}
      <div className="cookie-actions">
        {showPrefs ? (
          <button type="button" className="btn" onClick={() => save({ analytics, marketing })}>{t.save}</button>
        ) : (
          <>
            <button type="button" className="btn" onClick={() => save({ analytics: true, marketing: true })}>{t.accept}</button>
            <button type="button" className="btn btn-secondary" onClick={() => save({ analytics: false, marketing: false })}>{t.decline}</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowPrefs(true)}>{t.prefs}</button>
          </>
        )}
      </div>
    </section>
  );
}
