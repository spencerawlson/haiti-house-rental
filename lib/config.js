// Free forever (Nov 2026, Spencer): Kay Ayiti charges nobody
// anything, ever. The old model — a landlord joining fee (1,500 HTG),
// a quarterly fee (1,000 HTG every 3 months), a reactivation fee
// (1,500 HTG), and the same at half price for furniture sellers —
// is retired, along with the pending → active → suspended →
// deactivated lifecycle it drove and the promo pools (the first
// 1,000 landlords / 2,000 sellers free for one year).
//
// Every account, of every role, is activated immediately at signup
// and never expires: billing_status 'active', paid_until = NULL,
// which means "does not expire". `activated` remains the only
// permission gate. The admin billing override in
// lib/billing-server.js (setBillingStatus) is retained as an admin
// tool, but no fee is ever charged and no new expiry may ever be
// introduced.
//
// Advertising is a landlord-chosen amount (100–1,000 HTG) that buys view
// and click budgets at the admin-set rate — the carousel is the
// visibility, not a search boost. Collection is still manual: the admin
// matches the MonCash/NatCash transfer to the phone number on the
// account.
// The fee constants below are DEAD values, retained for historical
// ledger rows that already priced against them. Nothing new charges
// them (free forever since Nov 2026).
export const JOIN_FEE_HTG = 1500;
export const QUARTER_FEE_HTG = 1000;
export const REACTIVATION_FEE_HTG = 1500;
export const QUARTER_MONTHS = 3;

// Furniture sellers (Nov 2026, Spencer) — RETIRED with the free-forever
// pivot: sellers once shared the landlords' billing lifecycle at exactly
// 50% of the landlord price. Dead values now, retained for historical
// ledger rows (see the note above JOIN_FEE_HTG).
export const SELLER_JOIN_FEE_HTG = 750;
export const SELLER_QUARTER_FEE_HTG = 500;
export const SELLER_REACTIVATION_FEE_HTG = 750;

// One price table per paid role. Tenants are free and never reach here.
export function billingFeesFor(role) {
  if (role === 'seller') {
    return { join: SELLER_JOIN_FEE_HTG, quarter: SELLER_QUARTER_FEE_HTG, reactivation: SELLER_REACTIVATION_FEE_HTG };
  }
  return { join: JOIN_FEE_HTG, quarter: QUARTER_FEE_HTG, reactivation: REACTIVATION_FEE_HTG };
}

// Promo (Oct 2026, Spencer) — RETIRED with the Nov 2026 free-forever
// pivot: no promo caps, no free-year tagging; everyone is free forever.
// The constants below are dead values, retained for historical ledger
// rows. The Admin Board countdown they fed is gone with the pools.
export const PROMO_SPOTS = 1000;
export const SELLER_PROMO_SPOTS = 2000;
export const PROMO_YEAR_MS = 365 * 86400000;
// The landing banner shows "N spots left" only once N is at or below
// this. Early on, "398 of 400 left" reads as "nobody has joined"; until
// then the banner just says spots are limited.
export const PROMO_SHOW_COUNT_AT = 150;

// Visibility switches (Nov 2026, Spencer). Display only — flipping them
// changes nothing about billing or the promo itself:
// - SHOW_PROMO_BANNER: the landing page's promo card. The promo keeps
//   RUNNING while hidden (signups are still tagged and post free).
// - SHOW_SHOP: the "Mèble Kay Ou" Shop cards on the landing and Account
//   pages. The Shop and seller accounts keep working; they are just not
//   advertised.
// - SHOW_ADVERTISE: the advertiser service (Nov 17, 2026, Spencer —
//   "we will not yet offer this service"). While false, no public page
//   links to it: the landing footer link is gone, /{locale}/advertise
//   and /{locale}/advertiser redirect to the home page, the signup
//   ?role=advertiser deep link is ignored, and llms.txt stops listing
//   it. The advertiser accounts, campaigns and payment machinery keep
//   working behind the flag, exactly like the Shop — flip it back to
//   true and the service is offered again, no code changes needed.
export const SHOW_PROMO_BANNER = false;
export const SHOW_SHOP = false;
export const SHOW_ADVERTISE = false;

// BILLING_QUARTER_MS / BILLING_GRACE_MS override the two periods. They
// exist so the regression tests can use seconds instead of months; leave
// them unset in production, where a quarter is three CALENDAR months (so
// a renewal lands on the same day of the month, not 90 days later).
export function quarterMs() {
  const raw = Number(process.env.BILLING_QUARTER_MS);
  return Number.isFinite(raw) && raw > 0 ? raw : null;
}

export function graceMs() {
  const raw = Number(process.env.BILLING_GRACE_MS);
  return Number.isFinite(raw) && raw > 0 ? raw : SUSPENSION_GRACE_DAYS * 86400000;
}

// How early the "due soon" reminder goes out. Overridable alongside the
// quarter, because a test that shortens a quarter to seconds needs to
// shorten this too or every account would look permanently due.
export function dueReminderMs() {
  const raw = Number(process.env.BILLING_DUE_REMINDER_MS);
  return Number.isFinite(raw) && raw > 0 ? raw : DUE_REMINDER_DAYS * 86400000;
}
// How long a suspended account has to pay before it is deactivated and
// owes the joining price again.
export const SUSPENSION_GRACE_DAYS = 30;
// How far ahead of the quarter ending a landlord is warned. Suspension
// takes their homes off the site, so it should never be the first they
// hear of it.
export const DUE_REMINDER_DAYS = 7;

// Kept so the pre-subscription `activation` payments already in the
// ledger still price correctly. Nothing new should charge this.
export const ACTIVATION_FEE_HTG = 1000;
export const PAYMENT_PROVIDERS = ['moncash', 'natcash'];
// French first: fr is the site's default language since Nov 30, 2026
// (AdSense does not support Haitian Creole). ht and en stay live as
// full versions of the site.
export const LOCALES = ['fr', 'ht', 'en'];
export const DEFAULT_LOCALE = 'fr';

// Sold / leased (Phase 9). A landlord marks a home sold or leased when
// the deal is done. The listing leaves search immediately — a tenant
// should never spend mobile data opening a home that is gone — and is
// deleted for good 48 hours later, which doubles as the undo window:
// until then "put back online" brings it back.
//
// SOLD_DELETE_AFTER_MS overrides the delay. It exists so the regression
// tests can use a couple of seconds instead of two days; leave it unset
// in production.
export const SOLD_STATUSES = ['sold', 'leased'];
const SOLD_DELETE_AFTER_DEFAULT_MS = 48 * 60 * 60 * 1000;

export function soldDeleteAfterMs() {
  const raw = Number(process.env.SOLD_DELETE_AFTER_MS);
  return Number.isFinite(raw) && raw > 0 ? raw : SOLD_DELETE_AFTER_DEFAULT_MS;
}
