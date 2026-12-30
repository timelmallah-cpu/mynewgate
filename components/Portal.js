import { Analytics } from "@vercel/analytics/next";
import { Mark, StudyMark, SectionMark } from "./Shell";
import SoonSection from "./Sections";
import { SECTIONS, SECTION_TEXT } from "../lib/sections";
import { BASE } from "../lib/site";
import { COUNTRY_INFO } from "../lib/countryInfo";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/latin-400.css";
import "@fontsource/ibm-plex-sans-arabic/latin-600.css";
import "@fontsource/ibm-plex-sans-arabic/latin-700.css";
import "../app/globals.css";

// The umbrella home page of bawabatalsafar.com (served at "/" and "/en" through rewrites in next.config.mjs):
// four section cards. Study is live; the other three are "coming soon". The study pages use another root layout,
// so these links are plain <a> tags with BASE.
const TX = {
  ar: {
    dir: "rtl", name: "بوابة السفر", latin: "Bawabat AlSafar", tagline: "اكتشف فرص الدراسة والعمل والهجرة حول العالم، وقارن الشروط والتكاليف وخطوات التقديم في مكان واحد وباللغة العربية.",
    lead: "اختر القسم الذي تريده. كل المعلومات من المصادر الرسمية فقط، منظمة ومكتوبة بالعربية.",
    pick: "الأقسام", study: "بوابة الدراسة", studyBlurb: "الدراسة في الخارج بالإنجليزية في الجامعات الحكومية: البرامج والرسوم والمواعيد والمنح والتأشيرة، لكل دولة.",
    heroAlt: "منظر من نافذة طائرة عند الغروب فوق مدينة أوروبية، وعلى الطاولة جواز سفر وخطاب قبول جامعي وبطاقة صعود (صورة مولدة بالذكاء الاصطناعي)",
    who: "للطلاب والعائلات والمسافرين العرب. كل معلومة مأخوذة من المصدر الرسمي، مع رابطه.",
    photosTitle: "من الدول التي نغطيها في الدراسة", photos: "الصور", countryHref: (c) => `${BASE}/country/${c}`,
    open: "ادخل", soon: "قريباً", other: "English", otherHref: "/en", powered: "Powered by WithHatem", sec: (id) => `${BASE}/soon/${id}`, studyHref: BASE,
  },
  en: {
    dir: "ltr", name: "Bawabat AlSafar", latin: "بوابة السفر", tagline: "Discover study, work and immigration opportunities around the world, and compare requirements, costs and application steps in one place, in Arabic.",
    lead: "Choose a section. All information comes from official sources only, organised and written in Arabic.",
    pick: "Sections", study: "Study abroad", studyBlurb: "Studying abroad in English at public universities: programmes, fees, deadlines, scholarships and visas for each country.",
    heroAlt: "View from a plane window at sunset over a European city, with a passport, a university acceptance letter and a boarding pass on the tray table (AI-generated image)",
    who: "For Arab students, families and travellers. Every fact comes from the official source, with its link.",
    photosTitle: "Some of the countries we cover for study", photos: "Photos", countryHref: (c) => `${BASE}/en/country/${c}`,
    open: "Open", soon: "Coming soon", other: "العربية", otherHref: "/", powered: "Powered by WithHatem", sec: (id) => `${BASE}/en/soon/${id}`, studyHref: `${BASE}/en`,
  },
};

// Real photos of places we cover (Wikimedia Commons, free licences, credited under the strip).
const PHOTO_PICKS = ["de", "gb", "ca", "tr"];

const SHORT = {
  ar: { study: "الدراسة", "visas-immigration": "التأشيرات والهجرة", work: "العمل", tourism: "السياحة" },
  en: { study: "Study", "visas-immigration": "Visas & immigration", work: "Work", tourism: "Tourism" },
};

export default function Portal({ lang }) {
  const x = TX[lang];
  const sh = SHORT[lang];
  return (
    <>
        <header className="top">
          <div className="top-in">
            <a href={lang === "ar" ? "/" : "/en"} className="brand"><Mark />{x.name}</a>
            <div className="top-end"><a className="toplink" href={x.otherHref} lang={lang === "ar" ? "en" : "ar"}>{x.other}</a></div>
          </div>
        </header>
        <main>
          <section className="gate pt-hero">
            <img className="pt-hero-img" src={`${BASE}/portal-hero-1280.jpg`} srcSet={`${BASE}/portal-hero-720.jpg 720w, ${BASE}/portal-hero-1280.jpg 1280w`} sizes="(max-width: 820px) 100vw, 780px" alt={x.heroAlt} width="1280" height="720" fetchPriority="high" decoding="async" />
            <h1>{x.name}</h1>
            <p className="lead">{x.tagline}</p>
            <p className="pt-who">{x.who}</p>
          </section>
          <ul className="pt-grid">
            <li>
              <a className="pt-tile live" href={x.studyHref}>
                <StudyMark h={58} />
                <b>{sh.study}</b>
                <span className="pt-go">{x.open} {lang === "ar" ? "←" : "→"}</span>
              </a>
            </li>
            {SECTIONS.map((c) => {
              const live = c.id === "visas-immigration";
              return (
                <li key={c.id}>
                  <a className={live ? "pt-tile live" : "pt-tile"} href={live ? (lang === "ar" ? "/visas" : "/en/visas") : x.sec(c.id)}>
                    <SectionMark id={c.id} h={58} />
                    <b>{sh[c.id]}</b>
                    {live ? <span className="pt-go">{x.open} {lang === "ar" ? "←" : "→"}</span> : <span className="pt-soon">{x.soon}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
          <section className="pt-photos" aria-labelledby="pt-photos-h">
            <h2 id="pt-photos-h">{x.photosTitle}</h2>
            <ul className="photo-strip">
              {PHOTO_PICKS.map((c) => (
                <li key={c}>
                  <a href={x.countryHref(c)}>
                    <img src={COUNTRY_INFO[c].photo[0].replace("/1280px-", "/960px-")} alt={COUNTRY_INFO[c].landmark[lang]} loading="lazy" decoding="async" />
                    <span>{COUNTRY_INFO[c].landmark[lang]}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="credit small">{x.photos}: {PHOTO_PICKS.map((c, i) => {
              const [, page, author, lic, licUrl] = COUNTRY_INFO[c].photo;
              return <span key={c}>{i > 0 ? (lang === "ar" ? "، " : ", ") : ""}<a href={page}>{author}</a> (<a href={licUrl}>{lic}</a>)</span>;
            })}</p>
          </section>
        </main>
        <footer className="foot pt-foot">
          <p className="foot-powered"><bdi>{x.powered}</bdi></p>
        </footer>
        <Analytics />
    </>
  );
}

// /soon/<id>: each coming-soon section has its own name and mark in the header (Hatem, 20 Nov), not the study brand.
// It uses the portal root layout, so the header and footer belong to Bawabat AlSafar, with a link back to its home.
export function SectionPortal({ id, lang }) {
  const x = TX[lang];
  const s = SECTION_TEXT[lang];
  const other = lang === "ar" ? `${BASE}/en/soon/${id}` : `${BASE}/soon/${id}`;
  const home = lang === "ar" ? "/" : "/en";
  return (
    <>
      <header className="top">
        <div className="top-in">
          <a href={home} className="brand"><SectionMark id={id} />{s.names[id]}</a>
          <div className="top-end"><a className="toplink" href={other} lang={lang === "ar" ? "en" : "ar"}>{x.other}</a></div>
        </div>
      </header>
      <main>
        <p className="crumbs"><a href={home}>{x.name}</a> {lang === "ar" ? "←" : "→"} {s.names[id]}</p>
        <SoonSection id={id} lang={lang} />
      </main>
      <footer className="foot">
        <div className="foot-brand">
          <p className="foot-name"><Mark /><a href={home}>{lang === "ar" ? "بوابة السفر | Bawabat AlSafar" : "Bawabat AlSafar | بوابة السفر"}</a></p>
          <p className="foot-tagline">{x.tagline}</p>
          <p className="foot-powered"><bdi>{x.powered}</bdi></p>
        </div>
      </footer>
      <Analytics />
    </>
  );
}
