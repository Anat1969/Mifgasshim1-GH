/* מחברת הקורס של מפגש ב: מבחן התב"ע.
   מסלול טורי: שלב נבנה, נבדק, ורק אז נפתח הבא.
   הפרומפטים של שלבי הבנייה נקראים מ-assets/prompts-b.js, המקור היחיד שלהם.
   הסימונים, ההערות והפרטים נשמרים בדפדפן של הסטודנט בלבד. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = "mifgasshim1:nb1";
  var BUILD = window.BUILD_PROMPTS || [];
  function bp(id) { var b = BUILD.filter(function (x) { return x.id === id; })[0]; return b ? b.x : ""; }

  /* פרומפט החילוץ לתכנית אמיתית: אותו נוסח כמו "חילוץ הזכויות מהמסמכים" באפליקציה (PROMPTS.p1h ב-app.js). */
  var EXTRACT = 'אתה מנתח תב"ע ישראלית. קלט: כל מסמכי התכנית שהועלו (הוראות, תשריט, טבלת זכויות, נספחים) ומספר המגרש או תא השטח.\n1. אתר ופענח את המגרש בטבלת הזכויות ובתשריט. אם הם לא מסכימים, עצור והצג את הסתירה.\n2. חלץ לכל מגרש: שטח מגרש; תכסית מרבית; אחוזי בנייה מרביים (ציין אם מוגדרים כשטח כולל או מפוצלים לעיקרי ושירות, לפי תקנות חישוב השטחים, התשנ"ב-1992); מספר קומות מרבי מעל ומתחת לקרקע; גובה מרבי והגדרתו; קווי בניין קדמי, צדדי ואחורי; מספר יח"ד מרבי וצפיפות; שימושים מותרים; דרישות חניה.\n3. לכל ערך החזר: ערך, יחידה, מקור (מסמך, עמוד, סעיף או תא), ורמת ודאות: מלאה, חלקית או חסרה.\n4. בצע בדיקות עקביות: רכיבי השטח מסתכמים לסה"כ; אחוזי הבנייה תואמים לשטחים; שטח השייפ תואם לשטח הטבלה בסטייה עד 0.5%.\n5. אל תנחש ערך חסר. סמן "לא נמצא" ורשום איזה מסמך לבדוק.\n6. הפלט: טבלה אחת, וממצאי עקביות בסוף.\n7. בסיום הוסף רשימה קצרה לקליטה בכלי, שורה לכל ערך, בדיוק במבנה הזה:\nשטח מגרש: [מספר] | מקור: [מסמך, עמוד, סעיף]\nתכסית מרבית: [מספר] | מקור: [...]\nאחוזי בנייה: [מספר] | מקור: [...]\nקומות מרבי: [מספר] | מקור: [...]\nגובה מרבי: [מספר] | מקור: [...]\nקו בניין קדמי: [מספר] | מקור: [...]\nקו בניין צדדי: [מספר] | מקור: [...]\nקו בניין אחורי: [מספר] | מקור: [...]\nיח"ד מרבי: [מספר] | מקור: [...]\nחניה: [הדרישה במילים] | מקור: [...]\nערך שלא נמצא: כתוב "לא נמצא".';

  var FIX = "בשלב האחרון משהו לא עובד כמו שביקשתי.\nמה ביקשתי: [העתיקו לכאן את השורה מבדיקת הקבלה שלא עברה].\nמה קורה בפועל: [תארו מה רואים במסך].\nתקן רק את זה, בלי לשנות שלבים אחרים. בסוף אמור לי מה שינית ואיך לבדוק.";

  var GROUPS = [
    { id: "prep", t: "הכנה", s: "חשבונות וחיבורים" },
    { id: "learn", t: "נלמד", s: "מהתב\"ע למגרש" },
    { id: "understand", t: "נבין", s: "דרישות וחלופות" },
    { id: "do", t: "נעשה", s: "הכרעה, בדיקה ומסירה" },
    { id: "next", t: "המשך", s: "תכנית אמיתית" }
  ];

  /* סוג הפרומפט: tested = הורץ כלשונו בבדיקה שמתועדת באפליקציה. draft = נוסח מוצע שלא נבדק בהרצה. */
  var STEPS = [
    {
      g: "prep", t: "שלושה חשבונות ושלושה חיבורים",
      line: "==בלי החיבורים אין לאן לבנות.==",
      what: "מכינים את שולחן העבודה: איפה נכתב הקוד, איפה הוא נשמר, ואיפה הוא חי ברשת.",
      io: [["קלט", "שלושה חשבונות"], ["פלט", "ריפו ריק עם כתובת חיה"]],
      acts: [
        "**Claude:** חשבון עם גישה ל-Claude Code, בכתובת claude.ai/code. שם נכתב הקוד.",
        "**GitHub:** חשבון, ובו ריפו חדש וריק עם קובץ README. שם הקוד נשמר.",
        "**Vercel:** חשבון, בכניסה דרך GitHub. שם האפליקציה חיה ברשת.",
        "**חיבור 1, Claude ל-GitHub:** מחברים את GitHub בתוך Claude Code, ומאשרים גישה לריפו החדש.",
        "**חיבור 2, Vercel ל-GitHub:** ב-Vercel מוסיפים פרויקט חדש, ובוחרים את הריפו.",
        "**חיבור 3, הכתובת החיה:** מעתיקים את הכתובת ש-Vercel נתן, ושומרים אותה ב\"סיכום והגשה\"."
      ],
      checks: [
        "נכנסתי ל-Claude Code, ואני רואה מסך לפתיחת שיחה חדשה.",
        "יש לי ריפו חדש ב-GitHub, עם קובץ README.",
        "הריפו שלי מופיע ברשימת הריפו ב-Claude Code.",
        "הפרויקט ב-Vercel מחובר לריפו.",
        "הכתובת החיה נפתחת בדפדפן (גם אם הדף עדיין ריק)."
      ],
      tips: [
        "הריפו לא מופיע ב-Claude Code: החיבור ל-GitHub אושר רק לחלק מהריפו. מוסיפים את הריפו החדש בהרשאות.",
        "הכתובת החיה מציגה שגיאה לפני השלב הראשון: זה תקין, עוד אין קובץ index.html.",
        "סדר הלחיצות בשלושת האתרים משתנה מעת לעת. לכן השלב מנוסח לפי התוצאה שצריכה להתקבל, ולא לפי שמות כפתורים."
      ]
    },
    {
      g: "learn", t: "אפיון ושלד", b: "b0",
      line: "==קודם השלד, אחר כך התוכן.==",
      what: "הפרומפט הראשון מגדיר מי אני, מה האפליקציה עושה, ואיך המסך בנוי. נבנה רק השלד.",
      io: [["קלט", "פרומפט האפיון"], ["פלט", "שלד עם שלושה שלבים"]],
      checks: [
        "שם האפליקציה מופיע בראש המסך: מהתב\"ע לחלופה.",
        "מוצגים שלושה שלבים: מסמכים ומגרש, דרישות וחלופות, הכרעה.",
        "שלב 2 לא נפתח לפני ששלב 1 הושלם.",
        "הכול בעברית, מימין לשמאל.",
        "המסך לבן, אפור ושחור, בלי אייקונים ובלי אמוג'י."
      ],
      tips: [
        "נבנה יותר מהשלד: לא מתקנים. ממשיכים, והשלבים הבאים יסדרו את התוכן.",
        "המסך באנגלית או משמאל לימין: מבקשים במפורש \"הכול בעברית, מימין לשמאל\"."
      ]
    },
    {
      g: "learn", t: "מסמכים ומודל התכנית", b: "b1",
      line: "==התכנית נראית לפני שהיא נקראת.==",
      what: "מעלים את מסמכי התב\"ע, ומקבלים מודל תלת-ממדי של הקו הכחול והמגרשים.",
      io: [["קלט", "מסמכי התב\"ע"], ["פלט", "מודל הקו הכחול והמגרשים"]],
      checks: [
        "כפתורי ההעלאה כתובים בעברית: הוראות, תשריט, טבלת זכויות.",
        "לפני טעינת מסמכים, המודל לא מוצג.",
        "\"טעינת תכנית לדוגמה\" מציג את המודל, עם התווית \"דוגמה\".",
        "רואים את הקו הכחול, דרך, וחמישה מגרשים ממוספרים: 631 עד 635.",
        "המודל מסתובב ומתקרב בעכבר."
      ],
      tips: [
        "כפתור ההעלאה באנגלית (Choose File): בהרצת הבדיקה זה קרה, ולכן הדרישה לכיתוב בעברית נוספה לפרומפט. אם זה חוזר, מבקשים שוב.",
        "המודל ריק או שחור: מבקשים לבדוק את הטעינה של three.js ואת שגיאות הדפדפן.",
        "האפליקציה לא קוראת את הקבצים. זה מכוון: בשלב הזה עובדים על נתוני הדוגמה."
      ]
    },
    {
      g: "learn", t: "מגרש, טבלה 5 והבניין", b: "b2",
      line: "==מספר מגרש אחד מפעיל את כל הזכויות.==",
      what: "מקלידים מספר מגרש. המצלמה מתבייתת עליו, מוצגת שורת הזכויות, ונבנה בניין לפי טבלה 5.",
      io: [["קלט", "מספר מגרש"], ["פלט", "טבלה 5 והבניין"]],
      checks: [
        "הקלדת 633 מזיזה את המצלמה אל המגרש, והוא מודגש.",
        "גם לחיצה על מגרש במודל בוחרת אותו.",
        "שורת טבלה 5 של 633: שטח 2,000 מ\"ר, תכסית 35%, אחוזי בנייה 250%, 8 קומות, גובה 28 מ', קווי בניין 5, 4 ו-4, ו-40 יח\"ד.",
        "הבניין יושב בתוך קווי הבניין, והחזית פונה אל הדרך.",
        "מספר מגרש שלא קיים, למשל 999, מקבל הודעה ברורה."
      ],
      tips: [
        "הבניין חורג מהמגרש: מבקשים לבדוק שהמסה נבנית בתוך קווי הבניין, ושהקו הקדמי הוא הצד שפונה לדרך.",
        "המספרים בטבלה שונים מהפרומפט: מעתיקים לבינה את השורה מהפרומפט ומבקשים להשוות."
      ]
    },
    {
      g: "understand", t: "דרישות המערכת והיזם", b: "b3",
      line: "==חלופה טובה מתחילה מרשימת דרישות אחת.==",
      what: "אוספים דרישות משני כיוונים: המערכת (הנחיות, אוגדן, תקנות) והיזם (טקסט, הקלטה, יעדים).",
      io: [["קלט", "דרישות המערכת והיזם"], ["פלט", "רשימת דרישות עם מקור"]],
      checks: [
        "שלושה מקורות: הנחיות מרחביות, אוגדן הדרישות, תקנות התכנון והבנייה. לכל אחד \"חיבור\" ו\"העלאת קובץ\".",
        "חיבור של מקור מוסיף את הדרישות שלו. קובץ שהועלה רק נשמר.",
        "ברירות המחדל של היזם במגרש 633: יעד 32 יח\"ד, 90 מ\"ר ליח\"ד, עדיפות למיצוי זכויות.",
        "\"איסוף הדרישות\" מפיק רשימה ממוספרת, מחולקת למערכת וליזם, עם מקור לכל דרישה.",
        "הרשימה מופקת גם כשלא חובר אף מקור."
      ],
      tips: [
        "כפתור ההקלטה לא מופיע: הדפדפן לא תומך בזיהוי דיבור. זה תקין לפי הפרומפט. ההקלטה לא נבדקה בהרצת הבדיקה.",
        "יעד היח\"ד שונה מ-32: היעד הוא 80% מ-40 יח\"ד. מבקשים לתקן את ברירת המחדל.",
        "הדרישות הן דרישות לדוגמה, ולא ציטוט מההנחיות, מהאוגדן או מהתקנות."
      ]
    },
    {
      g: "understand", t: "שלוש חלופות", b: "b4",
      line: "==אותן זכויות, שלוש צורות שונות.==",
      what: "לחיצה אחת מפיקה שלוש חלופות בינוי שממצות את הזכויות: רחבה ונמוכה, צרה וגבוהה, מדורגת.",
      io: [["קלט", "יצירת שלוש חלופות"], ["פלט", "שלושה מודלים זה לצד זה"]],
      checks: [
        "שלושה מודלים זה לצד זה, באותו קנה מידה, באפור.",
        "חלופה א במגרש 633: שטח קומה 700 מ\"ר, 7 קומות.",
        "חלופה ב במגרש 633: שטח קומה 620 מ\"ר, 8 קומות.",
        "חלופה ג מדורגת: 4 קומות רחבות ומעליהן 4 קומות בנסיגה.",
        "מתחת לכל מודל: משפט שמייחד אותה, ושמונה פרמטרים, משטח קומה ועד מקומות חניה."
      ],
      tips: [
        "המספרים של חלופה א שונים: בהרצה הראשונה היא הוגדרה בסתירה למספרים. הכלל שתוקן: מספר הקומות מעוגל למטה.",
        "המודלים בצבע: צבע מופיע רק אחרי ההכרעה. מבקשים להשאיר אפור בשלב הזה.",
        "חלופה לא עומדת ברוחב המזערי: \"רוחב החזית\" הוא הרוחב שבין קווי הבניין הצדדיים."
      ]
    },
    {
      g: "do", t: "הכרעה", b: "b5",
      line: "==ההכרעה היא חישוב שאפשר לבדוק.==",
      what: "הכלי מדרג את החלופות לפי מיצוי, עדיפות היזם ועמידה בבדיקות, ובוחר אחת עם נימוק.",
      io: [["קלט", "בחירת החלופה האידיאלית"], ["פלט", "הכרעה מנומקת"]],
      checks: [
        "לכל חלופה: אחוז מיצוי, יתרון אחד וחיסרון אחד.",
        "המודלים נצבעים ברמזור: ירוק, צהוב או אדום.",
        "בברירות המחדל של מגרש 633 נבחרת חלופה ב.",
        "משפט ההכרעה כולל את המספרים שהכריעו.",
        "\"התחלה מחדש\" מחזיר לתחילת המהלך."
      ],
      tips: [
        "נבחרה חלופה אחרת: בודקים שהציון הוא 50% מיצוי, 30% עדיפות היזם ו-20% בדיקות שעברו.",
        "חלופה שחורגת נבחרה: לפי הפרומפט היא לא יכולה להיבחר. מבקשים לתקן.",
        "אין צבע צהוב באף חלופה: זה אפשרי. צהוב מופיע רק במרווח קטן מ-5% מהגבול."
      ]
    },
    {
      g: "do", t: "בדיקה מקצה לקצה", kind: "draft",
      line: "==בודקים כמו משתמש, לא כמו בונה.==",
      what: "עוברים את כל המהלך מההתחלה, גם במקרה קצה וגם בנייד. מה שלא עובר חוזר לתיקון.",
      io: [["קלט", "האפליקציה שנבנתה"], ["פלט", "רשימת בדיקות שעברה"]],
      acts: [
        "פותחים את הכתובת החיה בחלון חדש, ולוחצים \"התחלה מחדש\".",
        "עוברים את שלושת השלבים עם מגרש 633, בלי לדלג.",
        "חוזרים על המהלך עם מגרש אחר, למשל 635.",
        "מזינים יעד יח\"ד שאי אפשר לעמוד בו, ובודקים שאין הכרעה.",
        "פותחים את אותה כתובת בטלפון."
      ],
      prompt: "בדוק את האפליקציה מקצה לקצה, כמו משתמש חדש.\n1. עבור את שלושת השלבים עם מגרש 633, ואחר כך עם מגרש 635.\n2. בדוק מקרה קצה: יעד יח\"ד שאי אפשר לעמוד בו. כל החלופות צריכות להיות אדומות, בלי הכרעה.\n3. בדוק ברוחב של טלפון (390 פיקסלים): בלי גלילה אופקית, וכל הכפתורים לחיצים.\n4. בדוק שאין שגיאות בדפדפן.\nהחזר רשימה: מה נבדק, מה עבר, מה נכשל. תקן מה שנכשל, ובדוק שוב.",
      checks: [
        "המהלך המלא עובד במגרש 633, מההעלאה ועד ההכרעה.",
        "המהלך המלא עובד גם במגרש אחר.",
        "יעד יח\"ד בלתי אפשרי: כל החלופות אדומות, ואין הכרעה.",
        "בטלפון: אין גלילה אופקית, והכול לחיץ.",
        "אין שגיאות בדפדפן (F12, לשונית Console)."
      ],
      tips: [
        "להשוואה: האפליקציה שנבנתה מאותם פרומפטים בהרצת הבדיקה נמצאת ב\"הפרומפטים והבדיקה\" באפליקציית הקורס.",
        "משהו נשבר אחרי תיקון: מבקשים מהבינה להריץ שוב את כל הבדיקה, ולא רק את מה שתוקן."
      ]
    },
    {
      g: "do", t: "מסירה: כתובת חיה", kind: "none",
      line: "==אפליקציה גמורה היא כתובת שנפתחת אצל אחרים.==",
      what: "מוודאים שהגרסה האחרונה חיה ברשת, ומוסרים את הכתובת.",
      io: [["קלט", "הגרסה שעברה בדיקה"], ["פלט", "כתובת חיה לשיתוף"]],
      acts: [
        "ב-GitHub: מוודאים שכל השינויים מוזגו לענף הראשי (main).",
        "ב-Vercel: מוודאים שהפריסה האחרונה הסתיימה בהצלחה.",
        "פותחים את הכתובת החיה בחלון פרטי, בלי חשבון.",
        "רושמים את כתובת הריפו ואת הכתובת החיה ב\"סיכום והגשה\".",
        "מעתיקים את הסיכום, ושולחים למרצה."
      ],
      checks: [
        "כל השינויים מוזגו לענף הראשי.",
        "הפריסה האחרונה ב-Vercel הצליחה.",
        "הכתובת החיה נפתחת בחלון פרטי, בלי כניסה לחשבון.",
        "שתי הכתובות רשומות ב\"סיכום והגשה\".",
        "הסיכום נשלח."
      ],
      tips: [
        "הכתובת החיה מציגה גרסה ישנה: מרעננים בלי מטמון, ובודקים ב-Vercel איזו פריסה פעילה.",
        "הכתובת מבקשת כניסה: זו כתובת של תצוגה מקדימה. משתמשים בכתובת הייצור של הפרויקט."
      ]
    },
    {
      g: "next", t: "מהדוגמה לתכנית אמיתית", kind: "extract",
      line: "==את התב\"ע האמיתית קוראת הבינה, ואתם בודקים.==",
      what: "האפליקציה שנבנתה עובדת על נתוני דוגמה. את הזכויות של תכנית אמיתית מחלצים עם הבינה, וכל ערך מקבל מקור.",
      io: [["קלט", "מסמכי תב\"ע אמיתית ומספר מגרש"], ["פלט", "טבלת זכויות עם מקור לכל ערך"]],
      acts: [
        "פותחים שיחה חדשה עם הבינה, ומעלים את מסמכי התכנית: הוראות, תשריט וטבלת זכויות.",
        "מדביקים את פרומפט החילוץ, ומוסיפים את מספר המגרש.",
        "בודקים ידנית שלושה ערכים מול המסמך, לפי המקור שהבינה ציינה.",
        "מדביקים את הרשימה שבסוף התשובה באפליקציית הקורס: מפגש ב, הדגמה חיה, צעד \"מגרש ובניין\"."
      ],
      prompt: EXTRACT,
      checks: [
        "לכל ערך בתשובה יש מקור: מסמך, עמוד וסעיף.",
        "ערך שלא נמצא מסומן \"לא נמצא\", ולא נוחש.",
        "בדקתי ידנית שלושה ערכים מול המסמך, והם תואמים.",
        "ממצאי העקביות נקראו, וסתירה נרשמה בהערות.",
        "הרשימה נקלטה בהדגמה החיה של מפגש ב."
      ],
      tips: [
        "הבינה נתנה ערך בלי מקור: מבקשים מקור. ערך בלי מקור לא נכנס לטבלה.",
        "ההנחה לגבי תיקון דצמבר 2023 לתקנות חישוב השטחים טעונה בדיקה משפטית.",
        "הפרומפט הזה הוא הנוסח שבאפליקציית הקורס. הוא לא חלק מששת הפרומפטים שנבדקו בהרצה."
      ]
    }
  ];

  /* ---------- מצב ---------- */
  var S = load();
  function load() {
    var d = { checks: {}, notes: {}, me: { name: "", repo: "", live: "" }, all: false, vids: {}, edit: false };
    try { var x = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in x) d[k] = x[k]; } catch (e) { /* אין שמירה */ }
    return d;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* מצב פרטי */ }
    var m = $("ai-menu"); if (m) { try { m.status = "נשמר"; } catch (e) { /* הרכיב עוד לא נטען */ } }
  }
  var SHARED = {};      /* קישורים מ-assets/notebook-videos.json, לכל הגולשים */
  var FILES = {};       /* קובצי וידאו שנמצאו בתיקייה videos */

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* שפת הסימון של האפליקציה: ==תובנה==, **פרמטר** */
  function fmt(s) { return esc(s).replace(/==(.+?)==/g, "<mark>$1</mark>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  /* כל משפט בשורה חדשה */
  function lines(s) { return fmt(s).replace(/([.?!:])\s+(?=[^\s\d])/g, "$1<br>"); }

  function copy(text, toast) {
    function done(ok) { if (!toast) return; toast.textContent = ok ? "הועתק" : "ההעתקה נחסמה"; setTimeout(function () { toast.textContent = ""; }, 1800); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove(); done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }

  function promptOf(st) { return st.b ? bp(st.b) : (st.prompt || ""); }
  function kindOf(st) { return st.b ? "tested" : (st.kind || "none"); }
  function count(i) { var c = S.checks[i] || []; return STEPS[i].checks.filter(function (_, j) { return c[j]; }).length; }
  function isDone(i) { return count(i) === STEPS[i].checks.length; }
  function firstOpen() { for (var i = 0; i < STEPS.length; i++) if (!isDone(i)) return i; return STEPS.length; }
  function locked(i) { return !S.all && i > firstOpen(); }
  function doneCount() { return STEPS.filter(function (_, i) { return isDone(i); }).length; }

  /* ---------- סרטונים ---------- */
  function vidSrc(i) { return (S.vids && S.vids[i]) || SHARED[i] || FILES[i] || ""; }
  function vidOrigin(i) { return (S.vids && S.vids[i]) ? "local" : SHARED[i] ? "shared" : FILES[i] ? "file" : ""; }
  function embed(u) {
    u = String(u || "").trim(); var m;
    if (!/^(https?:\/\/|videos\/)/i.test(u)) return "";
    if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{6,})/))) return frame("https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0");
    if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return frame("https://player.vimeo.com/video/" + m[1]);
    if ((m = u.match(/loom\.com\/(?:share|embed)\/([\w-]+)/))) return frame("https://www.loom.com/embed/" + m[1]);
    if ((m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return frame("https://drive.google.com/file/d/" + m[1] + "/preview");
    if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u)) return '<video controls preload="metadata" playsinline src="' + esc(u) + '"></video>';
    return '<p class="vid-link"><a href="' + esc(u) + '" target="_blank" rel="noopener">פתיחת הסרטון בחלון חדש</a></p>';
  }
  function frame(src) { return '<iframe src="' + esc(src) + '" title="סרטון הדגמה" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'; }
  function vidHtml(i) {
    var src = vidSrc(i), o = vidOrigin(i), h = "";
    if (src) h += '<div class="vid-box">' + embed(src) + "</div>";
    else h += '<div class="vid-box empty"><span>סרטון ההדגמה של השלב יתווסף כאן.</span></div>';
    if (S.edit) {
      h += '<div class="vid-edit"><label for="vid' + i + '">קישור לסרטון של שלב ' + i + '</label>' +
        '<div class="row"><input id="vid' + i + '" type="url" dir="ltr" placeholder="https://" value="' + esc((S.vids && S.vids[i]) || "") + '">' +
        '<button class="btn small" type="button" data-vsave="' + i + '">שמירה</button>' +
        (S.vids && S.vids[i] ? '<button class="btn small" type="button" data-vdel="' + i + '">הסרה</button>' : "") + "</div>" +
        '<p class="tiny">' + (o === "local" ? "הקישור שמור בדפדפן שלך בלבד. כדי שכולם יראו: \"העתקת רשימת הסרטונים\" בכפתור הלוגו." :
          o === "shared" ? "מוצג לכל הגולשים, מתוך notebook-videos.json." :
          o === "file" ? "מוצג לכל הגולשים, מתוך הקובץ " + esc(FILES[i]) + "." :
          "YouTube, Vimeo, Loom, Google Drive, או קובץ mp4. לחלופין: מעלים קובץ בשם shlav-" + i + ".mp4 לתיקייה videos בריפו.") + "</p></div>";
    }
    return h;
  }

  /* ---------- סרגל ימני ---------- */
  var cur = 0; /* מספר שלב, או "sum" */
  function renderRail() {
    var h = '<a class="nb-open' + (cur === "open" ? " on" : "") + '" href="#open">פתיחה: איך עובדים</a>';
    GROUPS.forEach(function (g) {
      var items = STEPS.map(function (st, i) { return st.g === g.id ? i : -1; }).filter(function (i) { return i >= 0; });
      h += '<div class="rail-group"><div class="nb-ghead"><b>' + g.t + "</b><span>" + esc(g.s) + "</span></div>" +
        items.map(function (i) {
          var cls = (cur === i ? "on " : "") + (isDone(i) ? "done " : "") + (locked(i) ? "lock" : "");
          return '<a class="' + cls + '" href="#shlav-' + i + '"><span class="n">' + i + "</span><span class=\"tt\">" + esc(STEPS[i].t) + '</span><span class="st">' + (isDone(i) ? "בוצע" : locked(i) ? "נעול" : count(i) + "/" + STEPS[i].checks.length) + "</span></a>";
        }).join("") + "</div>";
    });
    h += '<a class="nb-open' + (cur === "sum" ? " on" : "") + '" href="#sikum">סיכום והגשה</a>';
    $("#rail").innerHTML = h;
    var d = doneCount();
    $("#progress").textContent = d + " מתוך " + STEPS.length;
    $("#bar").style.inlineSize = Math.round(d / STEPS.length * 100) + "%";
  }

  /* ---------- שלב ---------- */
  function sec(n, title, body, cls) { return '<section class="blk ' + (cls || "") + '" style="order:' + n + '"><h2><span>' + n + "</span>" + title + "</h2>" + body + "</section>"; }
  function stepHtml(i) {
    var st = STEPS[i], k = kindOf(st), p = promptOf(st), lk = locked(i), n = 0;
    var head = '<header class="s-head"><p class="kick">שלב ' + i + " מתוך " + (STEPS.length - 1) + " · " + GROUPS.filter(function (g) { return g.id === st.g; })[0].t + '</p>' +
      "<h1>" + esc(st.t) + '</h1><p class="what">' + fmt(st.line) + " " + esc(st.what) + "</p>" +
      '<ol class="chain">' + st.io.map(function (x, j) { return '<li class="' + (j ? "out" : "") + '"><span>' + x[0] + "</span>" + esc(x[1]) + "</li>"; }).join("") + "</ol></header>";
    if (lk) {
      var f = firstOpen();
      return '<article class="step lock" id="shlav-' + i + '">' + head + '<p class="lockmsg">השלב נפתח אחרי שכל הבדיקות של שלב ' + f + ' סומנו. <a href="#shlav-' + f + '">מעבר לשלב ' + f + "</a></p></article>";
    }
    var right = "", left = "";
    if (st.acts) right += sec(++n, "מה עושים", '<ol class="acts">' + st.acts.map(function (a) { return "<li>" + fmt(a) + "</li>"; }).join("") + "</ol>");
    if (p) {
      var tag = k === "tested" ? '<span class="ptag ok"><i class="dot g"></i>נבדק בהרצה</span>' : '<span class="ptag"><i class="dot y"></i>נוסח מוצע, לא נבדק בהרצה</span>';
      right += sec(++n, k === "tested" ? "הפרומפט: מדביקים ב-Claude Code" : "הפרומפט", '<div class="prompt"><div class="prompt-bar">' + tag +
        '<span class="lbl"></span><button class="btn small link" type="button" data-pshow="' + i + '">הצג</button><button class="btn small" type="button" data-pcopy="' + i + '">העתק</button><span class="toast"></span></div>' +
        '<pre hidden>' + esc(p) + "</pre></div>" +
        (k === "tested" ? '<p class="tiny">אחרי שהבינה סיימה: ממזגים את השינוי, פותחים את הכתובת החיה, ועוברים לבדיקת הקבלה.</p>' : ""));
    }
    left += sec(++n, "סרטון ההדגמה", '<div data-vid="' + i + '">' + vidHtml(i) + "</div>", "vid");
    var c = S.checks[i] || [];
    left += sec(++n, "בדיקת קבלה: בוצע רק כשהכול מסומן", '<ul class="checks">' + st.checks.map(function (t, j) {
      return '<li><label><input type="checkbox" data-ck="' + i + ":" + j + '"' + (c[j] ? " checked" : "") + "><span>" + esc(t) + "</span></label></li>";
    }).join("") + '</ul><p class="ck-state" data-state="' + i + '"></p>', "ck");
    right += sec(++n, "אם משהו לא עבד", '<ol class="tips">' + st.tips.map(function (t) { return "<li>" + lines(t) + "</li>"; }).join("") + "</ol>" +
      (st.b ? '<div class="prompt"><div class="prompt-bar"><span class="ptag"><i class="dot y"></i>פרומפט תיקון, נוסח מוצע</span><span class="lbl"></span><button class="btn small" type="button" data-fix="1">העתק</button><span class="toast"></span></div></div>' : ""));
    left += sec(++n, "ההערות שלי", '<textarea data-note="' + i + '" rows="3" placeholder="מה למדתי בשלב הזה, ומה הייתי מבקש אחרת">' + esc(S.notes[i] || "") + "</textarea>", "note");
    return '<article class="step" id="shlav-' + i + '">' + head + '<div class="cols"><div class="col-r">' + right + '</div><div class="col-l">' + left + "</div></div></article>";
  }
  function stateLine(i) {
    var el = $('[data-state="' + i + '"]'); if (!el) return;
    var n = count(i), t = STEPS[i].checks.length;
    el.className = "ck-state" + (n === t ? " ok" : "");
    el.innerHTML = n === t ? "השלב בוצע." + (i < STEPS.length - 1 ? ' <a href="#shlav-' + (i + 1) + '">לשלב ' + (i + 1) + ": " + esc(STEPS[i + 1].t) + "</a>" : ' <a href="#sikum">לסיכום והגשה</a>') : n + " מתוך " + t + " סומנו. השלב הבא נפתח כשהכול מסומן.";
  }

  /* ---------- פתיחה ---------- */
  function openHtml() {
    var f = firstOpen();
    return '<article class="step open-page"><header class="s-head"><p class="kick">מפגש ב · מחברת הקורס</p><h1>מבחן התב"ע</h1>' +
      '<p class="what"><mark>שלב נבנה, נבדק, ורק אז נפתח הבא.</mark> המחברת מלווה את בניית האפליקציה "מהתב"ע לחלופה" מקצה לקצה: מהחשבון הראשון ועד כתובת חיה.</p>' +
      '<ol class="chain"><li><span>קלט</span>שישה פרומפטים</li><li class="out"><span>פלט</span>אפליקציה חיה שבוחרת חלופה</li></ol></header>' +
      '<div class="cols"><div class="col-r">' +
      sec(1, "הסדר הקבוע בכל שלב", '<ol class="ritual"><li><b>צופים</b>בסרטון ההדגמה של השלב.</li><li><b>מעתיקים</b>את הפרומפט, ומדביקים ב-Claude Code.</li><li><b>ממזגים</b>את השינוי, ופותחים את הכתובת החיה.</li><li><b>בודקים</b>שורה אחר שורה בבדיקת הקבלה.</li><li><b>מסמנים</b>רק מה שראיתם בעיניים.</li><li><b>כותבים</b>הערה אחת: מה למדתי.</li></ol>') +
      sec(2, "העיקרון: ביקורת לפני הקומה הבאה", '<p class="para">באתר בנייה לא יוצקים קומה לפני שהמפקח אישר את הקודמת.<br>כאן המפקח הוא אתם, ובדיקת הקבלה היא טופס האישור.<br><b>פרומפט שלא נבדק הוא חוב שמתגלה שלושה שלבים אחר כך.</b></p>') +
      "</div><div class=\"col-l\">" +
      sec(3, "המסלול", '<ol class="route">' + STEPS.map(function (st, i) { return '<li class="' + (isDone(i) ? "done" : "") + '"><a href="#shlav-' + i + '"><span class="n">' + i + "</span>" + esc(st.t) + "</a></li>"; }).join("") + "</ol>") +
      sec(4, "מה נבדק ומה לא", '<p class="para"><span class="ptag ok"><i class="dot g"></i>נבדק בהרצה</span> ששת פרומפטי הבנייה הורצו כלשונם אצל סוכן נפרד, והתקבלה אפליקציה עובדת. הפירוט ב<a href="index.html#a/prompts">הפרומפטים והבדיקה</a>.<br><span class="ptag"><i class="dot y"></i>נוסח מוצע</span> פרומפט הבדיקה ופרומפט התיקון נכתבו למחברת, ולא נבדקו בהרצה.<br>החידודים שנוספו לפרומפטים אחרי ההרצה השנייה לא נבדקו בהרצה שלישית.</p>') +
      '</div></div><div class="go"><a class="btn dark" href="#' + (f < STEPS.length ? "shlav-" + f : "sikum") + '">' + (f === 0 ? "התחלה: שלב 0" : f < STEPS.length ? "המשך: שלב " + f : "לסיכום והגשה") + "</a></div></article>";
  }

  /* ---------- סיכום ---------- */
  function sumText() {
    var d = new Date(), date = ("0" + d.getDate()).slice(-2) + "." + ("0" + (d.getMonth() + 1)).slice(-2) + "." + d.getFullYear();
    var t = 'מחברת הקורס: מבחן התב"ע\n' + (S.me.name ? "שם: " + S.me.name + "\n" : "") + "תאריך: " + date + "\n" +
      "ריפו: " + (S.me.repo || "לא נרשם") + "\nכתובת חיה: " + (S.me.live || "לא נרשמה") + "\n" +
      "התקדמות: " + doneCount() + " מתוך " + STEPS.length + " שלבים בוצעו\n";
    STEPS.forEach(function (st, i) {
      t += "\n" + i + ". " + st.t + ": " + (isDone(i) ? "בוצע" : count(i) + " מתוך " + st.checks.length + " בדיקות");
      var miss = st.checks.filter(function (_, j) { return !(S.checks[i] || [])[j]; });
      if (miss.length && count(i)) t += "\n   לא סומן: " + miss.join(" | ");
      if (S.notes[i]) t += "\n   הערה: " + S.notes[i].replace(/\n+/g, " ");
    });
    return t;
  }
  function sumHtml() {
    var d = doneCount();
    return '<article class="step sum"><header class="s-head"><p class="kick">מפגש ב · מחברת הקורס</p><h1>סיכום והגשה</h1>' +
      '<p class="what"><mark>' + (d === STEPS.length ? "כל השלבים בוצעו." : d + " מתוך " + STEPS.length + " שלבים בוצעו.") + "</mark> הסיכום נבנה מהסימונים ומההערות שלך.</p></header>" +
      '<div class="cols"><div class="col-r">' +
      sec(1, "הפרטים שלי", '<div class="me"><label>שם<input type="text" data-me="name" value="' + esc(S.me.name) + '"></label>' +
        '<label>כתובת הריפו ב-GitHub<input type="url" dir="ltr" data-me="repo" placeholder="https://github.com/" value="' + esc(S.me.repo) + '"></label>' +
        '<label>הכתובת החיה של האפליקציה<input type="url" dir="ltr" data-me="live" placeholder="https://" value="' + esc(S.me.live) + '"></label></div>' +
        '<p class="tiny">הפרטים, הסימונים וההערות נשמרים בדפדפן הזה בלבד, ולא נשלחים לשום מקום.</p>') +
      sec(2, "הגשה", '<div class="go"><button class="btn dark" type="button" id="sumCopy">העתקת הסיכום</button><button class="btn" type="button" id="sumPrint">הדפסה או שמירה כ-PDF</button><span class="toast" id="sumMsg"></span></div>') +
      '</div><div class="col-l">' +
      sec(3, "מצב השלבים", '<table class="t sumt"><tbody>' + STEPS.map(function (st, i) {
        return '<tr class="' + (isDone(i) ? "done" : "") + '"><td class="num">' + i + '</td><td><a href="#shlav-' + i + '">' + esc(st.t) + '</a></td><td class="num">' + (isDone(i) ? "בוצע" : count(i) + "/" + st.checks.length) + "</td></tr>";
      }).join("") + "</tbody></table>") +
      "</div></div></article>";
  }

  /* ---------- תצוגה ---------- */
  function render() {
    var pane = $("#pane"), h;
    document.body.classList.toggle("nb-all", !!S.all && typeof cur === "number");
    if (cur === "open") h = openHtml();
    else if (cur === "sum") h = sumHtml();
    else if (S.all) h = STEPS.map(function (_, i) { return stepHtml(i); }).join("");
    else h = stepHtml(cur);
    pane.innerHTML = h;
    STEPS.forEach(function (_, i) { stateLine(i); });
    renderRail(); walk();
    if (S.all && typeof cur === "number") { var el = $("#shlav-" + cur); if (el) el.scrollIntoView(); } else { pane.scrollTop = 0; window.scrollTo(0, 0); }
    document.title = (cur === "open" ? "" : cur === "sum" ? "סיכום · " : "שלב " + cur + " · ") + 'מבחן התב"ע · מחברת הקורס';
  }
  function order() { return ["open"].concat(STEPS.map(function (_, i) { return i; }), ["sum"]); }
  function walk() {
    var o = order(), k = o.indexOf(cur);
    $("#prev").disabled = k <= 0; $("#next").disabled = k >= o.length - 1;
    $("#where").textContent = cur === "open" ? "פתיחה" : cur === "sum" ? "סיכום" : "שלב " + cur;
  }
  function go(x) { location.hash = x === "open" ? "open" : x === "sum" ? "sikum" : "shlav-" + x; }
  function route() {
    var h = decodeURIComponent(location.hash.slice(1)), m = h.match(/^shlav-(\d+)$/);
    if (m && STEPS[+m[1]]) cur = +m[1]; else if (h === "sikum") cur = "sum"; else cur = "open";
    render();
  }

  /* ---------- אירועים ---------- */
  document.addEventListener("change", function (e) {
    var t = e.target, ck = t.getAttribute && t.getAttribute("data-ck");
    if (ck) {
      var a = ck.split(":"), i = +a[0], j = +a[1], was = firstOpen();
      S.checks[i] = S.checks[i] || []; S.checks[i][j] = t.checked; save();
      stateLine(i); renderRail();
      if (S.all && firstOpen() !== was) { var y = $("#pane").scrollTop; render(); $("#pane").scrollTop = y; }
    }
  });
  document.addEventListener("input", function (e) {
    var t = e.target; if (!t.getAttribute) return;
    var n = t.getAttribute("data-note"), me = t.getAttribute("data-me");
    if (n !== null) { S.notes[n] = t.value; save(); }
    if (me) { S.me[me] = t.value.trim(); save(); }
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("button") : null; if (!t) return;
    var a;
    if ((a = t.getAttribute("data-pshow")) !== null) {
      var pre = t.closest(".prompt").querySelector("pre"); pre.hidden = !pre.hidden; t.textContent = pre.hidden ? "הצג" : "הסתר";
    } else if ((a = t.getAttribute("data-pcopy")) !== null) copy(promptOf(STEPS[+a]), t.parentNode.querySelector(".toast"));
    else if (t.hasAttribute("data-fix")) copy(FIX, t.parentNode.querySelector(".toast"));
    else if ((a = t.getAttribute("data-vsave")) !== null) {
      var v = $("#vid" + a).value.trim(); S.vids = S.vids || {};
      if (v) S.vids[a] = v; else delete S.vids[a];
      save(); $('[data-vid="' + a + '"]').innerHTML = vidHtml(+a);
    } else if ((a = t.getAttribute("data-vdel")) !== null) { delete S.vids[a]; save(); $('[data-vid="' + a + '"]').innerHTML = vidHtml(+a); }
    else if (t.id === "prev" || t.id === "next") { var o = order(), k = o.indexOf(cur) + (t.id === "next" ? 1 : -1); if (o[k] !== undefined) go(o[k]); }
    else if (t.id === "sumCopy") copy(sumText(), $("#sumMsg"));
    else if (t.id === "sumPrint") printAll();
    else if (t.id === "allBtn") { S.all = !S.all; save(); setAllBtn(); if (S.all && typeof cur !== "number") cur = 0; render(); }
  });
  function setAllBtn() { var b = $("#allBtn"); b.textContent = S.all ? "שלב אחד" : "כל השלבים"; b.classList.toggle("on", !!S.all); }

  /* הדפסה: כל השלבים פתוחים, עם הפרומפטים, ואחריהם הסיכום */
  function printAll() {
    var keep = S.all; S.all = true;
    var h = openHtml() + STEPS.map(function (_, i) { return stepHtml(i); }).join("") + '<pre class="print-sum">' + esc(sumText()) + "</pre>";
    S.all = keep;
    var box = $("#printBox"); box.innerHTML = h;
    $$("pre[hidden]", box).forEach(function (p) { p.hidden = false; });
    window.print();
  }
  window.addEventListener("afterprint", function () { $("#printBox").innerHTML = ""; });

  /* ---------- כפתור הלוגו: פעולות המערכת ---------- */
  function vidList() { var o = {}; STEPS.forEach(function (_, i) { var v = (S.vids && S.vids[i]) || SHARED[i]; if (v) o[i] = v; }); return o; }
  function setMenu() {
    var m = $("ai-menu"); if (!m) return;
    try {
      m.items = [
        { label: "עריכת סרטונים", pressed: !!S.edit, onSelect: function () { S.edit = !S.edit; save(); setMenu(); render(); } },
        { label: "העתקת רשימת הסרטונים", onSelect: function () { copy(JSON.stringify(vidList(), null, 1), null); m.status = "הרשימה הועתקה"; } },
        { label: "איפוס המחברת", onSelect: function () {
          if (!window.confirm("למחוק את כל הסימונים, ההערות והפרטים במחברת?")) return;
          var v = S.vids, ed = S.edit; S = { checks: {}, notes: {}, me: { name: "", repo: "", live: "" }, all: false, vids: v, edit: ed }; save(); setAllBtn(); go("open"); route();
        } }
      ];
    } catch (e) { /* הרכיב עוד לא נטען */ }
  }
  /* כניסה ישירה למצב עריכת סרטונים: notebook.html?edit=1 */
  if (/[?&]edit=1/.test(location.search)) { S.edit = true; save(); }

  /* ---------- טעינת סרטונים משותפים ---------- */
  function loadVideos() {
    var jobs = [];
    if (!window.fetch) return;
    jobs.push(fetch("assets/notebook-videos.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) {
      Object.keys(j || {}).forEach(function (k) { if (typeof j[k] === "string" && j[k] && /^\d+$/.test(k)) SHARED[k] = j[k]; });
    }).catch(function () { /* אין קובץ */ }));
    STEPS.forEach(function (_, i) {
      var u = "videos/shlav-" + i + ".mp4";
      jobs.push(fetch(u, { method: "HEAD" }).then(function (r) { if (r.ok && /video|octet/.test(r.headers.get("content-type") || "")) FILES[i] = u; }).catch(function () { /* אין קובץ */ }));
    });
    Promise.all(jobs).then(function () {
      if (Object.keys(SHARED).length || Object.keys(FILES).length) $$("[data-vid]").forEach(function (el) { el.innerHTML = vidHtml(+el.getAttribute("data-vid")); });
    });
  }

  window.addEventListener("hashchange", route);
  setAllBtn(); route(); loadVideos();
  if (window.customElements && customElements.whenDefined) customElements.whenDefined("ai-menu").then(setMenu);
  window.NOTEBOOK = { steps: STEPS, state: function () { return S; } };
})();
