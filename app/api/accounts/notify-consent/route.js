import { setNotifyConsent } from '@/lib/accounts-server';
import { getSessionAccount, unauthorized } from '@/lib/session-server';

// The signed-in user turns external notifications (SMS/WhatsApp/email)
// on or off from the Account page. Opt-in only: the default is off,
// and turning it off here (or replying STOP) stops external sends;
// in-app notifications keep working either way.
export async function POST(request) {
  const me = await getSessionAccount(request);
  if (!me) return unauthorized();
  const { consent } = await request.json().catch(() => ({}));
  if (typeof consent !== 'boolean') {
    return Response.json({ error: 'consent must be a boolean' }, { status: 400 });
  }
  await setNotifyConsent(me.username, consent);
  return Response.json({ ok: true, notifyConsent: consent });
}
