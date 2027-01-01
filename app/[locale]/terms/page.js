import LegalPage from '@/components/LegalPage';
import { TERMS } from '@/lib/legal-content';

// Terms of use (draft, ht/fr/en) — copy lives in lib/legal-content.js.
// Linked from the landing footer, the account page, and signup, where
// acceptance is recorded (terms_accepted_at, migration 0029).
export default async function Terms(props) {
  const params = await props.params;
  const text = TERMS[params.locale] || TERMS.ht;
  return <LegalPage locale={params.locale} text={text} otherHref={`/${params.locale}/privacy`} />;
}
