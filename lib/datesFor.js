// Server-side lookup of a programme's parsed deadline dates (for the AppStatus badge). Not for client components:
// it imports lib/deadlines.json.
import deadlines from "./deadlines.json";
const MAP = new Map(deadlines.map((x) => [String(x.id), x.dates]));
export const datesFor = (id) => MAP.get(String(id)) || [];
const ROLL = new Set(deadlines.filter((x) => x.roll).map((x) => String(x.id)));
export const rollFor = (id) => ROLL.has(String(id));
