// Converts data/programmes/all_programmes.csv into lib/programmes.json.
// Deterministic rules only: the estimate is used for filtering; the original
// official text is always shown to the user unchanged.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { parse } from "csv-parse/sync";

const NP = "غير منشور في المصدر";
const EN = JSON.parse(readFileSync("data/translations_en.json", "utf8"));
const missingEn = new Set();
const en = (t) => { if (EN[t] === undefined) { missingEn.add(t); return t; } return EN[t]; };
const CITY_AR = JSON.parse(readFileSync("data/city_names_ar.json", "utf8"));
const PHOTOS = JSON.parse(readFileSync("data/university_photos.json", "utf8"));
const PHOTO_MAP = JSON.parse(readFileSync("data/university_photo_map.json", "utf8"));
function photoFor(uni) {
  const key = PHOTO_MAP[uni];
  const v = key && PHOTOS[key];
  if (!v) return null;
  const [src, page, author, license, licenseUrl] = v;
  return { src, page, author, license, licenseUrl, of: key };
}
const COORDS = JSON.parse(readFileSync("data/city_coords.json", "utf8")); // [lat, lon] of the city centre
const LINKS = new Map(
  parse(readFileSync("data/programme_links.csv", "utf8"), { columns: true, skip_empty_lines: true })
    .map((l) => [`${l.programme}|${l.university}|${l.level || "master"}`, l])
);
const read = (f) => parse(readFileSync(f, "utf8").replace(/^\uFEFF/, ""), { columns: true, skip_empty_lines: true });
// Master's: one concatenated file, numeric ids (kept stable for existing URLs).
const rows = read("data/programmes/all_programmes.csv").map((r) => ({ ...r, _level: "master", _id: Number(r["#"]) }));
// Bachelor's (incl. long-cycle medicine): one file per country, ids "b-<country>-<n>".
const BA_ORDER = ["germany", "netherlands", "spain", "belgium", "estonia", "poland", "hungary", "romania", "latvia", "lithuania", "italy", "bulgaria", "czechia", "austria", "finland", "france", "portugal", "ireland", "denmark", "croatia", "slovakia", "cyprus", "malta", "norway", "luxembourg", "switzerland", "slovenia", "greece", "iceland", "liechtenstein", "turkey", "malaysia", "canada", "australia", "new-zealand", "united-kingdom", "serbia", "georgia", "moldova", "armenia", "north-macedonia", "bosnia-and-herzegovina", "montenegro"];
const BA_CODE = { germany: "de", netherlands: "nl", spain: "es", belgium: "be", estonia: "ee", poland: "pl", hungary: "hu", romania: "ro", latvia: "lv", lithuania: "lt", italy: "it", bulgaria: "bg", czechia: "cz", austria: "at", finland: "fi", france: "fr", portugal: "pt", ireland: "ie", denmark: "dk", croatia: "hr", slovakia: "sk", cyprus: "cy", malta: "mt", norway: "no", luxembourg: "lu", switzerland: "ch", slovenia: "si", greece: "gr", iceland: "is", liechtenstein: "li", turkey: "tr", malaysia: "my", canada: "ca", australia: "au", "new-zealand": "nz", "united-kingdom": "gb", serbia: "rs", georgia: "ge", moldova: "md", armenia: "am", "north-macedonia": "mk", "bosnia-and-herzegovina": "ba", montenegro: "me" };
for (const c of BA_ORDER) {
  const f = `data/programmes_ba/${c}.csv`;
  if (existsSync(f)) rows.push(...read(f).map((r) => ({ ...r, _level: "bachelor", _id: `b-${BA_CODE[c]}-${r["#"]}` })));
}
// Doctoral programmes: one file per country, ids "d-<country>-<n>".
const PHD_CODE = { finland: "fi", sweden: "se", netherlands: "nl", switzerland: "ch", denmark: "dk" };
for (const c of Object.keys(PHD_CODE)) {
  const f = `data/programmes_phd/${c}.csv`;
  if (existsSync(f)) rows.push(...read(f).map((r) => ({ ...r, _level: "doctorate", _id: `d-${PHD_CODE[c]}-${r["#"]}` })));
}

// Weekly review (docs/weekly-programme-review.md): per-programme review dates and closed programmes.
const REVIEWED_AT = existsSync("data/checks/reviewed.json") ? JSON.parse(readFileSync("data/checks/reviewed.json", "utf8")) : {};
const RETIRED = existsSync("data/checks/retired.json") ? JSON.parse(readFileSync("data/checks/retired.json", "utf8")) : {};
for (let i = rows.length - 1; i >= 0; i--) if (RETIRED[String(rows[i]._id)]) rows.splice(i, 1);

const COUNTRY = { "ألمانيا": "de", "هولندا": "nl", "إسبانيا": "es", "بلجيكا": "be", "إستونيا": "ee", "بولندا": "pl", "المجر": "hu", "رومانيا": "ro", "لاتفيا": "lv", "ليتوانيا": "lt", "إيطاليا": "it", "فنلندا": "fi", "بلغاريا": "bg", "السويد": "se", "التشيك": "cz", "النمسا": "at", "فرنسا": "fr", "البرتغال": "pt", "أيرلندا": "ie", "الدنمارك": "dk", "كرواتيا": "hr", "سلوفاكيا": "sk", "قبرص": "cy", "مالطا": "mt", "النرويج": "no", "لوكسمبورغ": "lu", "سويسرا": "ch", "سلوفينيا": "si", "اليونان": "gr", "أيسلندا": "is", "ليختنشتاين": "li", "تركيا": "tr", "ماليزيا": "my", "كندا": "ca", "أستراليا": "au", "نيوزيلندا": "nz", "بريطانيا": "gb", "صربيا": "rs", "جورجيا": "ge", "مولدوفا": "md", "أرمينيا": "am", "مقدونيا الشمالية": "mk", "البوسنة والهرسك": "ba", "الجبل الأسود": "me" };
// Economics degrees that were first filed under business or data science (ids stay the same).
const FIELD_OVERRIDE = Object.fromEntries([78, 105, 130, "b-es-2", "b-nl-25", "b-pl-29", "b-hu-6", "b-hu-9", "b-it-2"].map((id) => [id, "economics"]));
// Reclassified when the urban planning and sport fields were added (19 Nov 2026).
Object.assign(FIELD_OVERRIDE, { 362: "urban", 363: "urban", 420: "sport" });
const FIELD = {
  "علوم الحاسب": "cs", "علوم البيانات": "ds", "إدارة الأعمال": "business",
  "الهندسة": "engineering", "الصحة العامة": "health", "الطب": "medicine", "طب الأسنان": "dentistry", "الصيدلة": "pharmacy", "التمريض": "nursing", "الاقتصاد": "economics", "العمارة": "architecture", "القانون": "law",
  "الإعلام والاتصال": "media", "التربية والتعليم": "education", "العلوم السياسية والاجتماعية": "politics", "الزراعة": "agriculture", "البيئة": "environment", "السياحة": "tourism", "الطب البيطري": "veterinary", "علم النفس": "psychology", "العلاج الطبيعي والتغذية": "physio", "العلوم الطبيعية": "science", "اللغات والعلوم الإنسانية": "humanities", "الفنون والتصميم": "art", "علوم الرياضة": "sport", "علوم الأغذية": "food", "العمل الاجتماعي": "socialwork", "التخطيط العمراني": "urban",
};

// Years of study from the Arabic duration text.
function years(d, level) {
  if (!d || d === NP) return null;
  if (level === "doctorate") return /4 سنوات|240 ساعة/.test(d) ? 4 : null;
  if (level === "bachelor") {
    if (/3\.5 سنوات|210 ساعات|7 فصول/.test(d)) return 3.5;
    if (/6 سنوات|360 ساعة|12 فصلاً/.test(d)) return 6;
    if (/5\.5 سنوات|11 فصلاً/.test(d)) return 5.5;
    if (/5 سنوات|300 ساعة/.test(d)) return 5;
    if (/4 سنوات|240 ساعة|8 فصول/.test(d)) return 4;
    if (/3 سنوات|180 ساعة|6 فصول/.test(d)) return 3;
    return null;
  }
  if (/4 فصول|سنتان|120 ساعة/.test(d)) return 2;
  if (/3 فصول|90 ساعة/.test(d)) return 1.5;
  if (/فصلان|سنة|شهراً|60 ساعة/.test(d)) return 1;
  return null;
}

// Numbers in the text that are amounts (not academic years like 2026/27).
function amounts(t) {
  const out = [];
  // Three-digit amounts count only when followed by "يورو" (e.g. Luxembourg's €800 a year, France's €255).
  const re = /(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d{4,}(?:\.\d+)?|\d{3}(?=\s*يورو))(?!\s*\/|\d)/g;
  let m;
  while ((m = re.exec(t))) {
    const n = parseFloat(m[1].replace(/,/g, ""));
    if (n >= 2000 && n <= 2100 && !m[1].includes(",")) continue; // a year
    // Small sums count only when written as euros (e.g. France's national rate of €255 a year).
    const perUnit = /^\s*يورو\s*\//.test(t.slice(m.index + m[1].length)); // "120 يورو/ساعة" is a per-credit price
    if (n >= 500 || (m[1].length === 3 && n >= 100 && !perUnit)) out.push(n);
  }
  return out;
}

// Estimated tuition per year in EUR, or null when unknown/ambiguous.

// Monthly living cost (EUR) read from the programme's own living-cost text; null when none published.
function monthlyLiving(t) {
  if (!t || /^(غير منشور|لا يوجد)/.test(t.trim())) return null;
  const paren = t.match(/\(([^)]*)\)/);
  let part = t.split("(")[0];
  if (paren && /\d/.test(paren[1]) && /(يورو|شهرياً)/.test(paren[1]) && /(زلوتي|دولار|سنوياً)/.test(part)) part = paren[1];
  const nums = (part.match(/\d[\d,]*/g) || []).map((n) => Number(n.replace(/,/g, ""))).filter((n) => n >= 100);
  if (!nums.length) return null;
  const range = /\d\s*-\s*\d/.test(part) && nums.length > 1;
  let v = range ? (nums[0] + nums[1]) / 2 : nums[0];
  const converted = /زلوتي|دولار|سنوياً/.test(part);
  if (/زلوتي/.test(part)) v /= 4.4;
  if (/دولار/.test(part)) v /= 1.11;
  if (/سنوياً/.test(part)) v /= 12;
  // Keep a single published euro figure exact (e.g. a visa minimum of 992); round averages and conversions.
  return range || converted ? Math.round(v / 10) * 10 : Math.round(v);
}

// Approximate rate used only to compare Swedish fees (ECB reference rate, 31 December 2026: 11.2275).
const SEK_PER_EUR = 11.23;
// Czech koruna (ECB reference rate, 31 December 2026: 24.504).
const CZK_PER_EUR = 24.5;
// Danish krone, pegged to the euro in ERM II (central rate 7.46038).
const DKK_PER_EUR = 7.46;
// Norwegian krone (market rate in November 2026: about 11.0); also used in scripts/catalogue/norway.py.
const NOK_PER_EUR = 11.0;
// Swiss franc (market rate in November 2026: about 0.92 CHF per euro); also used in scripts/catalogue/switzerland.py.
const CHF_PER_EUR = 0.92;
// Converts one fee figure to euros per year (null when the text gives no usable amount).
function toAnnual(v, t, y) {
  if (/كرونة تشيكية/.test(t)) v = v / CZK_PER_EUR; // Czech fees are in CZK
  else if (/كرونة دنماركية/.test(t)) v = v / DKK_PER_EUR; // Danish fees are in DKK
  else if (/كرونة نرويجية/.test(t)) v = v / NOK_PER_EUR; // Norwegian fees are in NOK
  else if (/فرنك سويسري/.test(t)) v = v / CHF_PER_EUR; // Swiss fees are in CHF
  else if (/كرونة/.test(t)) v = v / SEK_PER_EUR; // Swedish fees are in SEK
  if (/للفصل/.test(t)) v = v * 2;
  else if (/للبرنامج كاملاً/.test(t) && y) v = v / y;
  return Math.round(v);
}
function annualFee(t, y) {
  if (!t || t.startsWith(NP)) return null;
  // A whole-programme fee with no published duration cannot be turned into a yearly figure.
  if (/للبرنامج كاملاً/.test(t) && !y) return null;
  if (/^لا توجد/.test(t)) return 0;
  if (/فئة هذا البرنامج للتحقق|مثال من|يُحسب حسب البرنامج/.test(t)) return null;
  // A published range ("800 - 3,000 يورو"): the lower figure here, the upper one in annualFeeMax.
  const r = feeRangeLow(t);
  if (r !== null) return toAnnual(r, t, y);
  const a = amounts(t);
  if (!a.length) return null;
  return toAnnual(a[0], t, y);
}
const RANGE_RE = /(\d[\d,]*(?:\.\d+)?)\s*[-–]\s*(\d[\d,]*(?:\.\d+)?)\s*(?:يورو|دولار|زلوتي|كرونة|فرنك)/;
const num = (x) => parseFloat(x.replace(/,/g, ""));
function feeRangeLow(t) {
  const m = t.match(RANGE_RE);
  return m && num(m[1]) >= 100 && num(m[2]) > num(m[1]) ? num(m[1]) : null;
}
function annualFeeMax(t, y) {
  if (!t || t.startsWith(NP)) return null;
  const m = t.match(RANGE_RE);
  return m && num(m[1]) >= 100 && num(m[2]) > num(m[1]) ? toAnnual(num(m[2]), t, y) : null;
}
// What period the published fee covers. "year" also when the text names a single academic year
// ("25,306 يورو (2026/27)"), counts 60 credits, or the programme lasts one year. null = not stated.
function feePeriod(t, y) {
  if (!t || t.startsWith(NP) || /^لا توجد/.test(t)) return null;
  if (/للفصل/.test(t)) return "semester";
  if (/للبرنامج كاملاً/.test(t)) return y ? "programme" : null;
  if (/سنوي|للسنة|للسنتين|السنة|سنة|لكل 60|ساعة معتمدة|\(20\d\d\/\d\d/.test(t) || (y && y <= 1)) return "year";
  return null;
}

// Deadline dates from the English deadline text. A range "1 April - 31 May" counts by its end date.
// Dates without a year are recurring: we add this year's and next year's occurrence, marked estimated.
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MRE = MONTHS.join("|");
const pad = (n) => String(n).padStart(2, "0");
function deadlineDates(t) {
  if (!t) return [];
  const out = [];
  // `o` = the opening date of a range ("1 April - 31 May"), when the text gives one. A range start without a year
  // takes the end's year, or the year before when it starts in a later month (e.g. "1 December - 31 January 2027").
  const add = (d, m, y, o) => {
    const mi = MONTHS.indexOf(m) + 1;
    if (!mi || d < 1 || d > 31) return;
    const om = o ? MONTHS.indexOf(o.m) + 1 : 0;
    const open = (yy) => (om && o.d >= 1 && o.d <= 31 ? `${o.y || (om > mi ? yy - 1 : yy)}-${pad(om)}-${pad(o.d)}` : undefined);
    if (y) out.push({ d: `${y}-${pad(mi)}-${pad(d)}`, est: false, o: open(+y) });
    else { const now = new Date().getFullYear(); for (const yy of [now, now + 1]) out.push({ d: `${yy}-${pad(mi)}-${pad(d)}`, est: true, o: open(yy) }); }
  };
  // ranges: keep the end
  const range = new RegExp(`(\\d{1,2})\\s+(${MRE})(?:\\s+(\\d{4}))?\\s*(?:[-–]|\\bto\\b|\\buntil\\b)\\s*(\\d{1,2})\\s+(${MRE})(?:\\s+(\\d{4}))?`, "g");
  let rest = t.replace(range, (_, d1, m1, y1, d2, m2, y2) => { add(+d2, m2, y2 || null, { d: +d1, m: m1, y: y1 ? +y1 : null }); return " "; });
  // "1 - 15 May" style ranges
  rest = rest.replace(new RegExp(`(\\d{1,2})\\s*[-–]\\s*(\\d{1,2})\\s+(${MRE})(?:\\s+(\\d{4}))?`, "g"), (_, d1, d2, m, y) => { add(+d2, m, y || null, { d: +d1, m, y: y ? +y : null }); return " "; });
  for (const m of rest.matchAll(new RegExp(`(\\d{1,2})\\s+(${MRE})(?:\\s+(\\d{4}))?`, "g"))) add(+m[1], m[2], m[3] || null);
  const seen = new Set();
  return out.filter((x) => !seen.has(x.d) && seen.add(x.d)).sort((a, b) => a.d.localeCompare(b.d));
}

const out = rows.map((r) => {
  const y = years(r["المدة"], r._level);
  const feeText = r["الرسوم الدراسية لغير الأوروبيين"];
  const L = LINKS.get(`${r["اسم البرنامج (الرسمي)"]}|${r["الجامعة"]}|${r._level}`) ?? {};
  return {
    id: r._id,
    level: r._level,
    reqUrl: L.requirements_url || null, reqNote: L.requirements_note_ar || null,
    applyUrl: L.apply_url || null, applyNote: L.apply_note_ar || null,
    country: COUNTRY[r["الدولة"]],
    countryAr: r["الدولة"],
    field: FIELD_OVERRIDE[r._id] || FIELD[r["التخصص"]],
    fieldAr: r["التخصص"],
    name: r["اسم البرنامج (الرسمي)"],
    university: r["الجامعة"],
    coords: COORDS[r["المدينة"]] || null,
    photo: photoFor(r["الجامعة"]),
    city: CITY_AR[r["المدينة"]] ? `${CITY_AR[r["المدينة"]]} (${r["المدينة"]})` : r["المدينة"],
    degree: r["الدرجة"],
    duration: r["المدة"],
    years: y,
    feeText,
    feePerYear: annualFee(feeText, y),
    feePerYearMax: annualFeeMax(feeText, y),
    feePeriod: feePeriod(feeText, y),
    feeNeedsCheck: /للتحقق|غير رسمي/.test(feeText),
    adminFee: r["رسوم الفصل الإدارية"],
    deadline: r["موعد التقديم لغير الأوروبيين"],
    english: r["شرط اللغة الإنجليزية"],
    other: r["شروط مهمة أخرى"],
    howToApply: r["طريقة التقديم"],
    living: r["متوسط تكلفة المعيشة الشهرية في المدينة"],
    livingMonthly: monthlyLiving(r["متوسط تكلفة المعيشة الشهرية في المدينة"]),
    housing: r["السكن الجامعي / المساعدة في السكن"],
    source: r["رابط المصدر"],
    reviewed: REVIEWED_AT[String(r._id)] || r["تاريخ المراجعة"],
    status: r["حالة التحقق"],
    en: {
      countryLabel: en(r["الدولة"]), fieldLabel: en(r["التخصص"]), city: r["المدينة"],
      degree: en(r["الدرجة"]), duration: en(r["المدة"]), feeText: en(feeText),
      adminFee: en(r["رسوم الفصل الإدارية"]), deadline: en(r["موعد التقديم لغير الأوروبيين"]),
      english: en(r["شرط اللغة الإنجليزية"]), other: en(r["شروط مهمة أخرى"]),
      howToApply: en(r["طريقة التقديم"]), living: en(r["متوسط تكلفة المعيشة الشهرية في المدينة"]),
      housing: en(r["السكن الجامعي / المساعدة في السكن"]), status: en(r["حالة التحقق"]),
      reqNote: L.requirements_note_en || null, applyNote: L.apply_note_en || null,
    },
  };
});

const noAr = rows.filter((r) => !CITY_AR[r["المدينة"]]).map((r) => r["المدينة"]);
const badMap = Object.entries(PHOTO_MAP).filter(([k, v]) => k !== "_about" && !PHOTOS[v]).map(([k]) => k);
if (badMap.length) console.warn("Photo map points to missing photos:", badMap);
const noXY = rows.filter((r) => !COORDS[r["المدينة"]]).map((r) => r["المدينة"]);
if (noXY.length) console.warn("Cities without coordinates (add to data/city_coords.json):", [...new Set(noXY)]);
if (noAr.length) console.warn("Cities without Arabic name:", [...new Set(noAr)]);
if (missingEn.size) console.warn(`Missing English translations (${missingEn.size}), add them to data/translations_en.json:`, [...missingEn]);
const bad = out.filter((p) => !p.country || !p.field);
if (bad.length) throw new Error("Unmapped country/field in rows: " + bad.map((b) => b.id));
writeFileSync("lib/programmes.json", JSON.stringify(out, null, 1));
// Slim list for "My list" and calendar export (client side).
// Rolling admission: the official source says applications are taken all year / on an ongoing basis / with no closing
// date. Only used when the text gives no date at all; shown as "التقديم مستمر طوال السنة".
const ROLL_RE = /ongoing basis|on a rolling basis|rolling admission|year-round|all year|no (?:set |fixed |specific )?(?:closing date|deadline)|does not set (?:specific )?closing dates|continuous admission/i;
const DL = out.map((p) => {
  const dates = deadlineDates(p.en.deadline);
  const x = { id: p.id, level: p.level, country: p.country, name: p.name, university: p.university, ar: p.deadline, en: p.en.deadline, dates };
  if (!dates.length && ROLL_RE.test(p.en.deadline || "")) x.roll = true;
  return x;
});
writeFileSync("lib/deadlines.json", JSON.stringify(DL));
console.log(`deadlines.json: ${out.filter((p) => deadlineDates(p.en.deadline).length).length} programmes with a parsed deadline date, ${DL.filter((x) => x.roll).length} with rolling admission`);

// English test minimums parsed from the English requirement text (first number after the test name = overall score).
function englishReq(t) {
  if (!t || /^Not published/.test(t)) return { il: null, tf: null, cf: null, ck: false };
  const i = t.match(/IELTS[^0-9]{0,40}?(\d(?:\.\d)?)/i);
  const f = t.match(/TOEFL[^0-9]{0,30}?(\d{2,3})\b/i);
  const c = t.match(/\b(B1|B2|C1|C2)(?:\.\d)?\b/);
  const il = i ? Number(i[1]) : null;
  return { il: il >= 4 && il <= 9 ? il : null, tf: f && +f[1] >= 30 && +f[1] <= 120 ? +f[1] : null, cf: c ? c[1] : null, ck: /to verify|unofficial/i.test(t) };
}

// Minimum grade from the "other requirements" text, only when the source gives a number.
// s: "de" German grade (1.0 best), "g4" GPA out of 4, "i30" Italian average out of 30, "pct" percentage.
function gradeReq(t) {
  if (!t) return null;
  let m;
  if ((m = t.match(/(?:German (?:grade|average)|grade)[^0-9.;]{0,25}?([1-3][.,]\d)\b/i))) return { s: "de", v: +m[1].replace(",", ".") };
  if ((m = t.match(/C?GPA (?:of )?(?:at least )?(\d(?:\.\d+)?) (?:out of|\/) ?4\b/i))) return { s: "g4", v: +m[1] };
  if ((m = t.match(/average of (?:at least )?(\d{2})\/30/i))) return { s: "i30", v: +m[1] };
  if ((m = t.match(/(?:at least|minimum(?: of)?|average of at least)\s*(\d{2})%\s*(?:grade|average|overall)?/i)) && /grade|average/i.test(t.slice(Math.max(0, m.index - 30), m.index + m[0].length + 15))) return { s: "pct", v: +m[1] };
  return null;
}
// The source asks for a high grade in words only ("good grade", "upper second-class", "highly competitive").
const gradeWords = (t) => /good (?:or excellent )?grade|outstanding grade|excellent grade|second[- ]class|honours|highly competitive|by grade|grades? (?:are|is) (?:ranked|used)/i.test(t || "");

// Documents a programme's own text asks for (used by the tailored document list in My Study Journey).
function docKeys(p) {
  const t = [p.en.other, p.en.howToApply, p.en.english, p.en.adminFee].join(" ");
  const k = [];
  const has = (re) => re.test(t);
  if (has(/uni-assist/i)) k.push("ua");
  if (has(/\bAPS\b/)) k.push("aps");
  if (has(/motivation|statement of purpose|personal statement|cover letter|letter of intent/i)) k.push("ml");
  if (has(/recommendation|reference letter|letters? of reference|referees?\b/i)) k.push("ref");
  if (has(/\bCV\b|curriculum vitae|r[ée]sum[ée]/i)) k.push("cv");
  if (has(/portfolio/i)) k.push("port");
  if (has(/\bGRE\b|\bGMAT\b/)) k.push("gre");
  if (has(/interview/i)) k.push("int");
  if (has(/entrance exam|admission (?:test|exam)|aptitude test|selection test|entrance test/i)) k.push("exam");
  if (has(/writing sample/i)) k.push("wri");
  if (has(/application fee/i)) k.push("fee");
  return k.length ? k : undefined;
}

// Slim per-language data for the comparison page, fetched by the browser only when it is opened.
import { mkdirSync } from "node:fs";
mkdirSync("public/data", { recursive: true });
writeFileSync("public/data/deadlines.json", JSON.stringify(DL)); // fetched by the planner page
// Slim catalogue for the 5-question quiz (fetched by the browser, so the page doesn't bundle all of programmes.json).
{
  const warn = (t, w) => { const i = (t || "").indexOf(w); return i >= 0 ? t.slice(i) : ""; };
  const DATES = new Map(DL.map((x) => [String(x.id), x.dates]));
  const ROLL = new Set(DL.filter((x) => x.roll).map((x) => String(x.id)));
  writeFileSync("public/data/quiz.json", JSON.stringify(out.map((p) => ({
    id: p.id, level: p.level, field: p.field, country: p.country, countryAr: p.countryAr, fieldAr: p.fieldAr, years: p.years,
    feePerYear: p.feePerYear, feePerYearMax: p.feePerYearMax, feePeriod: p.feePeriod, feeNeedsCheck: p.feeNeedsCheck, feeText: p.feeText,
    name: p.name, university: p.university, city: p.city, duration: p.duration, deadline: p.deadline, other: warn(p.other, "تنبيه"),
    ds: (DATES.get(String(p.id)) || []).map((x) => (x.o ? [x.d, x.est ? 1 : 0, x.o] : [x.d, x.est ? 1 : 0])), // [closing, estimated, opening?] for the status badge
    ...(ROLL.has(String(p.id)) ? { rl: 1 } : {}), // rolling admission (no fixed deadline)
    en: { countryLabel: p.en.countryLabel, fieldLabel: p.en.fieldLabel, city: p.en.city, duration: p.en.duration, deadline: p.en.deadline, feeText: p.en.feeText, other: warn(p.en.other, "Warning") },
  }))));
}
for (const lang of ["ar", "en"]) {
  writeFileSync(`public/data/compare-${lang}.json`, JSON.stringify(out.map((p) => {
    const v = lang === "ar" ? p : { ...p, ...p.en };
    return { i: p.id, l: p.level, c: p.country, n: p.name, u: p.university, ci: v.city, f: p.feePerYear, ft: v.feeText, y: p.years, d: v.duration, dl: v.deadline, e: v.english, lm: p.livingMonthly, fd: p.field, g: gradeReq(p.en.other), gw: gradeWords(p.en.other) || undefined, ...englishReq(p.en.english), dk: docKeys(p) };
  })));
}
console.log(`programmes.json: ${out.filter((p) => p.level === "master").length} master's + ${out.filter((p) => p.level === "bachelor").length} bachelor's + ${out.filter((p) => p.level === "doctorate").length} doctoral, ${out.filter((p) => p.feePerYear === null).length} with unknown fee`);
