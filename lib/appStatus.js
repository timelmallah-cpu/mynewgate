// Application status of a programme on a given day, from its parsed deadline dates (lib/deadlines.json):
// [{ d: closing date, o?: opening date, est: estimated }]. Pure, so it runs on the visitor's own "today".
//   open   - today is inside a window we know the opening of: open until d
//   soon   - a window opens within SOON_DAYS
//   later  - the next window's opening is known but further away
//   next   - a future deadline whose opening date we don't know (the window may already be open)
//   closed - every published date has passed
// null when the programme has no parsed dates.
export const SOON_DAYS = 31;
const day = (s) => Date.parse(`${s}T12:00:00Z`);
export const daysUntil = (from, to) => Math.round((day(to) - day(from)) / 864e5);

export function appStatus(dates, today) {
  if (!dates?.length) return null;
  const future = dates.filter((x) => x.d >= today).sort((a, b) => a.d.localeCompare(b.d));
  if (!future.length) return { s: "closed" };
  const open = future.find((x) => x.o && x.o <= today);
  if (open) return { s: "open", d: open.d, est: open.est };
  const n = future[0];
  if (n.o) {
    const k = daysUntil(today, n.o);
    return { s: k <= SOON_DAYS ? "soon" : "later", o: n.o, d: n.d, est: n.est };
  }
  return { s: "next", d: n.d, est: n.est };
}

// Order for "open first" sorting: open, soon, next, later, closed, unknown.
export const STATUS_RANK = { open: 0, soon: 1, next: 2, later: 3, closed: 4 };
export const statusRank = (st) => (st ? STATUS_RANK[st.s] : 5);

export const STATUS_TEXT = {
  ar: {
    open: "التقديم مفتوح الآن",
    until: (d) => `حتى ${d}`,
    soon: "يفتح التقديم قريباً",
    later: "يفتح التقديم لاحقاً",
    opens: (d) => `يفتح في ${d}`,
    next: "آخر موعد",
    closed: "انتهت مواعيد هذه الدفعة",
    est: "تقديري",
    filter: "التقديم مفتوح الآن أو يفتح خلال شهر",
    sortOpen: "المفتوح أولاً",
  },
  en: {
    open: "Applications open now",
    until: (d) => `until ${d}`,
    soon: "Opens soon",
    later: "Opens later",
    opens: (d) => `opens ${d}`,
    next: "Deadline",
    closed: "This intake's dates have passed",
    est: "estimate",
    filter: "Open now or opening within a month",
    sortOpen: "Open first",
  },
};
