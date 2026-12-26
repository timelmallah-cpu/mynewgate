// French country and field names for client components (no programme data here).
export const FR_NAMES = {
  de: ["Allemagne", "en"], nl: ["Pays-Bas", "aux"], es: ["Espagne", "en"], be: ["Belgique", "en"], ee: ["Estonie", "en"], pl: ["Pologne", "en"],
  hu: ["Hongrie", "en"], ro: ["Roumanie", "en"], lv: ["Lettonie", "en"], lt: ["Lituanie", "en"], it: ["Italie", "en"], fi: ["Finlande", "en"],
  bg: ["Bulgarie", "en"], se: ["Suède", "en"], cz: ["Tchéquie", "en"], at: ["Autriche", "en"], fr: ["France", "en"], pt: ["Portugal", "au"],
  ie: ["Irlande", "en"], dk: ["Danemark", "au"], hr: ["Croatie", "en"], sk: ["Slovaquie", "en"], cy: ["Chypre", "à"], mt: ["Malte", "à"],
  no: ["Norvège", "en"], lu: ["Luxembourg", "au"], ch: ["Suisse", "en"], si: ["Slovénie", "en"], gr: ["Grèce", "en"], is: ["Islande", "en"],
  li: ["Liechtenstein", "au"], tr: ["Turquie", "en"], my: ["Malaisie", "en"], ca: ["Canada", "au"], au: ["Australie", "en"],
  nz: ["Nouvelle-Zélande", "en"], gb: ["Royaume-Uni", "au"], kr: ["Corée du Sud", "en"], jp: ["Japon", "au"],
};
export const frName = (c) => FR_NAMES[c]?.[0] || c;
export const frIn = (c) => `${FR_NAMES[c]?.[1] || "en"} ${frName(c)}`; // "en Allemagne", "aux Pays-Bas"

// French field names (both levels).
export const FR_FIELDS = {
  cs: "Informatique", ds: "Science des données et IA", business: "Gestion et commerce", economics: "Économie et finance",
  engineering: "Ingénierie", architecture: "Architecture", law: "Droit", health: "Santé publique", psychology: "Psychologie",
  politics: "Sciences politiques et sociales", media: "Médias et communication", education: "Éducation", environment: "Environnement",
  agriculture: "Agriculture", tourism: "Tourisme", science: "Sciences naturelles", humanities: "Langues et lettres", art: "Arts et design",
  sport: "Sciences du sport", food: "Sciences des aliments", socialwork: "Travail social", urban: "Urbanisme", medicine: "Médecine",
  dentistry: "Médecine dentaire", pharmacy: "Pharmacie", veterinary: "Médecine vétérinaire", nursing: "Soins infirmiers",
  physio: "Kinésithérapie et nutrition",
};
