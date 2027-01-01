// Migration 0029 — compliance consent records (Jan 2027).
//
// - age_attested_at / terms_accepted_at: when a public signup confirmed
//   "I am 14 or older" (Quebec Law 25: under-14 consent must come from
//   a parent/guardian; COPPA note for under-13) and accepted the terms
//   + privacy policy. NULL for accounts created before this migration
//   and for admin-created partner accounts, which never went through
//   the public signup form — no backfill is faked.
// - notify_consent / notify_consent_at: opt-in for EXTERNAL
//   notifications (SMS/WhatsApp/email). Default FALSE: existing
//   accounts get in-app notifications only until they opt in on the
//   Account page. lib/notify-server.js gates every external send on it.
//
// Reversible: down drops the four columns.
export const version = '0029';
export const name = 'compliance_consent';

export async function up(db) {
  await db.query(`ALTER TABLE accounts ADD COLUMN IF NOT EXISTS age_attested_at BIGINT`);
  await db.query(`ALTER TABLE accounts ADD COLUMN IF NOT EXISTS terms_accepted_at BIGINT`);
  await db.query(`ALTER TABLE accounts ADD COLUMN IF NOT EXISTS notify_consent BOOLEAN NOT NULL DEFAULT FALSE`);
  await db.query(`ALTER TABLE accounts ADD COLUMN IF NOT EXISTS notify_consent_at BIGINT`);
}

export async function down(db) {
  await db.query(`ALTER TABLE accounts DROP COLUMN IF EXISTS age_attested_at`);
  await db.query(`ALTER TABLE accounts DROP COLUMN IF EXISTS terms_accepted_at`);
  await db.query(`ALTER TABLE accounts DROP COLUMN IF EXISTS notify_consent`);
  await db.query(`ALTER TABLE accounts DROP COLUMN IF EXISTS notify_consent_at`);
}
