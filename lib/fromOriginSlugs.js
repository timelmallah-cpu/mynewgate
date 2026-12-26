// Small origin list for client components (no programme data here).
export const FROM = {
  egypt: { o: "eg", cur: "EGP", ar: "مصر", people: "المصريين", en: "Egypt", demEn: "Egyptian" },
  "saudi-arabia": { o: "sa", cur: "SAR", ar: "السعودية", people: "السعوديين", en: "Saudi Arabia", demEn: "Saudi" },
  morocco: { o: "ma", cur: "MAD", ar: "المغرب", people: "المغاربة", en: "Morocco", demEn: "Moroccan" },
  jordan: { o: "jo", cur: "JOD", ar: "الأردن", people: "الأردنيين", en: "Jordan", demEn: "Jordanian" },
  algeria: { o: "dz", cur: "DZD", ar: "الجزائر", people: "الجزائريين", en: "Algeria", demEn: "Algerian" },
};
export const FROM_SLUGS = Object.keys(FROM);
export const slugOfOrigin = (o) => FROM_SLUGS.find((s) => FROM[s].o === o) || null;
