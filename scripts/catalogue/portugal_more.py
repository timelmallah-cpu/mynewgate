# Portugal batch 2 (22 Nov 2026): ISEG (University of Lisbon) master's taught in English. Append-only (helpers.append_extra);
# re-run after portugal.py and se_pt_cy.py.
# Fees: University of Lisbon fee proposal of 28 May 2026 for international students (2027/2028 identical to 2026/2027),
# first year and later years; the 2027/2028 amounts still need the General Council's approval (للتحقق).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import NP
from helpers import add, append_extra

REVIEWED = "2026-11-22"
FEES = "https://www.ulisboa.pt/sites/default/files/documents/page/2026/deliberacaocgpropinas2026.pdf"
MA = []

MSC = ("ماجستير (Mestrado)", "Master's degree (Mestrado)")
S4 = ("4 فصول (سنتان)", "4 semesters (2 years)")
ADM = ("التقديم أونلاين على مراحل؛ يُطلب بكالوريوس في الاقتصاد أو المالية أو الإدارة أو الرياضيات التطبيقية أو ما يقاربها، وتقدير الملف حسب المعدل والخبرة", "Online application in phases; a bachelor's in economics, finance, management, applied mathematics or a related field, assessed on grades and experience")
DL = ("دفعة 2027/2028: المرحلة الأولى من 2 ديسمبر 2026 إلى 27 يناير 2027، والثانية حتى 31 مارس 2027، والثالثة حتى 18 مايو 2027 (لا يُنصح بالمرحلة الثالثة لغير الأوروبيين بسبب وقت التأشيرة)؛ رسوم الطلب 50 يورو", "2027/2028 intake: phase 1 from 2 December 2026 - 27 January 2027, phase 2 until 31 March 2027, phase 3 until 18 May 2027 (phase 3 is not recommended for non-EU applicants because of visa times); application fee €50")
# 2027/2028 phases from https://www.iseg.ulisboa.pt/secretaria/en/applications/masters-degree-applications/ (weekly review 12 Dec 2026)
DL27 = ("دفعة 2027/2028: المرحلة الأولى من 2 ديسمبر 2026 إلى 27 يناير 2027، والثانية حتى 31 مارس 2027، والثالثة حتى 18 مايو 2027 (لا يُنصح بالمرحلة الثالثة لغير الأوروبيين بسبب وقت التأشيرة)؛ رسوم الطلب 50 يورو", "2027/2028 intake: phase 1 from 2 December 2026 - 27 January 2027, phase 2 until 31 March 2027, phase 3 until 18 May 2027 (phase 3 is not recommended for non-EU applicants because of visa times); application fee €50")
EN = ("يُطلب إتقان ممتاز للإنجليزية كتابة وحديثاً (الحد الأدنى للشهادة غير منشور في المصدر)", "An excellent command of written and spoken English (minimum test score not published in the source)")
HOW = ("التقديم أونلاين على موقع ISEG، ثم دفع الرسوم وطلب تأشيرة الدراسة في القنصلية البرتغالية", "Apply online on ISEG's site, then pay the fees and apply for the study visa at the Portuguese consulate")


def fee(first, later):
    return (f"{first} يورو للسنة الأولى و{later} يورو للسنوات التالية للطلاب الدوليين (مقترح 2027/2028 مطابق لرسوم 2026/2027، للتحقق)",
            f"€{first} for the first year and €{later} for later years for international students (2027/2028 proposal identical to 2026/2027, to verify)")


def fee27(first, second):
    return (f"{first} يورو للسنة الأولى و{second} يورو للسنة الثانية للطلاب من خارج الاتحاد الأوروبي (رسوم 2027/2028 مؤقتة حتى تعتمدها جامعة لشبونة)",
            f"€{first} for the first year and €{second} for the second year for students from outside the EU (provisional 2027/2028 fees, subject to approval by the University of Lisbon)")


def ma(field, name, dur, f, other, src, dl=DL):
    add(MA, field, name, "ISEG - Lisbon School of Economics and Management, University of Lisbon", "Lisbon", MSC, dur, f, ADM, dl, EN, other, HOW, NP, NP, src, FEES)


ma("bus", "Master in Finance", S4, fee("8,000", "3,900"),
   ("المالية والأسواق والاستثمار بالإنجليزية بالكامل؛ ترتيبه 30 في تصنيف فايننشال تايمز حسب صفحة البرنامج", "Finance, markets and investment, fully in English; ranked 30th in the Financial Times ranking per the programme page"),
   "https://iseg.ulisboa.pt/en/study/masters/finance")
ma("econ", "Master in Economics", S4, fee27("5,000", "3,250"),
   ("الاقتصاد النظري والتطبيقي بالإنجليزية؛ المحاضرات مسائية؛ 25 مقعداً", "Theoretical and applied economics in English; evening classes; 25 places"),
   "https://www.iseg.ulisboa.pt/en/study/masters/economics/", dl=DL27)
ma("econ", "Master in Monetary and Financial Economics", S4, fee27("5,000", "3,250"),
   ("الاقتصاد النقدي والمالي والسياسة النقدية بالإنجليزية (بعض المواد الاختيارية بالبرتغالية)؛ المحاضرات مسائية؛ 25 مقعداً", "Monetary and financial economics and monetary policy in English (some electives in Portuguese); evening classes; 25 places"),
   "https://www.iseg.ulisboa.pt/study/masters/monetary-and-financial-economics/", dl=DL27)
ma("econ", "Master in Applied Econometrics and Forecasting", S4, fee27("4,100", "3,000"),
   ("الاقتصاد القياسي التطبيقي والتنبؤ وبرامج التحليل الكمي بالإنجليزية؛ 25 مقعداً", "Applied econometrics, forecasting and quantitative software, in English; 25 places"),
   "https://www.iseg.ulisboa.pt/study/masters/applied-econometrics-and-data-science/")
ma("econ", "Master in Mathematical Finance", S4, fee27("5,250", "3,500"),
   ("المالية الرياضية والحاسوبية والأساليب الكمية للصناعة المالية بالإنجليزية؛ 25 مقعداً", "Mathematical and computational finance and quantitative methods for the financial industry, in English; 25 places"),
   "https://www.iseg.ulisboa.pt/study/masters/mathematical-finance/")

if __name__ == "__main__":
    append_extra("البرتغال", "portugal", MA, REVIEWED)
    print("portugal_more:", len(MA), "master's")
