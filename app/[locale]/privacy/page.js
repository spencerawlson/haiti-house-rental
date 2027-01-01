import LegalPage from '@/components/LegalPage';
import { PRIVACY } from '@/lib/legal-content';

// Privacy policy (Law 25 draft, ht/fr/en) — copy lives in
// lib/legal-content.js so privacy and terms stay in step.
export default async function Privacy(props) {
  const params = await props.params;
  const text = PRIVACY[params.locale] || PRIVACY.ht;
  return <LegalPage locale={params.locale} text={text} otherHref={`/${params.locale}/terms`} />;
}
