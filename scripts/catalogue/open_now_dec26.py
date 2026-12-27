# Programmes open now or opening soon (added 27 Dec 2026, Hatem: "ضيف"). Append-only (helpers.append_extra);
# re-run after the countries' own scripts (finland.py, denmark.py, sweden.py).
# Aalto University: master's application period for autumn 2027 is 7 December 2026 - 5 January 2027 (23:59 UTC+2),
# official "Apply to master's programmes" page; non-EU fees per academic year from the official tuition fee page
# (rights to study from 1 August 2025): technology €17,000, arts and architecture €20,000, multidisciplinary €17,000.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import NP
from helpers import add, append_extra

REVIEWED = "2026-12-27"
MA = {}
C = {"fi": ("فنلندا", "finland"), "dk": ("الدنمارك", "denmark"), "se": ("السويد", "sweden"), "nl": ("هولندا", "netherlands")}


def ma(cc, field, name, uni, city, deg, dur, fee, adm, dl, en, other, how, src, apply=None):
    add(MA.setdefault(cc, []), field, name, uni, city, deg, dur, fee, adm, dl, en, other, how, NP, NP, src, apply or src)


# ---------- Finland: Aalto University (Espoo) ----------
AALTO_DEG = ("ماجستير العلوم في التكنولوجيا (MSc Tech)", "Master of Science (Technology)")
AALTO_ARCH_DEG = ("ماجستير العلوم في العمارة", "Master of Science (Architecture)")
Y2 = ("سنتان بدوام كامل (120 ساعة معتمدة)", "2 years full-time (120 ECTS)")
AALTO_DL = ("لدفعة خريف 2027: التقديم من 7 ديسمبر 2026 حتى 5 يناير 2027 الساعة 23:59 بتوقيت UTC+2، عبر Studyinfo، ثم رفع المستندات خلال أيام بعد إغلاق التقديم حسب تعليمات الجامعة",
            "For autumn 2027: apply from 7 December 2026 to 5 January 2027, 23:59 UTC+2, in Studyinfo; documents are uploaded shortly after, as the university instructs")
AALTO_EN = ("حسب شروط اللغة العامة في Aalto لكل برامج الماجستير (IELTS أو TOEFL أو غيرهما؛ الحد الأدنى في صفحة التقديم الرسمية، للتحقق)",
            "Aalto's general language requirements for all master's programmes (IELTS, TOEFL or others; minimum scores on the official application page, to verify)")
AALTO_HOW = ("التقديم عبر Studyinfo.fi في فترة التقديم، مع رسوم طلب 100 يورو لغير الأوروبيين في فنلندا، ثم رفع المستندات المطلوبة. توجد منح محدودة في صورة إعفاء من الرسوم لأفضل المتقدمين",
             "Apply in Studyinfo.fi during the application period (a €100 application fee for non-EU applicants in Finland), then upload the required documents. A few tuition waivers go to the top applicants")
FEE17 = ("17,000 يورو سنوياً لغير الأوروبيين (رسوم Aalto للتكنولوجيا لمن يبدأ من أغسطس 2025 وما بعده)", "€17,000 a year for non-EU students (Aalto technology fee for studies starting from August 2025)")
FEE20 = ("20,000 يورو سنوياً لغير الأوروبيين (رسوم Aalto للفنون والعمارة لمن يبدأ من أغسطس 2025 وما بعده)", "€20,000 a year for non-EU students (Aalto arts and architecture fee for studies starting from August 2025)")
FEE17M = ("17,000 يورو سنوياً لغير الأوروبيين (رسوم برامج Aalto متعددة التخصصات لمن يبدأ من أغسطس 2025 وما بعده)", "€17,000 a year for non-EU students (Aalto multidisciplinary programme fee for studies starting from August 2025)")
REL = ("بكالوريوس في مجال قريب من البرنامج، ثم تقييم حسب معايير البرنامج", "A relevant bachelor's degree, then evaluation against the programme's criteria")

aalto = [
    ("cs", "Software and Service Engineering - Computer, Communication and Information Sciences", AALTO_DEG, FEE17,
     ("هندسة البرمجيات والخدمات الرقمية: تصميم وتطوير وتشغيل أنظمة البرمجيات", "Software and service engineering: designing, building and running software systems"),
     "https://www.aalto.fi/en/study-options/software-and-service-engineering-computer-communication-and-information-sciences-master-of-science"),
    ("ds", "Signal Processing and Data Science - Computer, Communication and Information Sciences", AALTO_DEG, FEE17,
     ("معالجة الإشارات وعلوم البيانات، مع تعلم الآلة وخوارزميات التحسين", "Signal processing and data science, with machine learning and optimisation"),
     "https://www.aalto.fi/en/study-options/signal-processing-and-data-science-computer-communication-and-information-sciences-master-of-science"),
    ("arch", "Architecture, Master of Science (Architecture)", AALTO_ARCH_DEG, FEE20,
     ("العمارة: تصميم بيئة مبنية مستدامة في سياقات حقيقية؛ يُطلب ملف أعمال حسب شروط البرنامج", "Architecture: designing sustainable built environments in real contexts; a portfolio is required as the programme states"),
     "https://www.aalto.fi/en/study-options/architecture-master-of-science-in-architecture"),
    ("urb", "Urban Studies and Planning in Real Estate Economics", AALTO_DEG, FEE17M,
     ("الدراسات والتخطيط العمراني بتركيز على اقتصاديات العقارات (برنامج متعدد التخصصات)", "Urban studies and planning with a real estate economics focus (multidisciplinary programme)"),
     "https://www.aalto.fi/en/study-options/urban-studies-and-planning-in-real-estate-economics-master-of-science-technology"),
    ("sci", "Life Science Technologies, Master of Science (Technology)", AALTO_DEG, FEE17,
     ("تقنيات علوم الحياة: الهندسة الحيوية والتصوير الطبي وعلوم الأعصاب وغيرها من المسارات", "Life science technologies: bioengineering, biomedical imaging, neuroscience and other majors"),
     "https://www.aalto.fi/study-options/masters-programme-in-life-science-technologies"),
    ("eng", "Automation and Electrical Engineering, Master of Science (Technology)", AALTO_DEG, FEE17,
     ("الأتمتة والهندسة الكهربائية: الأنظمة الذكية والطاقة والتحكم والروبوتات", "Automation and electrical engineering: smart systems, power, control and robotics"),
     "https://www.aalto.fi/study-options/masters-programme-in-automation-and-electrical-engineering"),
]
for field, name, deg, fee, other, src in aalto:
    ma("fi", field, name, "Aalto University", "Espoo", deg, Y2, fee, REL, AALTO_DL, AALTO_EN, other, AALTO_HOW, src)


# ---------- Denmark: Technical University of Denmark (DTU), Kongens Lyngby ----------
# Autumn intake: portal opens 1 December, non-EU deadline 15 January (application fee €100 for up to two programmes,
# language test by the same date); official DTU "Important dates and deadlines - Autumn" and "Application fee" pages.
# Fee: same official text as the DTU rows already in denmark.csv (€7,500 per semester).
DTU_DEG = ("ماجستير العلوم في الهندسة (MSc Eng)", "Master of Science in Engineering (MSc Eng)")
DTU_FEE = ("7,500 يورو للفصل الدراسي (30,000 يورو للبرنامج كاملاً)؛ ودفعة الفصل الأول قبل 1 مايو بدون تقسيط", "€7,500 per semester (€30,000 for the whole programme); the first semester is paid by 1 May, no instalments")
DTU_DL = ("لدفعة سبتمبر 2027: التقديم لغير الأوروبيين من 1 ديسمبر 2026 حتى 15 يناير 2027 (ومعه رسوم الطلب 100 يورو لبرنامجين كحد أقصى)",
          "For September 2027: non-EU applications from 1 December 2026 to 15 January 2027 (with the €100 application fee, which covers up to two programmes)")
DTU_EN = ("إثبات الإنجليزية (IELTS أو TOEFL أو CAE) قبل 15 يناير 2027؛ الدرجات المطلوبة في صفحة شروط DTU", "Proof of English (IELTS, TOEFL or CAE) by 15 January 2027; required scores on DTU's requirements page")
DTU_HOW = ("التقديم أونلاين على بوابة DTU ودفع رسوم الطلب. توجد منح إعفاء من الرسوم لعدد محدود من المتفوقين غير الأوروبيين لدفعة الخريف فقط، وتحتاج خطاباً شخصياً منفصلاً مع الطلب",
           "Apply online in the DTU portal and pay the application fee. A few tuition fee waivers go to excellent non-EU applicants for the autumn intake only; they need a separate personal statement with the application")
DTU_Y2 = ("سنتان (120 ساعة معتمدة)", "2 years (120 ECTS)")
DTU_BASE = "https://dtu.dk/english/education/graduate/msc-programmes/"
dtu = [
    ("ds", "MSc Human-Centered Artificial Intelligence", "human-centered-artificial-intelligence",
     ("بكالوريوس في تقنية المعلومات أو علوم الحاسب أو مجال قريب", "A bachelor's in ICT, computer science or a related field"),
     ("الذكاء الاصطناعي المتمحور حول الإنسان: تجربة المستخدم والأنظمة الذكية والوسائط الرقمية", "Human-centred AI: user experience, intelligent systems and digital media")),
    ("ds", "MSc Mathematical Modelling and Computation", "mathematical-modelling-and-computation", REL,
     ("النمذجة الرياضية والحوسبة لتطبيقات الصناعة والمال والطاقة والأحياء", "Mathematical modelling and computation for industry, finance, energy and biology")),
    ("bus", "MSc Business Analytics", "business-analytics", REL,
     ("تحليلات الأعمال: البيانات والتحسين ودعم القرار في الشركات", "Business analytics: data, optimisation and decision support in companies")),
    ("eng", "MSc Biomedical Engineering", "biomedical-engineering", REL,
     ("الهندسة الطبية الحيوية: الأجهزة والتصوير والإشارات الطبية", "Biomedical engineering: devices, imaging and medical signals")),
    ("eng", "MSc Wind Energy", "wind-energy", REL,
     ("طاقة الرياح: تصميم التوربينات ومزارع الرياح وأنظمتها", "Wind energy: turbines, wind farms and their systems")),
    ("env", "MSc Sustainable Energy Systems", "sustainable-energy-systems", REL,
     ("أنظمة الطاقة المستدامة، مع تخصصات منها أنظمة الطاقة الرقمية", "Sustainable energy systems, with specialisations such as digital energy systems")),
]
for field, name, slug, adm, other in dtu:
    ma("dk", field, name, "Technical University of Denmark (DTU)", "Kongens Lyngby", DTU_DEG, DTU_Y2, DTU_FEE, adm, DTU_DL, DTU_EN, other, DTU_HOW, DTU_BASE + slug)


# ---------- Sweden: KTH (Stockholm) and Chalmers (Gothenburg) ----------
# Autumn 2027 round on universityadmissions.se: 16 October 2026 - 15 January 2027; application fee SEK 900 and
# documents by 1 February 2027; results 1 April 2027 (Chalmers key dates page; same national round for KTH).
# KTH fees: each programme's official "Fees and scholarships" page (SEK 385,000 for the full programme; the general
# fees page, last changed 2 Sep 2026, says most two-year programmes cost SEK 385,000). KTH Scholarship: 1 Dec 2026 -
# 15 Jan 2027, KTH programme as first priority. Chalmers fees "from academic year 2027/28": SEK 95,000 per semester
# (380,000 for two years); Architectural Design, Urban Design, Human-Centred Design and Engineering SEK 135,000
# (540,000). First semester paid by 1 May 2027.
SE_DEG = ("ماجستير العلوم (MSc)", "Master of Science (MSc)")
SE_Y2 = ("سنتان (120 ساعة معتمدة)", "2 years (120 credits)")
SE_DL = ("من 16 أكتوبر 2026 حتى 15 يناير 2027 لدفعة خريف 2027 عبر universityadmissions.se؛ رسوم الطلب والمستندات حتى 1 فبراير 2027، والنتائج 1 أبريل 2027",
         "16 October 2026 - 15 January 2027 for autumn 2027, on universityadmissions.se; application fee and documents by 1 February 2027, results on 1 April 2027")
SE_EN = ("مستوى English 6 السويدي؛ الاختبارات والدرجات المقبولة منشورة في صفحة متطلبات الإنجليزية على universityadmissions.se",
         "Swedish English 6 level; accepted tests and scores are listed on universityadmissions.se's English requirements page")
SE_ADM = ("بكالوريوس في مجال قريب، مع المقررات المطلوبة المذكورة في صفحة البرنامج", "A bachelor's in a related field, with the prerequisite courses listed on the programme page")
KTH_HOW = ("طلب أونلاين على universityadmissions.se ورفع الشهادات وإثبات الإنجليزية، مع رسوم طلب 900 كرونة سويدية. منحة KTH تغطي المصاريف كاملة: التقديم عليها من 1 ديسمبر 2026 حتى 15 يناير 2027، بشرط أن يكون برنامج KTH اختيارك الأول",
           "Apply online at universityadmissions.se and upload your degree and English proof, with a SEK 900 application fee. The KTH Scholarship covers the full tuition: apply 1 December 2026 - 15 January 2027, with the KTH programme as your first choice")
CH_HOW = ("طلب أونلاين على universityadmissions.se ورفع الشهادات وإثبات الإنجليزية، مع رسوم طلب 900 كرونة سويدية. منح Chalmers للمتقدمين الذين يدفعون المصاريف: التقديم من منتصف ديسمبر 2026 حتى 1 فبراير 2027. قسط الفصل الأول يُدفع قبل 1 مايو 2027",
          "Apply online at universityadmissions.se and upload your degree and English proof, with a SEK 900 application fee. Chalmers scholarships for fee-paying applicants: apply mid-December 2026 to 1 February 2027. The first semester's fee is due by 1 May 2027")
KTH_FEE = ("385,000 كرونة سويدية للبرنامج كاملاً لغير الأوروبيين (صفحة رسوم البرنامج الرسمية)", "SEK 385,000 for the full programme for non-EU students (the programme's official fees page)")
CH_FEE = ("95,000 كرونة سويدية للفصل الدراسي لغير الأوروبيين من العام الدراسي 2027/28 (380,000 للبرنامج كاملاً)", "SEK 95,000 per semester for non-EU students from academic year 2027/28 (SEK 380,000 for the whole programme)")
CH_FEE_D = ("135,000 كرونة سويدية للفصل الدراسي لغير الأوروبيين من العام الدراسي 2027/28 (540,000 للبرنامج كاملاً)", "SEK 135,000 per semester for non-EU students from academic year 2027/28 (SEK 540,000 for the whole programme)")
KB = "https://www.kth.se/en/studies/master/"
kth = [
    ("ds", "Master's Programme in Machine Learning", KB + "machine-learning/fees-machine-learning-1.909974",
     ("تعلم الآلة: النماذج والخوارزميات وتطبيقاتها في الرؤية واللغة والبيانات", "Machine learning: models, algorithms and their use in vision, language and data")),
    ("cs", "Master's Programme in Cybersecurity", KB + "cybersecurity/fees-and-scholarships-for-cybersecurity-1.1076014",
     ("الأمن السيبراني: حماية الشبكات والأنظمة والبرمجيات", "Cybersecurity: protecting networks, systems and software")),
    ("eng", "Master's Programme in Systems, Control and Robotics", "https://www.kth.se/en/2.985/systems-control-robotics/fees-and-scholarships-for-systems-control-and-robotics-1.910011",
     ("الأنظمة والتحكم والروبوتات والمركبات ذاتية القيادة", "Systems, control, robotics and autonomous vehicles")),
    ("env", "Master's Programme in Sustainable Energy Engineering", KB + "sustainable-energy-engineering/fees-and-scholarships-for-sustainable-energy-engineering-1.910353",
     ("هندسة الطاقة المستدامة: الطاقة المتجددة وكفاءة الطاقة وأنظمتها", "Sustainable energy engineering: renewables, efficiency and energy systems")),
    ("env", "Master's Programme in Sustainable Technology", KB + "sustainable-technology/fees-and-scholarships-for-sustainable-technology-1.909867",
     ("التكنولوجيا المستدامة: تقييم الأثر البيئي وحلول الاستدامة في الصناعة والمدن", "Sustainable technology: environmental assessment and sustainability solutions for industry and cities")),
    ("cs", "Master's Programme in Interactive Media Technology", KB + "interactive-media-technology/fees-interactive-media-technology-1.909979",
     ("تكنولوجيا الوسائط التفاعلية: تصميم التفاعل والصوت والصورة والواقع الافتراضي", "Interactive media technology: interaction design, sound, graphics and virtual reality")),
    ("bus", "Master's Programme in Real Estate and Construction Management", KB + "real-estate-and-construction-management/fees-and-scholarships-for-real-estate-and-construction-management-1.909861",
     ("إدارة العقارات والتشييد: الاستثمار العقاري وإدارة المشروعات", "Real estate and construction management: property investment and project management")),
    ("sci", "Master's Programme in Molecular Biotechnology and Bioinformatics", KB + "molecular-biotechnology-and-bioinformatics/fees-and-scholarships-for-molecular-biotechnology-and-bioinformatics-1.1403961",
     ("التقنية الحيوية الجزيئية والمعلوماتية الحيوية", "Molecular biotechnology and bioinformatics")),
    ("ph", "Master's Programme in Technology, Work and Health", KB + "technology-work-health/fees-and-scholarships-for-technology-work-and-health-1.910284",
     ("التكنولوجيا والعمل والصحة: بيئة العمل والسلامة والصحة المهنية", "Technology, work and health: ergonomics, safety and occupational health")),
]
for field, name, src, other in kth:
    ma("se", field, name, "KTH Royal Institute of Technology", "Stockholm", SE_DEG, SE_Y2, KTH_FEE, SE_ADM, SE_DL, SE_EN, other, KTH_HOW, src)

CB = "https://www.chalmers.se/en/education/find-masters-programme/"
chalmers = [
    ("ds", "Artificial Intelligence, MSc", "artificial-intelligence-msc", CH_FEE, ("الذكاء الاصطناعي وتعلم الآلة وتصميم أنظمة الذكاء الاصطناعي", "Artificial intelligence, machine learning and the design of AI systems")),
    ("cs", "Computer Science, MSc", "computer-science-msc", CH_FEE, ("علوم الحاسب: الخوارزميات واللغات والأنظمة", "Computer science: algorithms, languages and systems")),
    ("cs", "Software Engineering, MSc", "software-engineering-msc", CH_FEE, ("هندسة البرمجيات وتطوير الأنظمة الكبيرة", "Software engineering and developing large systems")),
    ("cs", "Computing Systems, MSc", "computing-systems-msc", CH_FEE, ("أنظمة الحوسبة: معمارية الحاسب والشبكات والأمن السيبراني", "Computing systems: computer architecture, networks and cybersecurity")),
    ("ds", "Mathematics, Statistics and Data Science, MSc", "mathematics-statistics-and-data-science-msc", CH_FEE, ("الرياضيات والإحصاء وعلوم البيانات", "Mathematics, statistics and data science")),
    ("env", "Energy Systems, MSc", "energy-systems-msc", CH_FEE, ("أنظمة الطاقة: النمذجة والتحسين لمستقبل طاقة مستدام", "Energy systems: modelling and optimisation for a sustainable energy future")),
    ("env", "Industrial Ecology, MSc", "industrial-ecology-msc", CH_FEE, ("البيئة الصناعية: الاستدامة في الإنتاج والاستهلاك", "Industrial ecology: sustainability in production and consumption")),
    ("eng", "Biomedical Engineering, MSc", "biomedical-engineering-msc", CH_FEE, ("الهندسة الطبية الحيوية: الأجهزة والتصوير الطبي", "Biomedical engineering: devices and medical imaging")),
    ("sci", "Biotechnology, MSc", "biotechnology-msc", CH_FEE, ("التقنية الحيوية", "Biotechnology")),
    ("bus", "Technology and Innovation Management, MSc", "technology-and-innovation-management-msc", CH_FEE, ("إدارة التكنولوجيا والابتكار", "Technology and innovation management")),
    ("bus", "Entrepreneurship and Business Design, MSc", "entrepreneurship-and-business-design-msc", CH_FEE, ("ريادة الأعمال وتصميم نماذج الأعمال", "Entrepreneurship and business design")),
    ("arch", "Architectural Design, MSc", "architectural-design-msc", CH_FEE_D, ("التصميم المعماري؛ يُطلب ملف أعمال حتى 15 يناير 2027", "Architectural design; a portfolio is due by 15 January 2027")),
    ("urb", "Urban Design, MSc", "urban-design-msc", CH_FEE_D, ("التصميم العمراني؛ يُطلب ملف أعمال حتى 15 يناير 2027", "Urban design; a portfolio is due by 15 January 2027")),
]
for field, name, slug, fee, other in chalmers:
    ma("se", field, name, "Chalmers University of Technology", "Gothenburg", SE_DEG, SE_Y2, fee, SE_ADM, SE_DL, SE_EN, other, CH_HOW, CB + slug + "/")


# ---------- Netherlands: University of Twente (Enschede) ----------
# Non-EU (visa nationality) deadline for September 2027: complete application in Osiris before 1 May 2027;
# applications open from 1 October 2026 in Studielink (official master's deadlines page). Fees for the September
# intake, official programme tuition pages: higher rate EUR 22,320 (2027/28, EUR 21,700 in 2026/27), lower rate
# EUR 18,720 (2027/28, EUR 18,200); the higher/lower lists are on each programme's tuition-fee page.
# Electrical Engineering factsheet: EUR 22,320 for 2027/2028, non-EU 1 May 2027 (Sept) / 1 October 2026 (Feb).
UT_DEG = ("ماجستير العلوم (MSc)", "Master of Science (MSc)")
UT_Y2 = ("سنتان بدوام كامل", "2 years full-time")
UT_DL = ("لدفعة سبتمبر 2027 لغير الأوروبيين: التقديم من 1 أكتوبر 2026 حتى 1 مايو 2027 (طلب كامل بكل المرفقات عبر Studielink ثم Osiris)",
         "For September 2027, non-EU applicants: 1 October 2026 - 1 May 2027 (complete application with all uploads, via Studielink then Osiris)")
UT_EN = ("IELTS أكاديمي 6.5 على الأقل ولا يقل أي جزء عن 6.0 أو ما يعادله، والشهادة لا يزيد عمرها عن سنتين؛ بعض البرامج قد تطلب أكثر (صفحة القبول)",
         "IELTS Academic at least 6.5 with no section below 6.0, or equivalent, not older than two years; some programmes may ask more (admission page)")
UT_HOW = ("التقديم عبر Studielink ثم رفع المستندات في Osiris. قد تُطلب رسوم طلب 100 يورو لحملة الشهادات غير الهولندية حسب الكلية. منحة NL Scholarship (5,000 يورو للسنة الأولى) ومنح الجامعة لغير الأوروبيين المتفوقين",
          "Apply in Studielink, then upload documents in Osiris. A €100 application fee may apply for non-Dutch degrees, depending on the faculty. The NL Scholarship (€5,000 for the first year) and university scholarships go to excellent non-EU applicants")
UT_HI = ("22,320 يورو سنوياً لغير الأوروبيين في 2027/2028 (21,700 يورو في 2026/2027)، الفئة الأعلى", "€22,320 a year for non-EU students in 2027/2028 (€21,700 in 2026/2027), higher rate")
UT_LO = ("18,720 يورو سنوياً لغير الأوروبيين في 2027/2028 (18,200 يورو في 2026/2027)، الفئة الأقل", "€18,720 a year for non-EU students in 2027/2028 (€18,200 in 2026/2027), lower rate")
UB = "https://www.utwente.nl/en/education/master/programmes/"
twente = [
    ("eng", "Embedded Systems", "embedded-systems/tuition-fees/", UT_HI, ("الأنظمة المدمجة: العتاد والبرمجيات معاً في الأجهزة الذكية", "Embedded systems: hardware and software together in smart devices")),
    ("eng", "Electrical Engineering", "electrical-engineering/programme/factsheet", UT_HI, ("الهندسة الكهربائية: الإلكترونيات والرقائق المتقدمة والطاقة", "Electrical engineering: electronics, advanced chips and energy")),
    ("eng", "Chemical Science & Engineering", "chemical-engineering/admission/tuitionfees", UT_HI, ("العلوم والهندسة الكيميائية: العمليات والمواد الجديدة", "Chemical science and engineering: new processes and materials")),
    ("env", "Sustainable Energy Technology", "sustainable-energy-technology/admission/application-fee/", UT_HI, ("تكنولوجيا الطاقة المستدامة لمستقبل بلا وقود أحفوري", "Sustainable energy technology for a future without fossil fuels")),
    ("eng", "Humanitarian Engineering", "humanitarian-engineering/finance/", UT_HI, ("الهندسة الإنسانية: حلول تقنية واجتماعية للأزمات والمجتمعات المهمشة", "Humanitarian engineering: socio-technical solutions for crises and underserved communities")),
    ("bus", "Business Administration", "business-administration/tuition-fees/", UT_LO, ("إدارة الأعمال، مع رسوم طلب 100 يورو من دفعة سبتمبر 2027", "Business administration, with a €100 application fee from the September 2027 intake")),
    ("pol", "European Studies", "european-studies/admission/international/", UT_LO, ("الدراسات الأوروبية: السياسات العامة والحوكمة في أوروبا", "European studies: public policy and governance in Europe")),
]
for field, name, path, fee, other in twente:
    ma("nl", field, name, "University of Twente", "Enschede", UT_DEG, UT_Y2, fee, SE_ADM, UT_DL, UT_EN, other, UT_HOW, UB + path)


if __name__ == "__main__":
    for cc, lst in MA.items():
        append_extra(C[cc][0], C[cc][1], lst, REVIEWED)
    print("open_now_dec26:", sum(map(len, MA.values())), "master's")
