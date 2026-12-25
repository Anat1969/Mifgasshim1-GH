/* מחברות התרגיל: מחברת לכל מפגש (notebook.html?m=a, בלי פרמטר למפגש ב, ?m=c), באותה תבנית.
   דף אחד, טורי: שלב אחרי שלב, מהקלט לפלט. בכל שלב: הסבר, מה עושים, פרומפט, דוגמה, ווי אחד.
   פרומפטי הבנייה נקראים מ-assets/prompts-a.js ומ-assets/prompts-b.js. הסימונים נשמרים בדפדפן בלבד. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var BUILD = window.BUILD_PROMPTS || [];
  function bp(id) { var b = BUILD.filter(function (x) { return x.id === id; })[0]; return b ? b.x : ""; }

  var MVP = window.MVP_PROMPTS || [];
  var PASTE = ["מעתיקים את הפרומפט.", "מדביקים אותו ב-Claude Code, ושולחים.", "כשהבינה מסיימת, מאשרים את השינוי ופותחים את האפליקציה."];
  var CHAT = ["מעתיקים את הפרומפט.", "מדביקים אותו בשיחה חדשה ב-Claude, ושולחים."];
  var C1 = "https://claude.ai/new";
  function tool(btn) { return ["פותחים את התחנה. המצב הוא \"דוגמה\".", "קוראים את ההסבר, ולוחצים \"המשך\".", "לוחצים \"" + btn + "\"."]; }

  /* מחברת לכל מפגש. שלב: t כותרת, why הסבר, todo מה עושים, ואז אחד מאלה:
     p פרומפט, b מזהה ב-prompts-b.js, m מספר ב-prompts-a.js, או go תחנה באפליקציה (ואז q שאלה לבינה, אם יש).
     img צילום ב-assets/nb, או text דוגמה בטקסט. ok איך יודעים שהצליח. */
  var BOOKS = {
    a: {
      key: "mifgasshim1:nba", name: "מפגש א", title: "ניהול הסטודיו",
      lead: "בונים כלי שמראה איפה כל פרויקט עומד מול התקציב.",
      cin: "פרויקט אחד מהמשרד", cout: "רמזור תקציב וסקירה שבועית",
      end: { img: "a-6" },
      endOn: "סיימת. יש לך כלי שמראה איזה פרויקט חורג, ומה הפעולה הבאה.",
      steps: [
        {
          t: "מפרקים את המשרד לחמש ישויות", where: "Claude", url: C1,
          p: "אני מנהל משרד אדריכלות. עזור לי לפרק את המשרד לחמש ישויות, ולכל ישות הצע שדות חובה בלבד, בטבלה קצרה.",
          why: "לפני שבונים כלי, מחליטים מה הוא מחזיק.",
          todo: CHAT.concat(["משאירים בטבלה רק שדות שבאמת ממלאים במשרד."]),
          text: "פרויקט: שם, מזמין, סטטוס, שכר טרחה מאושר\nשלב: שם, תקציב, סטטוס\nאיש מקצוע: שם, תפקיד, תעריף לשעה\nעלות: תאריך, סכום, סוג\nתקציב: סכום התקציבים של השלבים",
          ok: "יש לי טבלה קצרה: חמש ישויות, ולכל אחת שדות חובה."
        },
        {
          t: "קובעים שלבים ועלויות", where: "Claude", url: C1,
          p: "הצע רשימת שלבי עבודה טיפוסית של משרד אדריכלות לפרויקט מסוג [סוג פרויקט], ולכל שלב שלוש עלויות פנימיות אופייניות.",
          why: "כל פרויקט מתחלק לשלבים, ולכל שלב יש תקציב משלו.",
          todo: ["מעתיקים את הפרומפט.", "מחליפים את [סוג פרויקט] בסוג של פרויקט אמיתי, למשל: בית פרטי.", "מדביקים באותה שיחה ב-Claude, ושולחים."],
          text: "תכנון: 90,000 ש\"ח\nהיתר: 30,000 ש\"ח\nליווי ביצוע: 50,000 ש\"ח\nסגירה ומסירה: 10,000 ש\"ח\nסוגי עלות: שעות צוות, יועץ, הוצאה ישירה",
          ok: "יש לי רשימת שלבים לפרויקט אחד, ותקציב לכל שלב."
        },
        {
          t: "קובעים מתי נדלק אור אדום", where: "Claude", url: C1,
          p: "הצע שלושה ספי סטייה לתקציב ולוח זמנים של פרויקט במשרד אדריכלות (ירוק, צהוב, אדום). לכל סף פעולה מומלצת אחת.",
          why: "רמזור הופך מספר להחלטה: להמשיך, לבדוק, או לעצור.",
          todo: CHAT.concat(["מחליטים על שלושה ספים, וכותבים אותם."]),
          text: "ירוק: עד 80% מהתקציב\nצהוב: מעל 80%, כשהשלב עוד פתוח\nאדום: מעל 100%",
          ok: "יש לי שלושה ספים כתובים, ופעולה אחת לכל סף."
        },
        {
          t: "בונים את המסכים", m: 0, img: "a-4",
          why: "הפרומפט הראשון בונה שלושה מסכים, וטוען פרויקט לדוגמה.",
          todo: ["פותחים תיקיית קוד חדשה ב-GitHub, ומחברים אותה ל-Claude Code. ההסבר בשלב 1 במחברת של מפגש ב."].concat(PASTE),
          ok: "רואים את הפרויקט \"בית פרטי\" עם ארבעה שלבים."
        },
        {
          t: "מוסיפים חישובים ורמזור", m: 1, img: "a-5",
          why: "עכשיו הכלי מחשב כמה מהתקציב נוצל, וצובע כל שלב.",
          todo: PASTE,
          ok: "תכנון באדום ב-109%, והפרויקט כולו ב-91%."
        },
        {
          t: "משלימים: גרף וסקירה שבועית", m: 2, img: "a-6",
          why: "עמוד אחד שמראה לכל הפרויקטים סטטוס, סטייה ופעולה הבאה.",
          todo: PASTE.concat(["ממלאים \"פעולה הבאה\" לפרויקט אחד."]),
          ok: "רואים גרף פסים עם שורת מסקנה, ויש עמוד סקירה שבועית."
        }
      ]
    },
    b: {
      key: "mifgasshim1:nb2", name: "מפגש ב", title: "מבחן התב\"ע",
      lead: "בונים אפליקציה אחת, שלב אחרי שלב.",
      cin: "תב\"ע ומספר מגרש", cout: "חלופת בינוי נבחרת, עם נימוק",
      end: { img: "out-6" },
      endOn: "סיימת. יש לך אפליקציה חיה שבוחרת חלופת בינוי.",
      steps: [
        {
          t: "מכינים שלושה חשבונות",
          why: "צריך מקום שבו נכתב הקוד, מקום שבו הוא נשמר, ומקום שבו האפליקציה חיה ברשת.",
          todo: ["פותחים חשבון ב-Claude, ב-GitHub וב-Vercel, עם אותה כתובת מייל.", "ב-GitHub יוצרים תיקיית קוד חדשה (ריפו), עם קובץ README.", "מחברים את Claude Code ואת Vercel לתיקייה הזו."],
          where: "Claude", url: C1, p: "אני אדריכלית, בלי רקע בתכנות.\nאני רוצה לבנות אפליקציה סטטית עם Claude Code, לשמור אותה ב-GitHub, ולפרסם אותה ב-Vercel.\nהדרך אותי צעד אחד בכל פעם, ואל תמשיך לצעד הבא לפני שאישרתי שהקודם הצליח.\nהסדר: חשבון GitHub וריפו חדש עם README, חיבור של Claude Code לריפו, חשבון Vercel וחיבור שלו לריפו, ובסוף כתובת חיה.\nלפני כל צעד שאל אותי מה אני רואה על המסך, כי הכפתורים משתנים.\nבסוף ודא איתי ארבעה דברים: יש ריפו עם README, הריפו מופיע ב-Claude Code, הפרויקט ב-Vercel מחובר לריפו, והכתובת החיה נפתחת.",
          text: "תיקיית הקוד: github.com/ha-shem-sheli/taba\nהאפליקציה ברשת: taba.vercel.app",
          ok: "יש לי שתי כתובות, והתיקייה מופיעה ב-Claude Code."
        },
        { t: "בונים את השלד", b: "b0", img: "out-1", why: "הפרומפט הראשון מסביר לבינה מי אני, מה האפליקציה עושה, ואיך המסך בנוי.", todo: PASTE, ok: "רואים כותרת ושלושה שלבים, בעברית, מימין לשמאל." },
        { t: "מעלים מסמכים ורואים את התכנית", b: "b1", img: "out-2", why: "האפליקציה מקבלת את מסמכי התב\"ע, ומציגה את התכנית בתלת-ממד.", todo: PASTE.concat(["באפליקציה: מעלים הוראות, תשריט וטבלת זכויות, או לוחצים \"טעינת תכנית לדוגמה\"."]), ok: "רואים את הקו הכחול, דרך, וחמישה מגרשים ממוספרים." },
        { t: "בוחרים מגרש", b: "b2", img: "out-3", why: "מספר מגרש אחד מביא את כל זכויות הבנייה שלו, ובונה עליו בניין.", todo: PASTE.concat(["באפליקציה: מקלידים 633."]), ok: "המצלמה נעה אל מגרש 633, ומתחת מופיעה שורת הזכויות שלו." },
        { t: "אוספים דרישות", b: "b3", img: "out-4", why: "לפני שמתכננים, אוספים לרשימה אחת את דרישות העירייה ואת דרישות היזם.", todo: PASTE.concat(["באפליקציה: לוחצים \"חיבור\" בשלושת המקורות, ואז \"איסוף הדרישות\"."]), ok: "מופיעה רשימה ממוספרת של דרישות, ולכל אחת כתוב המקור." },
        { t: "יוצרים שלוש חלופות", b: "b4", img: "out-5", why: "אותן זכויות יכולות להפוך לשלוש צורות בניין שונות.", todo: PASTE.concat(["באפליקציה: לוחצים \"יצירת שלוש חלופות\"."]), ok: "רואים שלושה בניינים זה לצד זה: רחב ונמוך, צר וגבוה, ומדורג." },
        { t: "מקבלים הכרעה", b: "b5", img: "out-6", why: "האפליקציה משווה בין החלופות, ובוחרת אחת עם נימוק במספרים.", todo: PASTE.concat(["באפליקציה: לוחצים \"בחירת החלופה האידיאלית\"."]), ok: "הבניינים נצבעים בירוק, צהוב או אדום, ונבחרת חלופה ב." },
        {
          t: "בודקים את הכול", p: "בדוק את האפליקציה מקצה לקצה, כמו משתמש חדש.\n1. עבור את שלושת השלבים עם מגרש 633, ואחר כך עם מגרש 635.\n2. בדוק מקרה קצה: יעד יח\"ד שאי אפשר לעמוד בו. כל החלופות צריכות להיות אדומות, בלי הכרעה.\n3. בדוק ברוחב של טלפון (390 פיקסלים): בלי גלילה אופקית, וכל הכפתורים לחיצים.\n4. בדוק שאין שגיאות בדפדפן.\nהחזר רשימה: מה נבדק, מה עבר, מה נכשל. תקן מה שנכשל, ובדוק שוב.",
          why: "עוברים על האפליקציה מההתחלה, כמו מי שרואה אותה בפעם הראשונה.",
          todo: PASTE.concat(["עוברים בעצמכם את כל המהלך, במחשב ובטלפון."]),
          text: "נבדק: המהלך המלא בשני מגרשים, בטלפון, ובלי שגיאות.\nנכשל: 2 בדיקות.\nתוקן, ונבדק שוב: הכול עבר.",
          ok: "הבינה החזירה רשימה של מה נבדק ומה תוקן, והמהלך עובד גם בטלפון."
        },
        {
          t: "משתפים את האפליקציה", p: "הכנה למסירה.\n1. ודא שכל השינויים מוזגו לענף הראשי, ואמור לי אם נשאר משהו פתוח.\n2. עדכן את קובץ README בעברית: שם האפליקציה, מה היא עושה במשפט אחד, הכתובת החיה [להדביק כאן], ואיך משתמשים בה בשלושה צעדים.\n3. כתוב לי בשורה אחת מה האפליקציה לא עושה, כדי שאדע מה לומר כשאציג אותה.",
          why: "אפליקציה גמורה היא כתובת שנפתחת גם אצל אחרים.",
          todo: ["מעתיקים את הפרומפט, ומוסיפים בו את כתובת האפליקציה.", "מדביקים אותו ב-Claude Code, ושולחים.", "פותחים את הכתובת בחלון פרטי, ושולחים אותה למרצה."],
          text: "taba.vercel.app",
          ok: "הכתובת נפתחת בחלון פרטי, בלי להיכנס לחשבון."
        }
      ]
    },
    c: {
      key: "mifgasshim1:nbc", name: "מפגש ג", title: "מהחלופה למודל עבודה",
      lead: "לוקחים את הבניין שנבחר, ומוציאים ממנו קובץ שנפתח בתוכנת העבודה.",
      cin: "החלופה שנבחרה במפגש ב", cout: "קובץ IFC, עם שכנים ושמש",
      end: { img: "c-6" },
      endOn: "סיימת. יש לך קובץ IFC של הבניין והשכנים, מוכן לפתיחה בתוכנת העבודה.",
      steps: [
        {
          t: "מציבים את הבניין במקום", go: "c/volume", img: "c-1",
          why: "הבניין שנבחר במפגש ב מקבל כתובת אמיתית ושכנים.",
          todo: tool("הצבת הוולום במרחב"),
          q: "מה הבניין הגבוה ביותר בטווח 50 מטר מהמגרש, ואיזו השפעה יש לו על ההצללה בין השעות 8:00 ל-10:00 בבוקר? ענה בעברית, בפסקה אחת, וציין מה בדקת ומה הנחת.",
          ok: "רואים את הבניין בין השכנים, ושורה שמשווה את הגובה שלו לשכן הגבוה."
        },
        {
          t: "ממלאים כרטיס שטח", go: "c/site", img: "c-2",
          why: "כל מה שקיים במגרש נאסף למסמך אחד, במקום ארבעים תמונות בתיקייה.",
          todo: tool("יצירת כרטיס שטח"),
          ok: "מופיע כרטיס שטח, וכתוב כמה אחוזים מהשדות מלאים."
        },
        {
          t: "בודקים שמש וצל", go: "c/climate", img: "c-3",
          why: "השמש קובעת איפה כדאי לפתוח חלונות, ועל מי הבניין מטיל צל.",
          todo: ["פותחים את התחנה. המצב הוא \"דוגמה\".", "קוראים את ההסבר, ולוחצים \"המשך\".", "לוחצים \"שמירת הנתונים הסטטוטוריים\", ואז \"המשך\".", "לוחצים \"הרצת ניתוח אקלים\"."],
          ok: "רואים טבלה של שעות אור לכל חזית, וכתוב איזו חזית מועדפת לפתחים."
        },
        {
          t: "מריצים בדיקת היתכנות", go: "c/feasibility", img: "c-4",
          why: "הבעיות מתגלות עכשיו, לפני שמשרטטים, ולא בשלב ההיתר.",
          todo: tool("הרצת בדיקת היתכנות"),
          q: "איזו בעיה בוולום הזה, אם לא תתוקן עכשיו, תעלה לי הכי הרבה זמן בשלב ההיתר? ענה בעברית, בשלוש שורות: הבעיה, למה, ומה לתקן.",
          ok: "מופיעה טבלה עם רמזור לכל בדיקה, ושורת מסקנה: אין חריגות, ויש אזהרה אחת."
        },
        {
          t: "מתארים את הכוונה העיצובית", go: "c/intent", img: "c-5",
          why: "תיאור במילים הופך לרשימה של חומרים, גוונים ופתחים.",
          todo: tool("תרגום לשפה עיצובית"),
          ok: "מופיעים חומרי מעטפת, חומרי פנים, ושיעור פתחים לכל חזית."
        },
        {
          t: "מייצאים את המודל", go: "c/export", img: "c-6",
          why: "הכול מתאגד לקובץ אחד, שנפתח בתוכנת העבודה שלך.",
          todo: ["פותחים את התחנה. המצב הוא \"דוגמה\".", "קוראים את ההסבר, ולוחצים \"המשך\".", "לוחצים \"ייצוא IFC\", ושומרים את הקובץ.", "פותחים את הקובץ בתוכנת העבודה שלך."],
          q: "מה הפרמטר הראשון שתרצה לדייק כשתפתח את הקובץ ב-Revit? ענה בעברית, בשורה אחת, ונמק במשפט.",
          ok: "ירד קובץ IFC, והוא נפתח בתוכנה עם הבניין והשכנים."
        }
      ]
    }
  };
  var BID = (location.search.match(/[?&]m=([abc])\b/) || [0, "b"])[1];
  var BOOK = BOOKS[BID], STEPS = BOOK.steps, KEY = BOOK.key;
  function vid(n) { return BID === "b" ? String(n) : BID + "-" + n; }

  var S = { done: {}, vids: {}, edit: false };
  try { var x = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in x) S[k] = x[k]; } catch (e) { /* אין שמירה */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* מצב פרטי */ }
    var m = $("ai-menu"); if (m) { try { m.status = "נשמר"; } catch (e) { /* הרכיב עוד לא נטען */ } }
  }
  var SHARED = {}, FILES = {};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function promptOf(st) { return st.b ? bp(st.b) : st.m !== undefined ? (MVP[st.m] || {}).x || "" : st.p || st.q || ""; }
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
    var u = vidSrc(n), h = u ? '<h3>סרטון</h3><div class="vid">' + embed(u) + "</div>" : "";
    if (S.edit) h += '<div class="vid-edit"><label for="vid' + n + '">קישור לסרטון של שלב ' + n + '</label><div class="row"><input id="vid' + n + '" type="url" dir="ltr" placeholder="https://" value="' + esc((S.vids && S.vids[vid(n)]) || "") + '"><button class="btn small" type="button" data-vsave="' + n + '">שמירה</button></div></div>';
    return h;
  }

  /* ---------- הדף ---------- */
  function shot(name, alt) { return '<a class="shot" href="assets/nb/' + name + '.jpg" target="_blank" rel="noopener"><img src="assets/nb/' + name + '.jpg" alt="' + esc(alt) + '" loading="lazy"></a>'; }
  function stepHtml(st, i) {
    var n = i + 1, on = !!S.done[n];
    return '<li class="shlav' + (on ? " done" : "") + '" id="shlav-' + n + '">' +
      '<div class="num">' + n + "</div><div class=\"body\">" +
      "<h2>" + esc(st.t) + "</h2><p class=\"why\">" + esc(st.why) + "</p>" +
      "<h3>מה עושים</h3><ol class=\"todo\">" + st.todo.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" +
      (st.go ? '<h3>איפה עושים</h3><div class="pr"><a class="btn bx" href="index.html#' + st.go + '" target="_blank" rel="noopener">פתיחת התחנה באפליקציה</a>' +
        (st.q ? '<button class="btn link" type="button" data-copy="' + i + '">העתקת שאלה לבינה</button><button class="btn link" type="button" data-show="' + i + '">הצגה</button>' : "") + '<span class="toast"></span></div>'
        : '<h3>הפרומפט</h3><div class="pr"><button class="btn bx" type="button" data-copy="' + i + '">העתקת הפרומפט</button>' +
        '<button class="btn link" type="button" data-show="' + i + '">הצגה</button>' +
        '<a class="open" href="' + (st.url || "https://claude.ai/code") + '" target="_blank" rel="noopener">פתיחת ' + (st.where || "Claude Code") + '</a><span class="toast"></span></div>') +
      '<pre hidden>' + esc(promptOf(st)) + "</pre>" +
      "<h3>דוגמה: כך נראית התוצאה</h3>" +
      (st.img ? shot(st.img, "דוגמה לתוצאה של שלב " + n) : '<pre class="ex">' + esc(st.text) + "</pre>") +
      '<div data-vid="' + n + '">' + vidHtml(n) + "</div>" +
      '<label class="vee"><input type="checkbox" data-done="' + n + '"' + (on ? " checked" : "") + "><span><b>סיימתי את שלב " + n + ".</b> " + esc(st.ok) + "</span></label>" +
      "</div></li>";
  }
  function render() {
    document.title = BOOK.title + " · מחברת התרגיל של " + BOOK.name;
    $("#kick").textContent = BOOK.name + " · מחברת התרגיל";
    $("#title").textContent = BOOK.title;
    $("#lead").textContent = BOOK.lead;
    $("#cin").textContent = BOOK.cin; $("#cout").textContent = BOOK.cout;
    $("#back").setAttribute("href", "index.html#" + { a: "b", b: "a", c: "c" }[BID]); /* הכתובות ההיסטוריות: מפגש א ב-#b, מפגש ב ב-#a */
    $("#endShot").innerHTML = shot(BOOK.end.img, "התוצאה הסופית");
    $$("[data-m]").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-m") === BID); });
    $("#steps").innerHTML = STEPS.map(stepHtml).join("");
    status();
  }
  function status() {
    var d = STEPS.filter(function (_, i) { return S.done[i + 1]; }).length, all = d === STEPS.length;
    $("#progress").textContent = d + " מתוך " + STEPS.length;
    $("#bar").style.inlineSize = Math.round(d / STEPS.length * 100) + "%";
    $("#end").classList.toggle("on", all);
    $("#endLine").textContent = all ? BOOK.endOn : "כשכל השלבים מסומנים, זו התוצאה שאמורה להיות לך.";
    var nx = 0; while (nx < STEPS.length && S.done[nx + 1]) nx++;
    var go = $("#goNext");
    go.textContent = all ? "לתוצאה הסופית" : d ? "המשך: שלב " + (nx + 1) : "התחלה: שלב 1";
    go.setAttribute("href", all ? "#end" : "#shlav-" + (nx + 1));
  }

  document.addEventListener("change", function (e) {
    var n = e.target.getAttribute && e.target.getAttribute("data-done"); if (!n) return;
    if (e.target.checked) S.done[n] = true; else delete S.done[n];
    save(); $("#shlav-" + n).classList.toggle("done", e.target.checked); status();
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("button") : null, a; if (!t) return;
    if ((a = t.getAttribute("data-copy")) !== null) copy(promptOf(STEPS[+a]), t.parentNode.querySelector(".toast"));
    else if ((a = t.getAttribute("data-show")) !== null) { var pre = t.closest(".body").querySelector("pre"); pre.hidden = !pre.hidden; t.textContent = pre.hidden ? "הצגה" : "הסתרה"; }
    else if ((a = t.getAttribute("data-vsave")) !== null) { var v = safeUrl($("#vid" + a).value); S.vids = S.vids || {}; if (v) S.vids[vid(a)] = v; else delete S.vids[vid(a)]; save(); $('[data-vid="' + a + '"]').innerHTML = vidHtml(+a); }
  });

  /* כפתור הלוגו: פעולות המערכת */
  function setMenu() {
    var m = $("ai-menu"); if (!m) return;
    try {
      m.items = [
        { label: "הוספת סרטונים", pressed: !!S.edit, onSelect: function () { S.edit = !S.edit; save(); setMenu(); render(); } },
        { label: "העתקת רשימת הסרטונים", onSelect: function () { var o = {}; STEPS.forEach(function (_, i) { var k = vid(i + 1), v = (S.vids && S.vids[k]) || SHARED[k]; if (v) o[k] = v; }); copy(JSON.stringify(o, null, 1), null); m.status = "הרשימה הועתקה"; } },
        { label: "איפוס הסימונים במחברת הזו", onSelect: function () { if (!window.confirm("למחוק את כל הסימונים במחברת של " + BOOK.name + "?")) return; S.done = {}; save(); render(); window.scrollTo(0, 0); } }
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

  render(); loadVideos();
  if (window.customElements && customElements.whenDefined) customElements.whenDefined("ai-menu").then(setMenu);
})();
