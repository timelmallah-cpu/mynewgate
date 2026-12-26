// Study Plus billing plans (26 Dec 2026, Hatem). Public data only: amounts and Stripe price ids are not secrets.
// The monthly price id stays in the STRIPE_PRICE_MONTHLY env var (set in Vercel); the longer plans read their
// own env var first, then the id below. A plan without a price id is not offered.
// All three renew automatically and can be cancelled any time; prices include tax (Managed Payments).
export const PLANS = {
  monthly: { amount: "4.99", months: 1, id: "" },
  quarterly: { amount: "12.99", months: 3, id: "" },
  yearly: { amount: "39.99", months: 12, id: "" },
};
export const PLAN_IDS = ["monthly", "quarterly", "yearly"];

// Percentage saved against paying monthly for the same number of months.
export const saving = (p) => {
  const m = Number(PLANS.monthly.amount) * PLANS[p].months;
  return Math.round((1 - Number(PLANS[p].amount) / m) * 100);
};
