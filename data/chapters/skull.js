/* Text of the page #skull. Filled into <section id="v-skull"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_skull=`
  <div class="head">
    <span class="eyebrow">יחידה 4 · פרק 16</span>
    <h2>הגולגולת <span class="en">Skull</span></h2>
    <p class="lede">הגולגולת היא אוסף של עצמות. למבחן צריך להכיר אותה כשלמה: לזהות כל עצם ואת המבנים החשובים בה, ולא את שמות כל העצמות הקטנות.</p><p class="hgnote">מילה עם <span class="gl gx">קו מנוקד</span> מתחתיה: לחצי עליה כדי לראות מה זה ואיפה זה נמצא.</p>
  </div>

  <div class="panel">
    <h3>שני חלקי הגולגולת</h3>
    <div class="grid2">
      <div class="box"><b>Neurocranium <span class="en">גולגולת המוח</span></b><span class="hint">עצמות הכיפה ועצמות נוספות. <b>עצמות שטוחות</b> ועצמות <b>Irregular</b>.<br><span class="pill">מהסיכום של גל</span> תפקידן: הגנה על המוח.</span></div>
      <div class="box"><b>Viscerocranium <span class="en">גולגולת הפנים · Facial skeleton</span></b><span class="hint">עצמות <b>Irregular</b>.<br><span class="pill">מהסיכום של גל</span> נותנות לפנים את צורתן: לתקשורת, להבעות פנים ולזיהוי, מקום לאיברי החישה (עיניים, אף, פה, אוזניים) ולכניסת אוויר ומזון לגוף.</span></div>
    </div>
    <div class="tip"><span class="k">המפרקים</span><p>המפרקים בין עצמות הכיפה הם מסוג <b>sutures</b> (מפרק פיברוטי, ראו פרק 14). המפרקים האלה <b>נעלמים עם הגיל</b>: הרקמה הפיברוטית בין העצמות עוברת <b>התגרמות</b>.</p></div>
    <p class="hint"><span class="pill">מהסיכום של גל</span> בילדות התפר הסיבי עוד לא סגור, ולכן עצמות הגולגולת יכולות להמשיך לגדול ולהשתנות עד הבגרות: המקום שבו העצמות מתחברות הוא גם המקום שבו הן גדלות. 12 עצמות זוגיות (ימין ושמאל) ו-6 עצמות יחידות, שיושבות בדרך כלל על קו האמצע. <span class="pill">מסיכום אנטומיה ב</span> כלומר 18 עצמות, והגולגולת גדלה ומשנה את צורתה מהלידה עד גיל 20 בערך.</p>
  </div>

  <div class="panel" id="skull3d">
    <h3>גולגולת תלת-ממד: לחצי על כל עצם</h3>
    <p>כמו הגולגולת מהשיעור: אפשר לסובב, להרים את הכיפה ולהסתכל על קרקעית הגולגולת מבפנים, להסתיר את הלסת התחתונה ולתרגל בחידון. הגולגולת בשחור-לבן, ולחיצה על עצם צובעת אותה בצבע שלה מהמצגת.</p>
<div class="s3" id="s3root">
 <div class="s3-stage"><div class="s3-badge"><span></span></div><div class="s3-load">בונה את הגולגולת…</div><canvas></canvas><div class="s3-tip" hidden></div>
  <div class="s3-views"><button data-view="front">מלפנים</button><button data-view="side">מהצד</button><button data-view="back">מאחור</button><button data-view="top">מלמעלה</button><button data-view="bottom">מלמטה</button></div>
 </div>
 <div class="s3-side">
  <div class="s3-info"><div class="s3-name"><b>גולגולת תלת-ממד</b></div><p>גוררים כדי לסובב, ומגלגלים או צובטים כדי להגדיל. הגולגולת בשחור-לבן, ולחיצה על חלק צובעת אותו בצבע שלו מהמצגת ומציגה מה הוא ומה צריך לדעת עליו. הכפתור "בודד" מציג רק אותו, כדי להתמקד בו. אפשר ללחוץ גם על התפרים, על החורים ועל הזיזים, ולהרים את הכיפה כדי לראות את ה-Sella turcica, ה-Crista galli וה-Cribriform plate מבפנים.</p></div>
  <div class="s3-acts"><button class="s3b" data-act="quiz">חידון: מצאי את העצם</button><button class="s3b" data-act="cap">הסר את כיפת הגולגולת</button><button class="s3b s3iso" data-act="iso" disabled>בודד את החלק (Isolate)</button><button class="s3b" data-act="all">צבע את כל העצמות</button><button class="s3b" data-act="mand">הסתר לסת תחתונה</button></div>
  <div class="s3-legend"></div>
  <p class="s3-note">בנוי כמו הגולגולת מהשיעור: כיפה שאפשר להרים כדי לראות את קרקעית הגולגולת מבפנים, ולסת תחתונה נפרדת. הצבעים של העצמות כמו בתמונות התלת-ממד במצגת. זה מודל ממוחשב שבניתי, לא סריקה, ולכן הצורות קצת מפושטות.</p>
 </div>
</div>

  </div>

  <div class="panel">
    <h3>6 עצמות הכיפה והבסיס</h3>
    <div class="tablewrap"><table>
      <thead><tr><th>עצם</th><th>סוג</th><th>איפה</th><th>מה חשוב לזכור</th></tr></thead>
      <tbody>
        <tr><td><b>Frontal</b><br><span class="hint">עצם המצח</span></td><td>שטוחה</td><td>המצח</td><td>יוצרת את <b>החלק העליון של ארובות העיניים</b> (<span class="en">roof of orbits</span>). בלידה יש <b>2</b> עצמות פרונטליות, והן מתאחות עד <b>גיל 8</b>.</td></tr>
        <tr><td><b>Parietal</b> ×2<br><span class="hint">עצמות הקודקוד</span></td><td>שטוחות</td><td>החלק העליון של הגולגולת</td><td>התפר בין Frontal ל-Parietal: <b>Coronal suture</b>. התפר בין שתי ה-Parietal: <b>Sagittal suture</b>. נקודת המפגש ביניהם: <b>Bregma</b>.<br><span class="pill">מהסיכום של גל</span> כל תפר נקרא על שם המישור שלו: הקורונלי עובר במישור הקורונלי, והסגיטלי במישור הסגיטלי.</td></tr>
        <tr><td><b>Occipital</b><br><span class="hint">עצם העורף</span></td><td>שטוחה</td><td>החלק האחורי של הגולגולת</td><td>מכילה את ה-<b>Foramen magnum</b> (החור הגדול). חוט השדרה, שמתחיל במוח, עובר דרכו ונכנס לעמוד השדרה.</td></tr>
        <tr><td><b>Temporal</b> ×2<br><span class="hint">עצם הרקה</span></td><td>Irregular</td><td>בצד ובבסיס הגולגולת</td><td>מכילה את <b>כל חלקי האוזן</b>. מבחוץ: <b>External auditory meatus</b> (פתח תעלת האוזן), <b>Mastoid process</b> ו-<b>Styloid process</b>. מבפנים: <b>Petrous temporal bone</b>, שמכילה את האוזן התיכונה והפנימית, ו-<b>Internal auditory meatus</b>, שדרכו עצב השמיעה נכנס בדרכו אל המוח.</td></tr>
        <tr><td><b>Sphenoid</b></td><td>Irregular</td><td>בבסיס הגולגולת. חלק קטן נראה מבחוץ, באזור הרקות</td><td>במרכז העצם שקע בשם <b>Sella turcica</b>, שמכיל את <b>בלוטת יותרת המוח</b> (<span class="en">hypophysis</span>).</td></tr>
        <tr><td><b>Ethmoid</b></td><td>Irregular</td><td>בין ה-Frontal ל-Sphenoid, על קו האמצע</td><td>מבנה מורכב עם הרבה חורים קטנים (<span class="en">foramina</span>) לסעיפי <b>עצב הריח</b> בדרך מהאף אל המוח. חלק מקרקעית הגולגולת וחלק משלד האף: "מערות" האף נמצאות בתוכה. הכרבולת: <b>Crista galli</b>. משני צדדיה החלק המחורר: <b>Cribriform plate</b>.</td></tr>
      </tbody></table></div>
    <p class="hint"><span class="pill">מהסיכום של גל</span> <b>Mastoid process</b> הוא זיז גדול מאחורי פתח השמע החיצוני, בצורת פטמה. מתחבר אליו שריר גדול שאחראי על תנועת הצוואר. <b>Styloid process</b> הוא זיז קטן וחד. ה-Temporal יוצרת תפרים עם ה-Occipital ועם ה-Parietal.</p>
    <p class="hint"><span class="pill">מתמונה במצגת</span> <b>חלקי ה-Temporal</b>: <b>Squamous</b> (החלק השטוח למעלה), <b>Tympanic</b> (סביב פתח האוזן) ו-<b>Petromastoid</b> (Petrous + Mastoid, מאחור ובפנים), ושני זיזים: <b>Zygomatic process</b> (קדימה, מתחבר לעצם הלחי) ו-<b>Styloid process</b> (למטה). ראו את התמונה המסומנת למטה.</p>
    <p class="hint"><span class="pill">מהסיכום של גל</span> ה-Sphenoid בצורת עטלף.</p>
    <div class="tip warn"><span class="k">מה קורה בשבר</span><p><span class="pill">מהסיכום של גל</span> שבר ב-<b>Sella turcica</b> עלול לפגוע בבלוטת יותרת המוח. שבר ב-<b>Cribriform plate</b> עלול לקרוע את סיבי עצב הריח ולפגוע בחוש הריח. זה חשש ידוע אצל מתאגרפים.</p></div>
  </div>

  <div class="panel">
    <h3>עצמות הפנים</h3>
    <div class="tablewrap"><table>
      <thead><tr><th>עצם</th><th>מה חשוב לזכור</th></tr></thead>
      <tbody>
        <tr><td><b>Maxilla</b><br><span class="hint">הלסת העליונה</span></td><td>עצם Irregular. בה ה-<b>Infraorbital foramen</b>, שדרכו עובר עצב ה-<b>trigeminal</b>. העצב מעביר תחושות מגע וכאב מאזור הפנים (כולל העיניים והשיניים) אל המוח.<br><span class="pill">מהסיכום של גל</span> כל השיניים העליונות יושבות בה, והיא יוצרת חלק מהחלק העליון של הפה.</td></tr>
        <tr><td><b>Zygomatic</b><br><span class="hint">עצם הלחי</span></td><td><span class="pill">מהסיכום של גל</span> במבט מלפנים מתחברת ל-Maxilla ול-Frontal. במבט מהצד מתחברת ל-Temporal ויוצרת קשת. יוצרת את החלק הלטרלי של ארובת העין ואת מבנה הלחיים.</td></tr>
        <tr><td><b>Nasal</b> ×2</td><td><span class="pill">מהסיכום של גל</span> שתי עצמות קטנות ושטוחות שיוצרות את החלק החיצוני של האף (גשר האף).</td></tr>
        <tr><td><b>Lacrimal</b><br><span class="hint">עצם הדמעות</span></td><td><span class="pill">מהסיכום של גל</span> בצד המדיאלי של ארובת העין, והצד הלטרלי של האף.</td></tr>
        <tr><td><b>Hard palate</b><br><span class="hint">החיך הקשה</span></td><td>החיך הקשה הוא עצם (החיך הרך: שרירים ורקמת חיבור). מקדימה <b>Maxilla</b>, מאחור <b>Palatine bone</b>. בשלב העוברי יש 2 עצמות maxilla ו-2 palatine. אם הן לא מתחברות, התוצאה היא <b>חיך שסוע</b>.</td></tr>
        <tr><td><b>Mandible</b><br><span class="hint">הלסת התחתונה</span></td><td>מחוברת לגולגולת במפרק ה-<b>temporo-mandibular</b> (מפרק הלסת, פרק 14 ופרק 17).</td></tr>
      </tbody></table></div>
    <div class="tip"><span class="k">הדמעות</span><p><span class="pill">הערת המרצה</span> הדמעות מופרשות מבלוטת הדמעות, בחלק העליון-לטרלי של ארובת העין, ומתפזרות עם המצמוץ על פני העין לכיוון מדיאלי. משם הן מתנקזות דרך שני פתחים קטנים בשולי העפעפיים (<span class="en">puncta</span>) לשק הדמעות, ומשם דרך ה-<span class="en">nasolacrimal duct</span> לאף. לכן כשבוכים הרבה, האף מתחיל לנזול.</p></div>
    <p class="hint"><span class="pill">מהסיכום של גל</span> חיך שסוע מלווה בדרך כלל בשפה שסועה. זה עלול לגרום לבעיות בדיבור ובאכילה, וחלק מהאוכל עלול להיכנס לרווח בין העצמות ולגרום לזיהום.</p>
  </div>

  <div class="panel">
    <h3>הסינוסים <span class="en">The sinuses</span></h3>
    <ul class="prose" style="margin:0;padding-inline-start:20px">
      <li>חללים בגולגולת, <b>מחוברים לאף</b>.</li>
      <li>נמצאים ב-4 עצמות: <b>Frontal, Maxillary, Sphenoid, Ethmoid</b>.</li>
      <li>מרופדים מבפנים ברקמה רירית (<span class="en">mucus membrane</span>). טיפות הריר מטפטפות לתוך האף ומרטיבות את האוויר שנושמים.</li>
    </ul>
    <p class="hint"><span class="pill">מהסיכום של גל</span> עוד 2 תפקידים: עוזרים להדהוד הקול, ומפחיתים את משקל הגולגולת, כך שקל יותר לשאת אותה.</p>
  </div>

  <div class="panel">
    <h3>של מי הגולגולת? גולגולת של תינוק</h3>
    <p class="prose">אצל תינוק העצמות עוד לא מאוחות. במקום שבו כמה תפרים נפגשים יש אזור רך: <b>Anterior fontanelle</b> (מלפנים) ו-<b>Posterior fontanelle</b> (מאחור).</p>
    <p class="hint"><span class="pill">מהסיכום של גל</span> השם פונטנלה בא מ"מזרקה": המוח מוגן בכמה שכבות, ואחת מהן היא נוזל ה-CSF. כשה-Bregma של תינוק עוד לא מאוחה, פגיעה בחפץ חד הייתה גורמת לנוזל לצאת החוצה כמו מזרקה.</p>
  </div>

  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="skull"></div></div>
  <div class="nextprev" data-np="skull"></div>
`;
