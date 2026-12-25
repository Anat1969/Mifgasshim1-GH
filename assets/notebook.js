/* מחברת התרגיל של מפגש ב: מבחן התב"ע.
   דף אחד, טורי: שלב אחרי שלב, מהקלט לפלט. בכל שלב: הסבר, מה עושים, פרומפט, דוגמה, ווי אחד.
   פרומפטי הבנייה נקראים מ-assets/prompts-b.js. הסימונים נשמרים בדפדפן בלבד. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = "mifgasshim1:nb2";
  var BUILD = window.BUILD_PROMPTS || [];
  function bp(id) { var b = BUILD.filter(function (x) { return x.id === id; })[0]; return b ? b.x : ""; }

  var PASTE = ["מעתיקים את הפרומפט.", "מדביקים אותו ב-Claude Code, ושולחים.", "כשהבינה מסיימת, מאשרים את השינוי ופותחים את האפליקציה."];

  /* שלב: t כותרת, why הסבר, todo מה עושים, p פרומפט (או b מזהה ב-prompts-b.js), img או text דוגמה, ok איך יודעים שהצליח */
  var STEPS = [
    {
      t: "מכינים שלושה חשבונות",
      why: "צריך מקום שבו נכתב הקוד, מקום שבו הוא נשמר, ומקום שבו האפליקציה חיה ברשת.",
      todo: ["פותחים חשבון ב-Claude, ב-GitHub וב-Vercel, עם אותה כתובת מייל.", "ב-GitHub יוצרים תיקיית קוד חדשה (ריפו), עם קובץ README.", "מחברים את Claude Code ואת Vercel לתיקייה הזו."],
      where: "Claude", url: "https://claude.ai/new", p: "אני אדריכלית, בלי רקע בתכנות.\nאני רוצה לבנות אפליקציה סטטית עם Claude Code, לשמור אותה ב-GitHub, ולפרסם אותה ב-Vercel.\nהדרך אותי צעד אחד בכל פעם, ואל תמשיך לצעד הבא לפני שאישרתי שהקודם הצליח.\nהסדר: חשבון GitHub וריפו חדש עם README, חיבור של Claude Code לריפו, חשבון Vercel וחיבור שלו לריפו, ובסוף כתובת חיה.\nלפני כל צעד שאל אותי מה אני רואה על המסך, כי הכפתורים משתנים.\nבסוף ודא איתי ארבעה דברים: יש ריפו עם README, הריפו מופיע ב-Claude Code, הפרויקט ב-Vercel מחובר לריפו, והכתובת החיה נפתחת.",
      text: "תיקיית הקוד: github.com/ha-shem-sheli/taba\nהאפליקציה ברשת: taba.vercel.app",
      ok: "יש לי שתי כתובות, והתיקייה מופיעה ב-Claude Code."
    },
    {
      t: "בונים את השלד", b: "b0",
      why: "הפרומפט הראשון מסביר לבינה מי אני, מה האפליקציה עושה, ואיך המסך בנוי.",
      todo: PASTE, img: 1,
      ok: "רואים כותרת ושלושה שלבים, בעברית, מימין לשמאל."
    },
    {
      t: "מעלים מסמכים ורואים את התכנית", b: "b1",
      why: "האפליקציה מקבלת את מסמכי התב\"ע, ומציגה את התכנית בתלת-ממד.",
      todo: PASTE.concat(["באפליקציה: מעלים הוראות, תשריט וטבלת זכויות, או לוחצים \"טעינת תכנית לדוגמה\"."]), img: 2,
      ok: "רואים את הקו הכחול, דרך, וחמישה מגרשים ממוספרים."
    },
    {
      t: "בוחרים מגרש", b: "b2",
      why: "מספר מגרש אחד מביא את כל זכויות הבנייה שלו, ובונה עליו בניין.",
      todo: PASTE.concat(["באפליקציה: מקלידים 633."]), img: 3,
      ok: "המצלמה נעה אל מגרש 633, ומתחת מופיעה שורת הזכויות שלו."
    },
    {
      t: "אוספים דרישות", b: "b3",
      why: "לפני שמתכננים, אוספים לרשימה אחת את דרישות העירייה ואת דרישות היזם.",
      todo: PASTE.concat(["באפליקציה: לוחצים \"חיבור\" בשלושת המקורות, ואז \"איסוף הדרישות\"."]), img: 4,
      ok: "מופיעה רשימה ממוספרת של דרישות, ולכל אחת כתוב המקור."
    },
    {
      t: "יוצרים שלוש חלופות", b: "b4",
      why: "אותן זכויות יכולות להפוך לשלוש צורות בניין שונות.",
      todo: PASTE.concat(["באפליקציה: לוחצים \"יצירת שלוש חלופות\"."]), img: 5,
      ok: "רואים שלושה בניינים זה לצד זה: רחב ונמוך, צר וגבוה, ומדורג."
    },
    {
      t: "מקבלים הכרעה", b: "b5",
      why: "האפליקציה משווה בין החלופות, ובוחרת אחת עם נימוק במספרים.",
      todo: PASTE.concat(["באפליקציה: לוחצים \"בחירת החלופה האידיאלית\"."]), img: 6,
      ok: "הבניינים נצבעים בירוק, צהוב או אדום, ונבחרת חלופה ב."
    },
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
  ];

  var S = { done: {}, vids: {}, edit: false };
  try { var x = JSON.parse(localStorage.getItem(KEY) || "{}"); for (var k in x) S[k] = x[k]; } catch (e) { /* אין שמירה */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* מצב פרטי */ }
    var m = $("ai-menu"); if (m) { try { m.status = "נשמר"; } catch (e) { /* הרכיב עוד לא נטען */ } }
  }
  var SHARED = {}, FILES = {};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function promptOf(st) { return st.b ? bp(st.b) : st.p; }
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
  function vidSrc(n) { return safeUrl((S.vids && S.vids[n]) || SHARED[n] || FILES[n]); }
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
    if (S.edit) h += '<div class="vid-edit"><label for="vid' + n + '">קישור לסרטון של שלב ' + n + '</label><div class="row"><input id="vid' + n + '" type="url" dir="ltr" placeholder="https://" value="' + esc((S.vids && S.vids[n]) || "") + '"><button class="btn small" type="button" data-vsave="' + n + '">שמירה</button></div></div>';
    return h;
  }

  /* ---------- הדף ---------- */
  function stepHtml(st, i) {
    var n = i + 1, on = !!S.done[n];
    return '<li class="shlav' + (on ? " done" : "") + '" id="shlav-' + n + '">' +
      '<div class="num">' + n + "</div><div class=\"body\">" +
      "<h2>" + esc(st.t) + "</h2><p class=\"why\">" + esc(st.why) + "</p>" +
      "<h3>מה עושים</h3><ol class=\"todo\">" + st.todo.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" +
      '<h3>הפרומפט</h3><div class="pr"><button class="btn bx" type="button" data-copy="' + i + '">העתקת הפרומפט</button>' +
      '<button class="btn link" type="button" data-show="' + i + '">הצגה</button>' +
      '<a class="open" href="' + (st.url || "https://claude.ai/code") + '" target="_blank" rel="noopener">פתיחת ' + (st.where || "Claude Code") + '</a><span class="toast"></span></div>' +
      '<pre hidden>' + esc(promptOf(st)) + "</pre>" +
      "<h3>דוגמה: כך נראית התוצאה</h3>" +
      (st.img ? '<a class="shot" href="assets/nb/out-' + st.img + '.jpg" target="_blank" rel="noopener"><img src="assets/nb/out-' + st.img + '.jpg" alt="דוגמה לתוצאה של שלב ' + n + '" loading="lazy"></a>' : '<pre class="ex">' + esc(st.text) + "</pre>") +
      '<div data-vid="' + n + '">' + vidHtml(n) + "</div>" +
      '<label class="vee"><input type="checkbox" data-done="' + n + '"' + (on ? " checked" : "") + "><span><b>סיימתי את שלב " + n + ".</b> " + esc(st.ok) + "</span></label>" +
      "</div></li>";
  }
  function render() {
    $("#steps").innerHTML = STEPS.map(stepHtml).join("");
    status();
  }
  function status() {
    var d = STEPS.filter(function (_, i) { return S.done[i + 1]; }).length, all = d === STEPS.length;
    $("#progress").textContent = d + " מתוך " + STEPS.length;
    $("#bar").style.inlineSize = Math.round(d / STEPS.length * 100) + "%";
    $("#end").classList.toggle("on", all);
    $("#endLine").textContent = all ? "סיימת. יש לך אפליקציה חיה שבוחרת חלופת בינוי." : "כשכל השלבים מסומנים, זו התוצאה שאמורה להיות לך.";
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
    else if ((a = t.getAttribute("data-vsave")) !== null) { var v = safeUrl($("#vid" + a).value); S.vids = S.vids || {}; if (v) S.vids[a] = v; else delete S.vids[a]; save(); $('[data-vid="' + a + '"]').innerHTML = vidHtml(+a); }
  });

  /* כפתור הלוגו: פעולות המערכת */
  function setMenu() {
    var m = $("ai-menu"); if (!m) return;
    try {
      m.items = [
        { label: "הוספת סרטונים", pressed: !!S.edit, onSelect: function () { S.edit = !S.edit; save(); setMenu(); render(); } },
        { label: "העתקת רשימת הסרטונים", onSelect: function () { var o = {}; STEPS.forEach(function (_, i) { var v = (S.vids && S.vids[i + 1]) || SHARED[i + 1]; if (v) o[i + 1] = v; }); copy(JSON.stringify(o, null, 1), null); m.status = "הרשימה הועתקה"; } },
        { label: "איפוס הסימונים", onSelect: function () { if (!window.confirm("למחוק את כל הסימונים במחברת?")) return; S.done = {}; save(); render(); window.scrollTo(0, 0); } }
      ];
    } catch (e) { /* הרכיב עוד לא נטען */ }
  }
  if (/[?&]edit=1/.test(location.search)) { S.edit = true; save(); }

  function loadVideos() {
    if (!window.fetch) return;
    var jobs = [fetch("assets/notebook-videos.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) {
      Object.keys(j || {}).forEach(function (k) { if (/^\d+$/.test(k) && safeUrl(j[k])) SHARED[k] = j[k]; });
    }).catch(function () { /* אין קובץ */ })];
    STEPS.forEach(function (_, i) {
      var u = "videos/shlav-" + (i + 1) + ".mp4";
      jobs.push(fetch(u, { method: "HEAD" }).then(function (r) { if (r.ok && /video|octet/.test(r.headers.get("content-type") || "")) FILES[i + 1] = u; }).catch(function () { /* אין קובץ */ }));
    });
    Promise.all(jobs).then(function () { $$("[data-vid]").forEach(function (el) { el.innerHTML = vidHtml(+el.getAttribute("data-vid")); }); });
  }

  render(); loadVideos();
  if (window.customElements && customElements.whenDefined) customElements.whenDefined("ai-menu").then(setMenu);
})();
