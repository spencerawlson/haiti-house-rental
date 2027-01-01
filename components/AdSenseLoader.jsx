'use client';

import { useEffect } from 'react';
import { CONSENT_EVENT, CONSENT_KEY, hasMarketingConsent } from '@/lib/cookie-consent';

// Google AdSense loader (publisher ca-pub-7457789518091238), gated on
// marketing consent. The script is injected only when a v2 consent
// record with marketing: true exists — on mount for returning
// visitors, or the moment the banner saves an accepting choice
// (CONSENT_EVENT). Declining, ignoring the banner, or holding only a
// pre-v2 record loads nothing from Google.
//
// The ad slots' inline `(adsbygoogle = ...).push({})` calls are inert
// queue entries until this loader runs; if consent is granted on the
// same page, the loader drains that queue and the slots fill.
const SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7457789518091238';

function loadOnce() {
  if (document.querySelector('script[data-kay-adsense]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = SRC;
  s.crossOrigin = 'anonymous';
  s.dataset.kayAdsense = '1';
  document.head.appendChild(s);
}

export default function AdSenseLoader() {
  useEffect(() => {
    const check = () => {
      try {
        if (hasMarketingConsent(localStorage.getItem(CONSENT_KEY))) loadOnce();
      } catch {}
    };
    check();
    window.addEventListener(CONSENT_EVENT, check);
    return () => window.removeEventListener(CONSENT_EVENT, check);
  }, []);
  return null;
}
