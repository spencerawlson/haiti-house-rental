import Link from 'next/link';
import TabBar from '@/components/TabBar';
import { getDict } from '@/lib/dictionaries';
import { LEGAL_VERSION } from '@/lib/legal-content';

// Shared renderer for the privacy policy and the terms of use
// (lib/legal-content.js, ht/fr/en). Same plain layout as the old
// privacy page — no redesign.
export default function LegalPage({ locale, text, otherHref }) {
  const d = getDict(locale);
  return (
    <>
      <main className="container">
        <h1>{text.title}</h1>
        <p className="muted">{text.updated}: {LEGAL_VERSION}</p>
        <p>{text.intro}</p>
        {text.sections.map((section) => (
          <section key={section.h}>
            <h2>{section.h}</h2>
            <ul>
              {section.items.map((item, i) => (
                <li key={i} style={{ marginBottom: 12 }}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <p>
          <Link href={otherHref}>{text.otherLabel}</Link>
          {' · '}
          <Link href={`/${locale}`}>{text.back}</Link>
        </p>
      </main>
      <TabBar locale={locale} browse={d.browse} favorites={d.favorites} explore={d.explore} account={d.account} />
    </>
  );
}
