// Alternatives to IELTS/TOEFL per university, from the university's own admission pages only.
import { progsAr } from "./arCount";
// duo = Duolingo English Test, moi = a previous degree taught fully in English (Medium of Instruction letter or a transcript that says so).
// Per level: b = bachelor, m = master. "yes" accepted · "no" not accepted · "case" decided case by case · null = not published in the source we checked.
// Reviewed 2027-01-01. The monthly review extends this list.
export const ALT_REVIEWED = "2027-01-01";

export const ENGLISH_ALT = {
  "Budapest University of Technology and Economics (BME)": {
    duo: { b: "yes", m: "yes" }, duoMin: "60", moi: { b: "yes", m: "yes" },
    note: { ar: "تقبل الجامعة Duolingo أو شهادة بأن دراستك كانت بالإنجليزية، أو امتحان إنجليزية إلكترونياً في نظام القبول الخاص بها. تطلب بعض الكليات أكثر من الحد العام.", en: "BME accepts Duolingo, a Medium of Instruction certificate, or its own online English entrance test. Some faculties ask for more than the general minimum." },
    src: "https://xplore.bme.hu/admission",
  },
  "Riga Technical University": {
    duo: { b: "yes", m: "yes" }, duoMin: "95", moi: { b: "yes", m: "yes" },
    note: { ar: "إذا كانت دراستك في الثانوية أو الجامعة بالإنجليزية، أرسل خطاب تأكيد من مدرستك أو جامعتك، إلا إذا كانت لغة الدراسة مكتوبة في الشهادة نفسها.", en: "If your school or university studies were in English, send a confirmation letter from them, unless your certificate already states the language of instruction." },
    src: "https://apply.rtu.lv/news/new/10-english-language-certificates-accepted-rtu",
  },
  "Vilnius University": {
    duo: { b: "yes", m: "yes" }, duoMin: null, moi: { b: "yes", m: "yes" },
    note: { ar: "Duolingo مقبول والدرجة المطلوبة تختلف حسب البرنامج (مثلاً 120 لبرامج البكالوريوس). إذا كانت شهادتك الجامعية بالإنجليزية تُعفى من الاختبار حسب صفحة البرنامج.", en: "Duolingo is accepted, with the score depending on the programme (e.g. 120 for some bachelor's). A university degree taught in English exempts you, per the programme page." },
    src: "https://www.vu.lt/en/studies/bachelor-studies/global-marketing",
  },
  "Warsaw University of Technology (WUT)": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "no", m: "yes" },
    note: { ar: "للماجستير: إذا كان البكالوريوس 100% بالإنجليزية (المحاضرات والامتحانات والمعامل) قد يقبلون خطاب لغة الدراسة. للبكالوريوس: خطاب المدرسة غير مقبول. Duolingo غير مقبول.", en: "For a master's: if your bachelor's was 100% in English (lectures, exams, labs), a medium-of-instruction letter may be accepted. For a bachelor's: a school letter is not accepted. Duolingo is not accepted." },
    src: "https://www.students.pw.edu.pl/Resources/Application-Glossary/English-Proficency",
  },
  "SGH Warsaw School of Economics": {
    duo: { b: null, m: null }, duoMin: null, moi: { b: null, m: "yes" },
    note: { ar: "يُقبل تأكيد (في كشف الدرجات أو شهادة من الجامعة) بأن لغة الدراسة في البكالوريوس كله كانت الإنجليزية.", en: "Confirmation (in the transcript or a university certificate) that your whole bachelor's was taught in English is accepted." },
    src: "https://www.sgh.waw.pl/en/how-demonstrate-your-proficiency-english",
  },
  "Universidad Carlos III de Madrid (UC3M)": {
    duo: { b: null, m: null }, duoMin: null, moi: { b: null, m: "yes" },
    note: { ar: "للماجستير: إذا كانت شهادتك الجامعية كلها بالإنجليزية فلن يطلبوا شهادة لغة، بشرط أن تقدّم ما يثبت ذلك.", en: "For a master's: if your whole university degree was taught in English, no language certificate is required, with proof." },
    src: "https://www.uc3m.es/ss/Satellite/Postgrado/en/TextoMixta/1371232538908",
  },
  "Maastricht University": {
    duo: { b: null, m: null }, duoMin: null, moi: { b: null, m: "yes" },
    note: { ar: "للماجستير: إذا كانت الإنجليزية هي لغة الدراسة الوحيدة في البكالوريوس أو الماجستير، تستوفي الشرط وترفع ما يثبت ذلك (حسب لائحة كلية الاقتصاد والأعمال SBE؛ وقد تختلف الكليات الأخرى).", en: "For a master's: if English was the sole language of instruction of your bachelor's or master's, you meet the requirement and upload proof (per the School of Business and Economics regulations; other faculties may differ)." },
    src: "https://www.maastrichtuniversity.nl/file/sbe-msc-eer-2025-2026defv2pdf",
  },
  "University of Antwerp (UAntwerpen)": {
    duo: { b: null, m: null }, duoMin: null, moi: { b: null, m: "case" },
    note: { ar: "للماجستير: قد تعفيك لجنة القبول إذا درست سنة دراسية على الأقل (60 ECTS) في برنامج بكالوريوس أو ماجستير بالإنجليزية. القرار حسب كل حالة.", en: "For a master's: the admissions board may exempt you if you studied at least one academic year (60 ECTS) in an English-taught bachelor's or master's. Decided case by case." },
    src: "https://www.uantwerpen.be/en/study/admission-and-enrolment/admission/master/admission-requirements/",
  },
  "University of Twente": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "no", m: "no" },
    note: { ar: "تقبل الجامعة الشهادات الموجودة في قائمتها فقط، ولا يوجد إعفاء حتى إذا كانت دراستك بالإنجليزية.", en: "Only the certificates on its list are accepted, and there are no waivers, even if you studied in English." },
    src: "https://www.utwente.nl/en/education/master/programmes/applied-mathematics/admission/admission-international",
  },
  "Tallinn University (TLU)": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "no", m: "no" },
    note: { ar: "تذكر الجامعة صراحة أنها لا تقبل Duolingo ولا خطاب لغة الدراسة.", en: "The university states it does not accept Duolingo or a medium-of-instruction letter." },
    src: "https://www.tlu.ee/en/proof-english-proficiency",
  },
  "University of Debrecen": {
    duo: { b: null, m: null }, duoMin: null, moi: { b: "yes", m: "yes" },
    note: { ar: "تطلب الجامعة شهادة إنجليزية B2 على الأقل من امتحان مراقَب، إلا إذا كانت دراستك الثانوية أو الجامعية بالإنجليزية وأثبتّ ذلك بشهادة لغة الدراسة. صفحة القبول لا تذكر Duolingo.", en: "The university asks for at least a B2 certificate from a proctored exam, unless your secondary or higher education was in English, proven with a medium of instruction certificate. The admission page does not mention Duolingo." },
    src: "https://edu.unideb.hu/p/application-procedure",
  },
  "Tallinn University of Technology (TalTech)": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "yes", m: "yes" },
    note: { ar: "لا تقبل الجامعة الاختبارات القصيرة عبر الإنترنت مثل Duolingo. تقبل دراسة سابقة كانت بالإنجليزية 100%، وترفع الشهادة أو إفادة التخرج التي تثبت ذلك.", en: "TalTech does not accept quick online tests such as Duolingo. Earlier studies taught 100% in English count, with the diploma or graduation certificate that confirms it." },
    src: "https://taltech.ee/en/language-requirements",
  },
  "University of Tartu": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "no", m: "no" },
    note: { ar: "تقبل الجامعة فقط TOEFL iBT و IELTS Academic و Cambridge و PTE Academic. الإعفاء فقط لمن درس بالإنجليزية في دول الاتحاد الأوروبي أو بريطانيا أو أمريكا أو كندا أو أستراليا أو نيوزيلندا وما شابهها، فالدراسة بالإنجليزية في بلد عربي لا تكفي.", en: "Only TOEFL iBT, IELTS Academic, Cambridge and PTE Academic are accepted. The exemption covers English-medium study in the EU/EEA, Switzerland, the UK, USA, Canada, Australia or New Zealand, so English-taught study in an Arab country does not count." },
    src: "https://www.ut.ee/requirements",
  },
  "Corvinus University of Budapest": {
    duo: { b: "yes", m: null }, duoMin: "100", moi: { b: "no", m: null },
    note: { ar: "للبكالوريوس: Duolingo مقبول بدرجة 100 على الأقل، ولا يكفي أن تكون لغة الدراسة السابقة الإنجليزية. للماجستير: لا تطلب الجامعة في العادة شهادة إنجليزية، ما عدا CEMS و MBA (تُفحص الإنجليزية في المقابلة).", en: "Bachelor's: Duolingo is accepted with at least 100, and English as the previous language of instruction is not enough. Master's: usually no English certificate is required, except CEMS and the MBA (English checked at the interview)." },
    src: "https://www.uni-corvinus.hu/post/landing-page/application/admissions-requirements/?lang=en",
  },
  "Aalto University": {
    duo: { b: null, m: "no" }, duoMin: null, moi: { b: null, m: "no" },
    note: { ar: "للماجستير تقبل الجامعة الطرق المذكورة في قائمتها فقط؛ الشهادة الجامعية بالإنجليزية تكفي فقط إذا درستها في دول الاتحاد الأوروبي أو بريطانيا أو أمريكا أو كندا أو أستراليا. للبكالوريوس بشهادة ثانوية أجنبية تقول صفحة الجامعة إنك لا تحتاج إلى نتيجة اختبار لغة.", en: "For master's only the methods on Aalto's list count; an English-taught degree counts only if done in the EU/EEA, UK, USA, Canada or Australia. For bachelor's with a foreign high-school diploma the university page says no language test result is required." },
    src: "https://aalto.fi/en/admission-services/language-requirements-in-masters-admissions",
  },
  "University of Groningen": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: null, m: "no" },
    note: { ar: "تقبل الجامعة Cambridge و IELTS و LanguageCert و Linguaskill و PTE و TOEFL iBT. للماجستير: البكالوريوس بالإنجليزية يُعفي فقط إذا درسته في أمريكا أو بريطانيا أو أيرلندا أو نيوزيلندا أو أستراليا أو كندا (ولكلية الحقوق قائمة أطول).", en: "Accepted tests: Cambridge, IELTS, LanguageCert, Linguaskill, PTE and TOEFL iBT. For a master's, an English-taught bachelor's exempts you only if done in the USA, UK, Ireland, New Zealand, Australia or Canada (the Faculty of Law has a longer list)." },
    src: "https://www.rug.nl/education/application-enrolment-tuition-fees/admission/procedures/application-informatie/with-non-dutch-diploma/master/master-language-requirements",
  },
  "Delft University of Technology": {
    duo: { b: null, m: "no" }, duoMin: null, moi: { b: null, m: "no" },
    note: { ar: "للماجستير تقبل الجامعة TOEFL iBT و IELTS Academic و Cambridge C1/C2 فقط، ولا تعفي إلا من درسوا في أستراليا أو كندا أو أيرلندا أو نيوزيلندا أو بريطانيا أو أمريكا، حتى لو كانت دراستك في بلد آخر بالإنجليزية.", en: "For a master's TU Delft accepts only TOEFL iBT, IELTS Academic and Cambridge C1/C2, and exempts only applicants who studied in Australia, Canada, Ireland, New Zealand, the UK or the US, even if your studies elsewhere were in English." },
    src: "https://tudelft.nl/onderwijs/toelating-en-aanmelding/msc-international-diploma/admission-requirements",
  },
  "Technical University of Denmark (DTU)": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "no", m: "no" },
    note: { ar: "تقبل DTU اختبارات IELTS Academic و TOEFL و Cambridge فقط. الدراسة السابقة بالإنجليزية لا تكفي إلا إذا كانت في أمريكا أو كندا أو أستراليا أو نيوزيلندا أو بريطانيا أو أيرلندا (أو شهادات مثل IB).", en: "DTU accepts only IELTS Academic, TOEFL and Cambridge. Previous English-taught study counts only if it was in the US, Canada, Australia, New Zealand, the UK or Ireland (or diplomas such as the IB)." },
    src: "https://www.dtu.dk/english/education/graduate/application-and-admission/entry-requirements/language-tests-and-certificates",
  },
  "Erasmus University Rotterdam": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "no", m: "case" },
    note: { ar: "Duolingo غير مذكور ضمن الاختبارات المقبولة. للماجستير: يُعفى من درس البرنامج كاملاً بالإنجليزية في دولة ناطقة بالإنجليزية، وغالباً البكالوريوس بالإنجليزية في جامعة بغرب أوروبا أو إسكندنافيا، بخطاب من الجامعة. للبكالوريوس: الإعفاء لـ IB و EB أو من درس سنتين ونصف على الأقل في دولة ناطقة بالإنجليزية.", en: "Duolingo is not among the accepted tests. For a master's: exempt if your whole programme was in English in an English-speaking country, and usually an English-taught bachelor's at a Western European or Scandinavian university, with a university letter. For a bachelor's: exemption only for IB/EB or at least 2.5 years of secondary school in an English-speaking country." },
    src: "https://www.eur.nl/en/master/international-public-management-and-public-policy/admission",
  },
  "Tilburg University": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "case", m: "case" },
    note: { ar: "Duolingo غير مذكور. للبكالوريوس: المدرسة الثانوية بالإنجليزية قد تُعفي (ليس التعليم المنزلي أو الإلكتروني). للماجستير: الإعفاء لمن أكمل شهادته كلها في أستراليا أو كندا (غير كيبيك) أو أيرلندا أو نيوزيلندا أو بريطانيا أو أمريكا. IELTS Online غير مقبول.", en: "Duolingo is not listed. For a bachelor's: English-medium secondary school may exempt you (not home or online schooling). For a master's: exempt if your whole degree was completed in Australia, Canada (not Quebec), Ireland, New Zealand, the UK or the US. IELTS Online is not accepted." },
    src: "https://www.tilburguniversity.edu/education/bachelors-programs/admissionrequirements/english-proficiency-requirements",
  },
  "Politecnico di Milano": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "yes", m: "yes" },
    note: { ar: "Duolingo غير مذكور. للبكالوريوس: لا يُطلب اختبار إذا كانت شهادتك الثانوية صادرة بالإنجليزية. للماجستير: يُعفى من درس البكالوريوس كاملاً بالإنجليزية، بوثيقة رسمية من الجامعة تقدّمها قبل صدور خطاب القبول.", en: "Duolingo is not listed. For a bachelor's: no test is needed if your school certificate was awarded in English. For a master's: exempt if your bachelor's was entirely taught in English, with an official university document submitted before the admission letter is issued." },
    src: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/foreign-qualification/application/list-of-documents-required-by-the-admissions-office",
  },
  "University College Cork (UCC)": {
    duo: { b: "yes", m: "yes" }, duoMin: "120", moi: { b: null, m: "case" },
    note: { ar: "Duolingo مقبول بدرجة 120 ولا تقل أي مهارة عن 110 (بعض برامج الطب والصحة تطلب أكثر)، وصالح سنتين. للدراسات العليا: الشهادة الجامعية من دولة تعتبرها الجامعة ناطقة بالإنجليزية تُقبل عادةً، وقد تطلب الجامعة إثباتاً إضافياً.", en: "Duolingo is accepted at 120 with no sub-score below 110 (some medicine and health programmes ask for more), valid for 2 years. For postgraduate study: a degree from a country UCC counts as English-speaking is normally accepted, and UCC may ask for more evidence." },
    src: "https://www.ucc.ie/en/study/comparison/english/postgraduate",
  },
  "Dublin City University (DCU)": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "case", m: "case" },
    note: { ar: "قبلت الجامعة Duolingo مؤقتاً للعام الدراسي 2021/2022 فقط (للتحقق إن كان ما زال مقبولاً). من أكمل تعليمه بالإنجليزية في دولة ناطقة بالإنجليزية قد يُقبل بدون اختبار.", en: "DCU accepted Duolingo only as a temporary measure for 2021/22 (to verify whether it is still accepted). Applicants educated through English in an English-speaking country may be accepted without a test." },
    src: "https://www.dcu.ie/registry/english-language-requirements-for-non-native-speakers-of-english-registry",
  },
  "Tampere University": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "case", m: "case" },
    note: { ar: "الاختبارات المقبولة: TOEFL iBT و IELTS Academic و PTE Academic و Cambridge C1/C2 و YKI. الإعفاء فقط للدراسة بالإنجليزية في فنلندا أو الاتحاد الأوروبي أو دول ناطقة بالإنجليزية محددة، بوثيقة رسمية تذكر لغة الدراسة.", en: "Accepted tests: TOEFL iBT, IELTS Academic, PTE Academic, Cambridge C1/C2 and YKI. Exemption only for English-taught study in Finland, the EU/EEA or listed English-speaking countries, with an official document stating the language of instruction." },
    src: "https://www.tuni.fi/en/tau/bachelors-programmes/language-requirements",
  },
  "Babeș-Bolyai University": {
    duo: { b: "no", m: "no" }, duoMin: null, moi: { b: "yes", m: "yes" },
    note: { ar: "Duolingo غير موجود في قائمة الشهادات المقبولة. تقبل الجامعة شهادة ثانوية أو جامعية أُكملت في الخارج بلغة دولية؛ وللبرامج الإنجليزية يجب أن تكون بالإنجليزية.", en: "Duolingo is not on the list of accepted certificates. BBU accepts a secondary or university diploma completed abroad in an international language; for English-taught programmes it must be in English." },
    src: "https://infoadmitere.ubbcluj.ro/en/reglementari/files/EN_Anexa_1_admitere.pdf",
  },
};

export const altFor = (university, level) => {
  const a = ENGLISH_ALT[university];
  if (!a) return null;
  const k = level === "bachelor" ? "b" : "m";
  const duo = a.duo[k], moi = a.moi[k];
  if (duo === null && moi === null) return null;
  return { duo, moi, duoMin: a.duoMin, note: a.note, src: a.src };
};

export const ALT_TEXT = {
  ar: {
    title: "الدراسة في أوروبا بدون IELTS",
    lead: "تقبل بعض الجامعات اختبار Duolingo English Test (أرخص ويُؤدى من المنزل)، أو تقبل أن تكون شهادتك السابقة بالإنجليزية بدلاً من IELTS و TOEFL. هنا الجامعات التي راجعنا صفحاتها الرسمية.",
    what: "ما هذه البدائل؟",
    duoDef: "Duolingo English Test: اختبار إنجليزية عبر الإنترنت تؤديه من المنزل، ونتيجته من 160.",
    moiDef: "خطاب لغة الدراسة، ويسمى بالإنجليزية Medium of Instruction: وثيقة من جامعتك أو مدرستك تفيد بأن الدراسة كلها كانت بالإنجليزية. وهو مفيد فقط إذا كان برنامجك كله يُدرَّس بالإنجليزية، مثل الأقسام والبرامج الإنجليزية في بعض الجامعات.",
    yesTitle: "جامعات تقبل بديلاً واحداً على الأقل",
    noTitle: "جامعات لا تقبل هذه البدائل",
    duo: "Duolingo", moi: "شهادة بأن دراستك كانت بالإنجليزية",
    st: { yes: "مقبول", no: "غير مقبول", case: "حسب الحالة", null: "غير منشور" },
    min: (n) => `من ${n}`,
    bachelor: "بكالوريوس", master: "ماجستير",
    progs: (n) => `${progsAr(n)} لدينا`,
    src: "المصدر",
    warn: "الشروط تتغير كل سنة، وتطلب بعض البرامج أكثر من شرط الجامعة العام. تأكد من صفحة البرنامج قبل التقديم. وقد تطلب السفارة إثبات لغة للتأشيرة حتى إذا أعفتك الجامعة.",
    reviewed: "آخر مراجعة",
    progLine: "بدائل IELTS في هذه الجامعة",
    more: "كل الجامعات التي تقبل بدائل",
  },
  en: {
    title: "Study in Europe without IELTS?",
    lead: "Some universities accept the Duolingo English Test (cheaper, taken at home), or a previous degree taught in English, instead of IELTS or TOEFL. These are the universities whose official pages we checked.",
    what: "What are these alternatives?",
    duoDef: "Duolingo English Test: an online English test you take at home, scored out of 160.",
    moiDef: "Medium of Instruction letter: a document from your university or school saying your whole programme was taught in English. It only works if your whole programme was taught in English, such as English-taught departments at some universities.",
    yesTitle: "Universities that accept at least one alternative",
    noTitle: "Universities that do not accept these alternatives",
    duo: "Duolingo", moi: "Degree taught in English",
    st: { yes: "Accepted", no: "Not accepted", case: "Case by case", null: "Not published" },
    min: (n) => `from ${n}`,
    bachelor: "Bachelor's", master: "Master's",
    progs: (n) => `${n} programmes on our site`,
    src: "Source",
    warn: "Rules change every year, and some programmes ask for more than the university's general rule. Check the programme page before applying. The embassy may still ask for proof of English for the visa even if the university exempts you.",
    reviewed: "Last reviewed",
    progLine: "Alternatives to IELTS at this university",
    more: "All universities that accept alternatives",
  },
};
