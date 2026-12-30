import { BASE } from "../lib/site";

// AI-generated hero pictures (ElevenLabs gpt-image-2.5, 30 Dec 2026). No people, no logos.
export const HERO_ALT = {
  study: {
    ar: "مكتب قرب نافذة مكتبة جامعية تاريخية عند الغروب، وعليه كتاب مفتوح وقبعة تخرج، ويظهر خلفه فناء الجامعة (صورة مولدة بالذكاء الاصطناعي)",
    en: "A desk by the window of a historic university library at sunset, with an open book and a graduation cap, the campus courtyard behind (AI-generated image)",
  },
  visas: {
    ar: "جواز سفر مفتوح عليه أختام دخول، بجانبه خريطة وقلم وكرة أرضية، وطائرة تقلع عند الغروب (صورة مولدة بالذكاء الاصطناعي)",
    en: "An open passport with entry stamps next to a map, a pen and a globe, with a plane taking off at sunset (AI-generated image)",
  },
  work: {
    ar: "مكتب عمل قرب نافذة تطل على مدينة أوروبية عند الشروق، وعليه حاسوب محمول وفنجان قهوة (صورة مولدة بالذكاء الاصطناعي)",
    en: "A work desk by a window over a European city at sunrise, with a laptop and a cup of coffee (AI-generated image)",
  },
  tourism: {
    ar: "حقيبة سفر وقبعة في شارع حجري قديم في بلدة متوسطية يطل على البحر (صورة مولدة بالذكاء الاصطناعي)",
    en: "A suitcase and a straw hat in an old cobbled street of a Mediterranean town overlooking the sea (AI-generated image)",
  },
};

export default function HeroPhoto({ name, lang = "ar", className = "hero-photo" }) {
  return (
    <img
      className={className}
      src={`${BASE}/${name}-hero-1280.jpg`}
      srcSet={`${BASE}/${name}-hero-720.jpg 720w, ${BASE}/${name}-hero-1280.jpg 1280w`}
      sizes="(max-width: 820px) 100vw, 900px"
      alt={HERO_ALT[name][lang === "en" ? "en" : "ar"]}
      width="1280"
      height="720"
      fetchPriority="high"
      decoding="async"
    />
  );
}
