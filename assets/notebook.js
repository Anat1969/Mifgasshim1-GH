/* מחברות התרגיל: מחברת לכל מפגש (notebook.html?m=a, בלי פרמטר למפגש ב, ?m=c), באותה תבנית.
   כל הניווט בסרגל הצד, בהיררכיה אחת: מחברת, שלב, סעיף. בדף הראשי שלב אחד בכל פעם.
   בכל שלב חמישה סעיפים קבועים: מה צריך, מה פותחים, מה עושים, דוגמה, סיימתי.
   פרומפטי הבנייה נקראים מ-assets/prompts-a.js ומ-assets/prompts-b.js. הסימונים נשמרים בדפדפן בלבד. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var BUILD = window.BUILD_PROMPTS || [], MVP = window.MVP_PROMPTS || [];
  function bp(id) { var b = BUILD.filter(function (x) { return x.id === id; })[0]; return b ? b.x : ""; }

  var CLAUDE = ["Claude", "https://claude.ai/new"], CODE = ["Claude Code", "https://claude.ai/code"], LIVE = ["האפליקציה שלך ברשת", "@live"];
  var HELP = "אני אדריכלית, בלי רקע בתכנות.\nאני רוצה לבנות אפליקציה סטטית עם Claude Code, לשמור אותה ב-GitHub, ולפרסם אותה ב-Vercel.\nהדרך אותי צעד אחד בכל פעם, ואל תמשיך לצעד הבא לפני שאישרתי שהקודם הצליח.\nהסדר: חשבון GitHub וריפו חדש עם README, חיבור של Claude Code לריפו, חשבון Vercel וחיבור שלו לריפו, ובסוף כתובת חיה.\nלפני כל צעד שאל אותי מה אני רואה על המסך, כי הכפתורים משתנים.\nבסוף ודא איתי ארבעה דברים: יש ריפו עם README, הריפו מופיע ב-Claude Code, הפרויקט ב-Vercel מחובר לריפו, והכתובת החיה נפתחת.";
  var COPY = { copy: 1 }, GO = { go: 1 };
  var PASTE = "מדביקים (Ctrl+V, ובמק Cmd+V), ושולחים עם Enter.";

  /* שלבי ההכנה, משותפים למחברת א ולמחברת ב */
  function sClaude() {
    return { t: "פותחים חשבון ב-Claude", why: "Claude היא הבינה שאיתה חושבים, וגם זו שכותבת את הקוד.",
      inp: ["מחשב עם דפדפן.", "כתובת מייל."], out: "חשבון פעיל ב-Claude.", open: [["האתר של Claude", "https://claude.ai"]],
      todo: ["נכנסים לאתר של Claude.", "נרשמים עם כתובת המייל, ומאשרים את המייל שנשלח.", "בודקים שבתפריט מופיע Claude Code. אם הוא לא מופיע, שואלים את המרצה."],
      text: "נכנסתי, ואני רואה תיבת הודעה ריקה ואת השם שלי.", ok: "אני בתוך Claude, ורואה תיבת הודעה." };
  }
  function sGit(name) {
    return { t: "פותחים תיקיית קוד ב-GitHub", why: "GitHub שומר את הקוד. תיקיית קוד נקראת שם \"ריפו\".",
      inp: ["כתובת המייל מהשלב הקודם."], out: "תיקיית קוד בשם " + name + ".", open: [["האתר של GitHub", "https://github.com"]], help: HELP,
      todo: ["נכנסים לאתר של GitHub, ונרשמים עם אותה כתובת מייל.", "יוצרים תיקיית קוד חדשה (New repository).", "כותבים בשם: " + name + ".", "מסמנים את האפשרות להוסיף קובץ README, ויוצרים."],
      text: "github.com/ha-shem-sheli/" + name, ok: "יש לי תיקייה בשם " + name + ", ובתוכה קובץ README." };
  }
  function sVercel(name) {
    return { t: "מחברים את Vercel", why: "Vercel הופך את הקוד לאפליקציה עם כתובת ברשת, ומעדכן אותה לבד אחרי כל שינוי.",
      inp: ["תיקיית הקוד " + name + " מהשלב הקודם."], out: "כתובת ברשת לאפליקציה.", open: [["האתר של Vercel", "https://vercel.com"]], help: HELP, ask: 1,
      todo: ["נכנסים לאתר של Vercel, ובוחרים כניסה עם GitHub.", "מוסיפים פרויקט חדש, ובוחרים את התיקייה " + name + ".", "לוחצים על פריסה (Deploy), ומחכים עד שמופיעה כתובת.", "מעתיקים את הכתובת, ומדביקים אותה בשדה שלמטה."],
      text: name + ".vercel.app", ok: "יש לי כתובת, והיא נפתחת בדפדפן." };
  }
  function sCode(name) {
    return { t: "פותחים שיחת פיתוח", why: "ב-Claude Code הבינה כותבת קוד ישר לתוך התיקייה שלך. את כל הבנייה עושים בשיחה אחת.",
      inp: ["חשבון Claude.", "תיקיית הקוד " + name + "."], out: "שיחה פתוחה, מחוברת לתיקייה.", open: [CODE], help: HELP,
      todo: ["נכנסים ל-Claude Code.", "כשמתבקשים, מאשרים חיבור ל-GitHub.", "בוחרים את התיקייה " + name + ".", "משאירים את הלשונית פתוחה. חוזרים אליה בכל שלב."],
      text: "למעלה כתוב " + name + ", ולמטה יש תיבת הודעה.", ok: "אני רואה את השם " + name + " ותיבת הודעה." };
  }
  /* שלב בנייה: פרומפט אחד, ואותו מהלך פיזי בכל פעם */
  function sBuild(o, extra) {
    o.inp = o.inp || ["שיחת הפיתוח מהשלב הקודם, פתוחה."];
    o.open = [CODE, LIVE];
    o.todo = [COPY, "עוברים ללשונית של Claude Code, ולוחצים בתוך תיבת ההודעה.", PASTE, "מחכים עד שהבינה מפסיקה לכתוב. זה לוקח כמה דקות.", "כותבים לה: מזגי את השינוי לענף הראשי.", "פותחים את האפליקציה שלך ברשת, ומרעננים את הדף."].concat(extra || []);
    return o;
  }
  function sChat(o, first, extra) {
    o.open = [CLAUDE];
    o.todo = [COPY, first ? "פותחים שיחה חדשה ב-Claude, ולוחצים בתוך תיבת ההודעה." : "חוזרים לאותה שיחה ב-Claude, ולוחצים בתוך תיבת ההודעה.", PASTE, "קוראים את התשובה."].concat(extra || []);
    return o;
  }
  /* שלב כלי במפגש ג: תחנה אחת באפליקציה */
  function sTool(o, btns) {
    o.inp = o.inp || ["השלב הקודם, מסומן בווי."];
    o.todo = [GO, "בודקים שלמעלה מסומן \"דוגמה\".", "קוראים את ההסבר, ולוחצים \"המשך\" בתחתית."].concat(btns, ["חוזרים ללשונית של המחברת."]);
    return o;
  }

  /* שדות שלב: t כותרת, why הסבר, inp מה צריך, out מה מקבלים, open מה פותחים, todo מה עושים,
     p או b או m הפרומפט, go תחנה באפליקציה, q שאלה לבינה, img או text דוגמה, ok איך יודעים שהצליח */
  var BOOKS = {
    a: {
      key: "mifgasshim1:nba", name: "מפגש א", title: "ניהול הסטודיו", repo: "studio",
      lead: "בונים כלי שמראה איפה כל פרויקט עומד מול התקציב.",
      cin: "פרויקט אחד מהמשרד", cout: "רמזור תקציב וסקירה שבועית",
      need: ["מחשב עם דפדפן.", "כתובת מייל.", "פרויקט אחד מהמשרד: שם, שלבים, ותקציב לכל שלב. אפשר גם להשתמש בפרויקט הדוגמה."],
      end: "a-6", endOn: "יש לך כלי שמראה איזה פרויקט חורג, ומה הפעולה הבאה.",
      steps: [
        sClaude(),
        sChat({ t: "מפרקים את המשרד לחמש ישויות", why: "לפני שבונים כלי, מחליטים מה הוא מחזיק.",
          p: "אני מנהל משרד אדריכלות. עזור לי לפרק את המשרד לחמש ישויות, ולכל ישות הצע שדות חובה בלבד, בטבלה קצרה.",
          inp: ["חשבון Claude מהשלב הקודם."], out: "טבלה של חמש ישויות ושדות חובה.",
          text: "פרויקט: שם, מזמין, סטטוס, שכר טרחה מאושר\nשלב: שם, תקציב, סטטוס\nאיש מקצוע: שם, תפקיד, תעריף לשעה\nעלות: תאריך, סכום, סוג\nתקציב: סכום התקציבים של השלבים",
          ok: "יש לי טבלה קצרה: חמש ישויות, ולכל אחת שדות חובה." }, true, ["מוחקים מהטבלה שדות שלא ממלאים במשרד."]),
        { t: "קובעים שלבים ועלויות", why: "כל פרויקט מתחלק לשלבים, ולכל שלב יש תקציב משלו.",
          p: "הצע רשימת שלבי עבודה טיפוסית של משרד אדריכלות לפרויקט מסוג [סוג פרויקט], ולכל שלב שלוש עלויות פנימיות אופייניות.",
          inp: ["השיחה ב-Claude מהשלב הקודם.", "סוג של פרויקט אמיתי, למשל: בית פרטי."], out: "רשימת שלבים, ותקציב לכל שלב.", open: [CLAUDE],
          todo: [COPY, "חוזרים לאותה שיחה ב-Claude, ומדביקים בתיבת ההודעה.", "מוחקים את [סוג פרויקט], וכותבים במקומו את סוג הפרויקט.", "שולחים עם Enter.", "כותבים ליד כל שלב את התקציב שלו בשקלים."],
          text: "תכנון: 90,000 ש\"ח\nהיתר: 30,000 ש\"ח\nליווי ביצוע: 50,000 ש\"ח\nסגירה ומסירה: 10,000 ש\"ח\nסוגי עלות: שעות צוות, יועץ, הוצאה ישירה",
          ok: "יש לי רשימת שלבים לפרויקט אחד, ותקציב לכל שלב." },
        sChat({ t: "קובעים מתי נדלק אור אדום", why: "רמזור הופך מספר להחלטה: להמשיך, לבדוק, או לעצור.",
          p: "הצע שלושה ספי סטייה לתקציב ולוח זמנים של פרויקט במשרד אדריכלות (ירוק, צהוב, אדום). לכל סף פעולה מומלצת אחת.",
          inp: ["השיחה ב-Claude מהשלב הקודם."], out: "שלושה ספים: ירוק, צהוב, אדום.",
          text: "ירוק: עד 80% מהתקציב\nצהוב: מעל 80%, כשהשלב עוד פתוח\nאדום: מעל 100%",
          ok: "יש לי שלושה ספים כתובים, ופעולה אחת לכל סף." }, false, ["כותבים לעצמכם את שלושת הספים שבחרתם."]),
        sGit("studio"), sVercel("studio"), sCode("studio"),
        sBuild({ t: "בונים את המסכים", m: 0, img: "a-4", why: "הפרומפט הראשון בונה שלושה מסכים, וטוען פרויקט לדוגמה.",
          inp: ["שיחת הפיתוח מהשלב הקודם, פתוחה.", "הכתובת של האפליקציה ברשת."], out: "שלושה מסכים, ופרויקט לדוגמה.",
          ok: "אני רואה את הפרויקט \"בית פרטי\" עם ארבעה שלבים." }, ["לוחצים על הפרויקט \"בית פרטי\"."]),
        sBuild({ t: "מוסיפים חישובים ורמזור", m: 1, img: "a-5", why: "עכשיו הכלי מחשב כמה מהתקציב נוצל, וצובע כל שלב.",
          out: "אחוז ניצול ורמזור לכל שלב.", ok: "תכנון באדום ב-109%, והפרויקט כולו ב-91%." }, ["לוחצים על הפרויקט \"בית פרטי\", ומסתכלים על טבלת השלבים."]),
        sBuild({ t: "משלימים: גרף וסקירה שבועית", m: 2, img: "a-6", why: "עמוד אחד שמראה לכל הפרויקטים סטטוס, סטייה ופעולה הבאה.",
          out: "גרף לכל פרויקט, ועמוד סקירה שבועית.", ok: "אני רואה גרף פסים עם שורת מסקנה, ויש עמוד סקירה שבועית." }, ["לוחצים על \"סקירה שבועית\", וממלאים \"פעולה הבאה\" לפרויקט."])
      ]
    },
    b: {
      key: "mifgasshim1:nb2", name: "מפגש ב", title: "מבחן התב\"ע", repo: "taba",
      lead: "בונים אפליקציה שבוחרת חלופת בינוי למגרש.",
      cin: "תב\"ע ומספר מגרש", cout: "חלופת בינוי נבחרת, עם נימוק",
      need: ["מחשב עם דפדפן.", "כתובת מייל.", "לא צריך תב\"ע אמיתית: האפליקציה טוענת תכנית לדוגמה."],
      end: "out-6", endOn: "יש לך אפליקציה חיה שבוחרת חלופת בינוי.",
      steps: [
        (function (x) { x.todo.push("יש כבר חשבון ממפגש א? מסמנים וי, וממשיכים."); return x; })(sClaude()),
        sGit("taba"), sVercel("taba"), sCode("taba"),
        sBuild({ t: "בונים את השלד", b: "b0", img: "out-1", why: "הפרומפט הראשון מסביר לבינה מי אני, מה האפליקציה עושה, ואיך המסך בנוי.",
          inp: ["שיחת הפיתוח מהשלב הקודם, פתוחה.", "הכתובת של האפליקציה ברשת."], out: "מסך עם כותרת ושלושה שלבים.", ok: "אני רואה כותרת ושלושה שלבים, בעברית, מימין לשמאל." }),
        sBuild({ t: "מעלים מסמכים ורואים את התכנית", b: "b1", img: "out-2", why: "האפליקציה מקבלת את מסמכי התב\"ע, ומציגה את התכנית בתלת-ממד.",
          out: "מודל של התכנית, עם המגרשים.", ok: "אני רואה את הקו הכחול, דרך, וחמישה מגרשים ממוספרים." }, ["לוחצים \"טעינת תכנית לדוגמה\"."]),
        sBuild({ t: "בוחרים מגרש", b: "b2", img: "out-3", why: "מספר מגרש אחד מביא את כל זכויות הבנייה שלו, ובונה עליו בניין.",
          out: "בניין על המגרש, וטבלת זכויות.", ok: "המצלמה נעה אל מגרש 633, ומתחת מופיעה טבלת הזכויות שלו." }, ["מקלידים 633 בשדה \"מספר מגרש\", ולוחצים \"בחירה\"."]),
        sBuild({ t: "אוספים דרישות", b: "b3", img: "out-4", why: "לפני שמתכננים, אוספים לרשימה אחת את דרישות העירייה ואת דרישות היזם.",
          out: "רשימת דרישות ממוספרת.", ok: "מופיעה רשימה ממוספרת של דרישות, ולכל אחת כתוב המקור." }, ["לוחצים \"חיבור\" בכל אחד משלושת המקורות, ואז \"איסוף הדרישות\"."]),
        sBuild({ t: "יוצרים שלוש חלופות", b: "b4", img: "out-5", why: "אותן זכויות יכולות להפוך לשלוש צורות בניין שונות.",
          out: "שלושה בניינים, זה לצד זה.", ok: "אני רואה שלושה בניינים: רחב ונמוך, צר וגבוה, ומדורג." }, ["לוחצים \"יצירת שלוש חלופות\"."]),
        sBuild({ t: "מקבלים הכרעה", b: "b5", img: "out-6", why: "האפליקציה משווה בין החלופות, ובוחרת אחת עם נימוק במספרים.",
          out: "חלופה נבחרת, עם נימוק.", ok: "הבניינים נצבעים בירוק, צהוב או אדום, ונבחרת חלופה ב." }, ["לוחצים \"בחירת החלופה האידיאלית\"."]),
        sBuild({ t: "בודקים את הכול", p: "בדוק את האפליקציה מקצה לקצה, כמו משתמש חדש.\n1. עבור את שלושת השלבים עם מגרש 633, ואחר כך עם מגרש 635.\n2. בדוק מקרה קצה: יעד יח\"ד שאי אפשר לעמוד בו. כל החלופות צריכות להיות אדומות, בלי הכרעה.\n3. בדוק ברוחב של טלפון (390 פיקסלים): בלי גלילה אופקית, וכל הכפתורים לחיצים.\n4. בדוק שאין שגיאות בדפדפן.\nהחזר רשימה: מה נבדק, מה עבר, מה נכשל. תקן מה שנכשל, ובדוק שוב.", why: "עוברים על האפליקציה מההתחלה, כמו מי שרואה אותה בפעם הראשונה.",
          out: "רשימה של מה נבדק ומה תוקן.",
          text: "נבדק: המהלך המלא בשני מגרשים, בטלפון, ובלי שגיאות.\nנכשל: 2 בדיקות.\nתוקן, ונבדק שוב: הכול עבר.",
          ok: "הבינה החזירה רשימה של מה נבדק ומה תוקן, והמהלך עובד גם בטלפון." }, ["עוברים בעצמכם את כל המהלך, במחשב ובטלפון."]),
        { t: "משתפים את האפליקציה", p: "הכנה למסירה.\n1. ודא שכל השינויים מוזגו לענף הראשי, ואמור לי אם נשאר משהו פתוח.\n2. עדכן את קובץ README בעברית: שם האפליקציה, מה היא עושה במשפט אחד, הכתובת החיה [להדביק כאן], ואיך משתמשים בה בשלושה צעדים.\n3. כתוב לי בשורה אחת מה האפליקציה לא עושה, כדי שאדע מה לומר כשאציג אותה.", why: "אפליקציה גמורה היא כתובת שנפתחת גם אצל אחרים.",
          inp: ["שיחת הפיתוח, פתוחה.", "הכתובת של האפליקציה ברשת."], out: "כתובת שאפשר לשלוח.", open: [CODE, LIVE],
          todo: [COPY, "עוברים ללשונית של Claude Code, ומדביקים בתיבת ההודעה.", "מוסיפים בסוף ההודעה את הכתובת של האפליקציה, ושולחים.", "פותחים חלון פרטי בדפדפן, ומדביקים בו את הכתובת.", "שולחים את הכתובת למרצה."],
          text: "taba.vercel.app", ok: "הכתובת נפתחת בחלון פרטי, בלי להיכנס לחשבון." }
      ]
    },
    c: {
      key: "mifgasshim1:nbc", name: "מפגש ג", title: "מהחלופה למודל עבודה",
      lead: "לוקחים את הבניין שנבחר, ומוציאים ממנו קובץ שנפתח בתוכנת העבודה.",
      cin: "החלופה שנבחרה במפגש ב", cout: "קובץ IFC, עם שכנים ושמש",
      need: ["מחשב עם דפדפן, וחיבור לאינטרנט.", "לא צריך חשבון, ולא צריך לסיים קודם את מפגש ב: עובדים על החלופה לדוגמה.", "תוכנת עבודה שפותחת קובץ IFC, למשל Revit. בלי תוכנה כזו, עוצרים אחרי הורדת הקובץ."],
      end: "c-6", endOn: "יש לך קובץ IFC של הבניין והשכנים, מוכן לפתיחה בתוכנת העבודה.",
      steps: [
        { t: "פותחים את מפגש ג במצב דוגמה", go: "c/start", gl: "פתיחת מפגש ג", img: "c-0", why: "עובדים על בניין מוכן: החלופה שנבחרה למגרש 633.",
          inp: ["מחשב עם דפדפן, וחיבור לאינטרנט."], out: "מפגש ג פתוח, עם הבניין לדוגמה.",
          todo: [GO, "בודקים שהכפתור \"דוגמה\" מסומן. אם לא, לוחצים עליו.", "קוראים את שורת הפרויקט שמתחת לכותרת.", "חוזרים ללשונית של המחברת."],
          ok: "בשורת הפרויקט כתוב: מגרש 633, חלופה ב." },
        sTool({ t: "מציבים את הבניין במקום", go: "c/volume", img: "c-1", why: "הבניין מקבל כתובת אמיתית ושכנים.",
          out: "הבניין במודל, בין השכנים.",
          q: "מה הבניין הגבוה ביותר בטווח 50 מטר מהמגרש, ואיזו השפעה יש לו על ההצללה בין השעות 8:00 ל-10:00 בבוקר? ענה בעברית, בפסקה אחת, וציין מה בדקת ומה הנחת.",
          ok: "אני רואה את הבניין בין השכנים, ושורה שמשווה את הגובה שלו לשכן הגבוה." }, ["לוחצים \"הצבת הוולום במרחב\"."]),
        sTool({ t: "ממלאים כרטיס שטח", go: "c/site", img: "c-2", why: "כל מה שקיים במגרש נאסף למסמך אחד, במקום ארבעים תמונות בתיקייה.",
          out: "כרטיס שטח אחד.", ok: "מופיע כרטיס שטח, וכתוב כמה אחוזים מהשדות מלאים." }, ["לוחצים \"יצירת כרטיס שטח\"."]),
        sTool({ t: "בודקים שמש וצל", go: "c/climate", img: "c-3", why: "השמש קובעת איפה כדאי לפתוח חלונות, ועל מי הבניין מטיל צל.",
          out: "שעות אור לכל חזית.", ok: "אני רואה טבלה של שעות אור לכל חזית, וכתוב איזו חזית מועדפת לפתחים." }, ["לוחצים \"שמירת הנתונים הסטטוטוריים\", ואז \"המשך\".", "לוחצים \"הרצת ניתוח אקלים\"."]),
        sTool({ t: "מריצים בדיקת היתכנות", go: "c/feasibility", img: "c-4", why: "הבעיות מתגלות עכשיו, לפני שמשרטטים, ולא בשלב ההיתר.",
          out: "כרטיס היתכנות, עם רמזור לכל בדיקה.",
          q: "איזו בעיה בוולום הזה, אם לא תתוקן עכשיו, תעלה לי הכי הרבה זמן בשלב ההיתר? ענה בעברית, בשלוש שורות: הבעיה, למה, ומה לתקן.",
          ok: "מופיעה טבלה עם רמזור לכל בדיקה, ושורת מסקנה: אין חריגות, ויש אזהרה אחת." }, ["לוחצים \"הרצת בדיקת היתכנות\"."]),
        sTool({ t: "מתארים את הכוונה העיצובית", go: "c/intent", img: "c-5", why: "תיאור במילים הופך לרשימה של חומרים, גוונים ופתחים.",
          out: "שפה עיצובית: חומרים, גוון ופתחים.", ok: "מופיעים חומרי מעטפת, חומרי פנים, ושיעור פתחים לכל חזית." }, ["לוחצים \"תרגום לשפה עיצובית\"."]),
        sTool({ t: "מייצאים את המודל", go: "c/export", img: "c-6", why: "הכול מתאגד לקובץ אחד, שנפתח בתוכנת העבודה שלך.",
          out: "קובץ IFC במחשב.",
          q: "מה הפרמטר הראשון שתרצה לדייק כשתפתח את הקובץ ב-Revit? ענה בעברית, בשורה אחת, ונמק במשפט.",
          ok: "ירד קובץ IFC, והוא נפתח בתוכנה עם הבניין והשכנים." }, ["לוחצים \"ייצוא IFC\". הקובץ יורד לתיקיית ההורדות.", "פותחים את הקובץ בתוכנת העבודה שלך."])
      ]
    }
  };
  var BID = (location.search.match(/[?&]m=([abc])\b/) || [0, "b"])[1];
  var BOOK = BOOKS[BID], STEPS = BOOK.steps, KEY = BOOK.key;
  function vid(n) { return BID === "b" ? String(n) : BID + "-" + n; }
  var SECS = [["need", "מה צריך"], ["open", "מה פותחים"], ["todo", "מה עושים"], ["example", "דוגמה"], ["done", "סיימתי"]];

  var S = { done: {}, vids: {}, edit: false, live: "" };
  try { var x = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in x) S[k] = x[k]; } catch (e) { /* אין שמירה */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* מצב פרטי */ }
    var m = $("ai-menu"); if (m) { try { m.status = "נשמר"; } catch (e) { /* הרכיב עוד לא נטען */ } }
  }
  var SHARED = {}, FILES = {};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function promptOf(st) { return st.b ? bp(st.b) : st.m !== undefined ? (MVP[st.m] || {}).x || "" : st.p || ""; }
  function safeUrl(u) { u = String(u || "").trim(); return /^(https?:\/\/|videos\/)/i.test(u) ? u : ""; }
  function liveUrl() { var u = String(S.live || "").trim(); if (u && !/^https?:\/\//i.test(u)) u = "https://" + u; return /^https:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(u) ? u : ""; }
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

  /* ---------- סרטון: מוצג רק כשיש ---------- */
  function safeUrl(u) { u = String(u || "").trim(); return /^(https?:\/\/|videos\/)/i.test(u) ? u : ""; }
  function vidSrc(n) { var k = vid(n); return safeUrl((S.vids && S.vids[k]) || SHARED[k] || FILES[k]); }
  function frame(src) { return '<iframe src="' + esc(src) + '" title="סרטון הדגמה" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'; }
  function embed(u) {
    var m;
    if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{6,})/))) return frame("https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0");
    if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return frame("https://player.vimeo.com/video/" + m[1]);
    if ((m = u.match(/loom\.com\/(?:share|embed)\/([\w-]+)/))) return frame("https://www.loom.com/embed/" + m[1]);
    if ((m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return frame("https://drive.google.com/file/d/" + m[1] + "/preview");
    if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u)) return '<video controls preload="metadata" playsinline src="' + esc(u) + '"></video>';
    return '<a href="' + esc(u) + '" target="_blank" rel="noopener">פתיחת הסרטון בחלון חדש</a>';
  }
  function vidHtml(n) {
    var u = vidSrc(n), h = u ? '<h4>סרטון של השלב</h4><div class="vid">' + embed(u) + "</div>" : "";
    if (S.edit) h += '<div class="vid-edit"><label for="vid' + n + '">קישור לסרטון של שלב ' + n + '</label><div class="row"><input id="vid' + n + '" type="url" dir="ltr" placeholder="https://" value="' + esc((S.vids && S.vids[vid(n)]) || "") + '"><button class="btn small" type="button" data-vsave="' + n + '">שמירה</button></div></div>';
    return h;
  }


  /* ---------- הניתוב: #open, #shlav-N, #end ---------- */
  function pos() { var m = location.hash.match(/^#shlav-(\d+)$/); if (m && +m[1] >= 1 && +m[1] <= STEPS.length) return +m[1]; return location.hash === "#end" ? "end" : "open"; }
  function count() { return STEPS.filter(function (_, i) { return S.done[i + 1]; }).length; }
  function nextOpen() { var n = 0; while (n < STEPS.length && S.done[n + 1]) n++; return n < STEPS.length ? "#shlav-" + (n + 1) : "#end"; }
  function shot(name, alt) { return '<a class="shot" href="assets/nb/' + name + '.jpg" target="_blank" rel="noopener"><img src="assets/nb/' + name + '.jpg" alt="' + esc(alt) + '"></a>'; }
  function ol(list) { return '<ol class="todo">' + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>"; }

  /* ---------- סרגל הצד: מחברת, שלב, סעיף ---------- */
  function railHtml(p) {
    var h = '<p class="r-h">המחברות</p>';
    ["a", "b", "c"].forEach(function (id) {
      var bk = BOOKS[id], cur = id === BID;
      h += '<a class="r-book' + (cur ? " on" : "") + '" href="notebook.html' + (id === "b" ? "" : "?m=" + id) + '"><b>' + bk.name + "</b><span>" + esc(bk.title) + "</span></a>";
      if (!cur) return;
      h += '<ol class="r-steps"><li><a class="r-step' + (p === "open" ? " on" : "") + '" href="#open"><i></i><span>פתיחה: מה בונים ומה צריך</span></a></li>';
      STEPS.forEach(function (st, i) {
        var n = i + 1;
        h += '<li><a class="r-step' + (p === n ? " on" : "") + (S.done[n] ? " done" : "") + '" href="#shlav-' + n + '"><i>' + n + "</i><span>" + esc(st.t) + "</span></a>";
        if (p === n) h += '<ol class="r-secs">' + SECS.map(function (s, j) { return '<li><button type="button" data-sec="' + s[0] + '">' + (j + 1) + ". " + s[1] + "</button></li>"; }).join("") + "</ol>";
        h += "</li>";
      });
      h += '<li><a class="r-step' + (p === "end" ? " on" : "") + '" href="#end"><i></i><span>סיום: התוצאה הסופית</span></a></li></ol>';
    });
    return h;
  }

  /* ---------- הדף הראשי ---------- */
  function openItem(o) {
    if (o[1] !== "@live") return '<li><a class="btn" href="' + o[1] + '" target="_blank" rel="noopener">' + esc(o[0]) + "</a></li>";
    var u = liveUrl();
    return "<li>" + (u ? '<a class="btn" href="' + esc(u) + '" target="_blank" rel="noopener">' + o[0] + "</a>" : "<span>" + o[0] + ": הכתובת שקיבלתם בשלב \"מחברים את Vercel\".</span>") + "</li>";
  }
  function todoItem(st, i, x) {
    if (x === COPY) return '<li>לוחצים על הכפתור: <button class="btn bx" type="button" data-copy="' + i + '">העתקת הפרומפט</button> <button class="btn link" type="button" data-show>הצגת הפרומפט</button><span class="toast"></span><pre class="prm" hidden>' + esc(promptOf(st)) + "</pre></li>";
    if (x === GO) return '<li>לוחצים על הכפתור: <a class="btn bx" href="index.html#' + st.go + '" target="_blank" rel="noopener">' + (st.gl || "פתיחת התחנה") + "</a> היא נפתחת בלשונית חדשה.</li>";
    return "<li>" + esc(x) + "</li>";
  }
  function stepHtml(st, i) {
    var n = i + 1, on = !!S.done[n], last = n === STEPS.length;
    var opens = st.open || (st.go ? [["האפליקציה: " + (st.gl || "התחנה של השלב"), "index.html#" + st.go]] : []);
    return '<p class="kick">' + BOOK.name + " · שלב " + n + " מתוך " + STEPS.length + "</p>" +
      "<h1>" + esc(st.t) + '</h1><p class="why">' + esc(st.why) + "</p>" +
      '<ol class="chain"><li><span>קלט</span><b>' + esc(st.inp[0].replace(/\.$/, "")) + '</b></li><li class="out"><span>פלט</span><b>' + esc(st.out.replace(/\.$/, "")) + "</b></li></ol>" +
      '<section id="sec-need"><h2><i>1</i>מה צריך לפני שמתחילים</h2>' + ol(st.inp) + "</section>" +
      '<section id="sec-open"><h2><i>2</i>מה פותחים</h2><ul class="opens">' + opens.map(openItem).join("") + "</ul></section>" +
      '<section id="sec-todo"><h2><i>3</i>מה עושים</h2><ol class="todo">' + st.todo.map(function (x) { return todoItem(st, i, x); }).join("") + "</ol>" +
        (st.ask ? '<div class="ask"><label for="liveIn">הכתובת של האפליקציה שלי ברשת</label><div class="row"><input id="liveIn" type="url" dir="ltr" placeholder="https://' + (BOOK.repo || "app") + '.vercel.app" value="' + esc(S.live || "") + '"><button class="btn" type="button" data-live>שמירה</button></div><p class="tiny" id="liveMsg">' + (liveUrl() ? "נשמר. הכתובת תופיע ככפתור בכל שלב." : "נשמרת בדפדפן שלך, ומופיעה ככפתור בשלבים הבאים.") + "</p></div>" : "") +
        (st.q ? '<p class="extra">רוצים להעמיק? <button class="btn link" type="button" data-copyq="' + i + '">העתקת שאלה לבינה</button><span class="toast"></span> מדביקים אותה ב-Claude, יחד עם מה שמופיע בפלט.</p>' : "") +
        (st.help ? '<p class="extra">נתקעתם? <button class="btn link" type="button" data-copyh="' + i + '">העתקת פרומפט עזרה</button><span class="toast"></span> מדביקים אותו ב-Claude, והיא מדריכה צעד אחרי צעד.</p>' : "") +
      "</section>" +
      '<section id="sec-example"><h2><i>4</i>דוגמה: כך זה נראה כשמצליחים</h2>' + (st.img ? shot(st.img, "דוגמה לתוצאה של שלב " + n) : '<pre class="ex">' + esc(st.text) + "</pre>") +
        '<div data-vid="' + n + '">' + vidHtml(n) + "</div></section>" +
      '<section id="sec-done"><h2><i>5</i>סיימתי</h2><label class="vee' + (on ? " on" : "") + '"><input type="checkbox" data-done="' + n + '"' + (on ? " checked" : "") + "><span><b>" + esc(st.ok) + "</b>אם זה מה שרואים, מסמנים וי.</span></label></section>" +
      '<nav class="walk2">' + (n > 1 ? '<a class="btn" href="#shlav-' + (n - 1) + '">השלב הקודם</a>' : '<a class="btn" href="#open">לפתיחה</a>') +
        '<a class="btn bx' + (on ? "" : " wait") + '" id="fwd" href="' + (last ? "#end" : "#shlav-" + (n + 1)) + '">' + (last ? "לסיום" : "לשלב " + (n + 1) + ": " + esc(STEPS[n].t)) + "</a></nav>";
  }
  function openHtml() {
    var d = count();
    return '<p class="kick">' + BOOK.name + " · מחברת התרגיל</p><h1>" + esc(BOOK.title) + '</h1><p class="why"><mark>' + esc(BOOK.lead) + "</mark></p>" +
      '<ol class="chain"><li><span>קלט</span><b>' + esc(BOOK.cin) + '</b></li><li class="out"><span>פלט</span><b>' + esc(BOOK.cout) + "</b></li></ol>" +
      '<section><h2>איך עובדים עם המחברת</h2>' + ol(["עובדים לפי הסדר, שלב אחרי שלב. " + STEPS.length + " שלבים.", "בכל שלב חמישה סעיפים: מה צריך, מה פותחים, מה עושים, דוגמה, סיימתי.", "משווים את מה שיצא לדוגמה. אם זה דומה, מסמנים וי.", "כל השלבים מופיעים בסרגל שבצד, ושלב שסומן מקבל וי ירוק."]) + "</section>" +
      "<section><h2>מה צריך לכל המחברת</h2>" + ol(BOOK.need) + "</section>" +
      '<section><h2>כל השלבים</h2><ol class="todo all">' + STEPS.map(function (st, i) { return '<li><a href="#shlav-' + (i + 1) + '">' + esc(st.t) + "</a>" + (S.done[i + 1] ? ' <em class="ok">בוצע</em>' : "") + "</li>"; }).join("") + "</ol></section>" +
      '<nav class="walk2"><span></span><a class="btn bx" href="' + nextOpen() + '">' + (d === STEPS.length ? "לסיום" : d ? "המשך: שלב " + nextOpen().replace("#shlav-", "") : "התחלה: שלב 1") + "</a></nav>";
  }
  function endHtml() {
    var all = count() === STEPS.length, miss = STEPS.map(function (st, i) { return S.done[i + 1] ? "" : '<li><a href="#shlav-' + (i + 1) + '">שלב ' + (i + 1) + ": " + esc(st.t) + "</a></li>"; }).join("");
    return '<p class="kick">' + BOOK.name + ' · סיום</p><h1>התוצאה הסופית</h1><p class="why' + (all ? " fin" : "") + '">' + (all ? "סיימת. " + esc(BOOK.endOn) : "כשכל השלבים מסומנים, זו התוצאה שאמורה להיות לך.") + "</p>" +
      '<ol class="chain"><li><span>קלט</span><b>' + esc(BOOK.cin) + '</b></li><li class="out"><span>פלט</span><b>' + esc(BOOK.cout) + "</b></li></ol>" +
      (all ? "" : '<section><h2>שלבים שעוד לא סומנו</h2><ul class="miss">' + miss + "</ul></section>") +
      "<section><h2>כך זה נראה</h2>" + shot(BOOK.end, "התוצאה הסופית") + "</section>" +
      '<nav class="walk2"><a class="btn" href="#shlav-' + STEPS.length + '">השלב האחרון</a><span></span></nav>';
  }
  function status() {
    var d = count();
    $("#progress").textContent = d + " מתוך " + STEPS.length;
    $("#bar").style.inlineSize = Math.round(d / STEPS.length * 100) + "%";
  }
  function render(keep) {
    var p = pos();
    document.title = BOOK.title + " · מחברת התרגיל של " + BOOK.name;
    $("#rail").innerHTML = railHtml(p);
    $("#nbWhere").textContent = BOOK.name + " · " + (p === "open" ? "פתיחה" : p === "end" ? "סיום" : "שלב " + p + " מתוך " + STEPS.length);
    $("#pane").innerHTML = p === "open" ? openHtml() : p === "end" ? endHtml() : stepHtml(STEPS[p - 1], p - 1);
    document.body.classList.remove("rail-open");
    status();
    if (!keep) window.scrollTo({ top: 0, behavior: "instant" });
  }
  window.addEventListener("hashchange", function () { render(); });

  document.addEventListener("change", function (e) {
    var n = e.target.getAttribute && e.target.getAttribute("data-done"); if (!n) return;
    if (e.target.checked) S.done[n] = true; else delete S.done[n];
    save(); render(true);
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("button") : null, a; if (!t) return;
    var toast = t.parentNode.querySelector(".toast");
    if ((a = t.getAttribute("data-copy")) !== null) copy(promptOf(STEPS[+a]), toast);
    else if ((a = t.getAttribute("data-copyq")) !== null) copy(STEPS[+a].q, toast);
    else if ((a = t.getAttribute("data-copyh")) !== null) copy(STEPS[+a].help, toast);
    else if (t.hasAttribute("data-show")) { var pre = t.parentNode.querySelector("pre"); pre.hidden = !pre.hidden; t.textContent = pre.hidden ? "הצגת הפרומפט" : "הסתרת הפרומפט"; }
    else if ((a = t.getAttribute("data-sec")) !== null) { var el = $("#sec-" + a); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); document.body.classList.remove("rail-open"); }
    else if (t.id === "railBtn") document.body.classList.toggle("rail-open");
    else if (t.hasAttribute("data-live")) { S.live = $("#liveIn").value.trim(); var okU = liveUrl(); if (!okU) S.live = ""; save(); $("#liveMsg").textContent = okU ? "נשמר. הכתובת תופיע ככפתור בכל שלב." : "זו לא כתובת תקינה. היא צריכה להיראות כך: https://" + (BOOK.repo || "app") + ".vercel.app"; }
    else if ((a = t.getAttribute("data-vsave")) !== null) { var v = safeUrl($("#vid" + a).value); S.vids = S.vids || {}; if (v) S.vids[vid(a)] = v; else delete S.vids[vid(a)]; save(); $('[data-vid="' + a + '"]').innerHTML = vidHtml(+a); }
  });

  /* כפתור הלוגו: פעולות המערכת */
  function setMenu() {
    var m = $("ai-menu"); if (!m) return;
    try {
      m.items = [
        { label: "הוספת סרטונים", pressed: !!S.edit, onSelect: function () { S.edit = !S.edit; save(); setMenu(); render(true); } },
        { label: "העתקת רשימת הסרטונים", onSelect: function () { var o = {}; STEPS.forEach(function (_, i) { var k = vid(i + 1), v = (S.vids && S.vids[k]) || SHARED[k]; if (v) o[k] = v; }); copy(JSON.stringify(o, null, 1), null); m.status = "הרשימה הועתקה"; } },
        { label: "איפוס הסימונים במחברת הזו", onSelect: function () { if (!window.confirm("למחוק את כל הסימונים במחברת של " + BOOK.name + "?")) return; S.done = {}; save(); location.hash = "#open"; render(); } }
      ];
    } catch (e) { /* הרכיב עוד לא נטען */ }
  }
  if (/[?&]edit=1/.test(location.search)) { S.edit = true; save(); }

  function loadVideos() {
    if (!window.fetch) return;
    var jobs = [fetch("assets/notebook-videos.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) {
      Object.keys(j || {}).forEach(function (k) { if (/^([ac]-)?\d+$/.test(k) && safeUrl(j[k])) SHARED[k] = j[k]; });
    }).catch(function () { /* אין קובץ */ })];
    STEPS.forEach(function (_, i) {
      var k = vid(i + 1), u = "videos/shlav-" + k + ".mp4";
      jobs.push(fetch(u, { method: "HEAD" }).then(function (r) { if (r.ok && /video|octet/.test(r.headers.get("content-type") || "")) FILES[k] = u; }).catch(function () { /* אין קובץ */ }));
    });
    Promise.all(jobs).then(function () { $$("[data-vid]").forEach(function (el) { el.innerHTML = vidHtml(+el.getAttribute("data-vid")); }); });
  }

  if (!location.hash) history.replaceState(null, "", location.pathname + location.search + "#open");
  render(); loadVideos();
  if (window.customElements && customElements.whenDefined) customElements.whenDefined("ai-menu").then(setMenu);
})();
