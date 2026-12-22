/* Text of the page #tissues. Filled into <section id="v-tissues"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or the dollar-brace sequence in the text.
   Notebook section structure (design v6, 21.12.2026): summary sentence, real slide image + illustration,
   points with fixed labels (תפקיד / סימן מזהה / דוגמאות / בספורטתרפיה), exam traps. Same content as before, rearranged. */
ATLAS.d.HTML_tissues=`
  <div class="head">
    <span class="eyebrow">יחידה 2 · פרק 6</span>
    <h2>ארבע הרקמות מתחת למיקרוסקופ</h2>
    <p class="lede">יש בגוף רק ארבעה סוגי רקמות. מה שהכי עוזר להבדיל ביניהן: כמה <b>חומר בין-תאי</b> יש בין התאים.</p>
  </div>
  <div class="panel nbs">
    <h3>איך מזהים רקמה</h3>
    <p class="nbs-sum">לכל רקמה שואלים ארבע שאלות: אילו תאים, כמה חומר בין-תאי, מה התפקיד, ומה מיוחד בה.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/tissue-007-064.webp" data-cap="איור 6.1 — ארבעת סוגי הרקמות"><img loading="lazy" src="img/tissue-007-064.webp" width="750" height="263" alt="ארבעת סוגי הרקמות"><figcaption><b>איור 6.1 — ארבעת סוגי הרקמות</b><span>מקור: מצגת "רקמות הגוף", שקופית 7</span></figcaption></figure><figure class="nbs-fig nbs-ill"><div class="nbs-art"><div class="flw"><div class="flw-r flw-step"><span class="flw-lab">4 שאלות לכל רקמה</span><span class="flw-s">1. אילו תאים?</span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s">2. כמה חומר בין-תאי?</span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s">3. מה התפקיד?</span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s">4. מה מיוחד בה?</span></div></div></div><figcaption><b>איור 6.2 — 4 שאלות לכל רקמה</b><span>ציור להמחשה</span></figcaption></figure></div>
    <dl class="nbs-pts"><div><dt>מושג מפתח</dt><dd><b>חומר בין-תאי / חוץ-תאי</b> (<span class="en">Extracellular matrix, ECM</span>) = כל מה שנמצא <b>בין</b> התאים. הכמות וההרכב שלו משתנים מרקמה לרקמה, וזה מה שהכי עוזר להבדיל ביניהן.</dd></div><div><dt>נסה</dt><dd><button class="btn" id="ecmBtn">הדגש בצהוב את החומר הבין-תאי</button> <span class="hint">בכל ארבעת הציורים בפרק. הציורים סכמטיים, בצבעים של צביעת <span class="gl" data-g="he">H&amp;E</span>: גרעינים סגולים, <span class="gl" data-g="cyto">ציטופלסמה</span> וסיבים ורודים.</span></dd></div></dl>
  </div>
  <div class="panel nbs">
    <h3>אפיתל <span class="en">Epithelial</span></h3>
    <p class="nbs-sum">רקמה שמצפה ומגינה: תאים צפופים מאוד, כמעט בלי חומר בין-תאי.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/tissue-014-118.webp" data-cap="איור 6.3 — אפיתל במיקרוסקופ אור: כמעט אין חומר בין-תאי"><img loading="lazy" src="img/tissue-014-118.webp" width="430" height="301" alt="אפיתל במיקרוסקופ אור: כמעט אין חומר בין-תאי"><figcaption><b>איור 6.3 — אפיתל במיקרוסקופ אור: כמעט אין חומר בין-תאי</b><span>מקור: מצגת "רקמות הגוף", שקופית 14</span></figcaption></figure><figure class="nbs-fig nbs-ill"><div class="nbs-art"><div class="scope"><svg id="scEpi" viewBox="0 0 200 200"></svg></div></div><figcaption><b>איור 6.4 — אפיתל, ציור להמחשה</b><span>ציור להמחשה (סכמטי, בצבעי צביעת H&amp;E)</span></figcaption></figure></div>
    <dl class="nbs-pts"><div><dt>תפקיד</dt><dd>ציפוי והגנה · ספיגה · הפרשה · חישה</dd></div><div><dt>סימן מזהה</dt><dd><ul><li>תאי אפיתל צפופים מאוד, בשכבה אחת או יותר</li><li>חומר בין-תאי מועט ביותר</li><li>אין בה כלי דם: ניזונה ב<span class="gl" data-g="diff">דיפוזיה</span> מרקמת החיבור שמתחת ל<span class="gl" data-g="bm">קרום הבסיס</span></li></ul></dd></div><div><dt>דוגמאות</dt><dd>העור · דופן המעי</dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>חד-שכבתי = מעבר חומרים, רב-שכבתי = הגנה.</b> פה ופי הטבעת מצופים כמו העור (קשקשי רב-שכבתי).</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>רקמת חיבור <span class="en">Connective</span></h3>
    <p class="nbs-sum">רקמה שמחברת ותומכת: מעט תאים, והרבה חומר בין-תאי וסיבים.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/tissue-029-226.webp" data-cap="איור 6.5 — רקמת חיבור במיקרוסקופ: הרבה חומר בין-תאי"><img loading="lazy" src="img/tissue-029-226.webp" width="481" height="358" alt="רקמת חיבור במיקרוסקופ: הרבה חומר בין-תאי"><figcaption><b>איור 6.5 — רקמת חיבור במיקרוסקופ: הרבה חומר בין-תאי</b><span>מקור: מצגת "רקמות הגוף", שקופית 29</span></figcaption></figure><figure class="nbs-fig nbs-ill"><div class="nbs-art"><div class="scope"><svg id="scCt" viewBox="0 0 200 200"></svg></div></div><figcaption><b>איור 6.6 — רקמת חיבור, ציור להמחשה</b><span>ציור להמחשה (סכמטי, בצבעי צביעת H&amp;E)</span></figcaption></figure></div>
    <dl class="nbs-pts"><div><dt>תפקיד</dt><dd>מחברת · תומכת · מעבירה · מגינה</dd></div><div><dt>סימן מזהה</dt><dd><ul><li>כמה סוגי תאים, מעטים ורחוקים זה מזה</li><li>הרבה חומר בין-תאי: מוצק, נוזלי או צמיגי, והתאים עצמם הפרישו אותו</li><li>כלי דם עוברים בה (בעיקר ברקמה הרפה)</li></ul></dd></div><div><dt>דוגמאות</dt><dd>גיד · עצם · דם</dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>דרמיס, דם, סחוס, ליגמנטים – כולם רקמות חיבור!</b> במבחן 2017 שאלו "איזו רקמה אינה רקמת חיבור" עם האפשרויות האלה, והתשובה הנכונה הייתה "אף תשובה לא נכונה".</li><li><b>דם</b> הוא רקמת חיבור <b>נוזלית</b> – לא "תומכת" ולא רקמה נפרדת.</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>שריר <span class="en">Muscle</span></h3>
    <p class="nbs-sum">רקמה שמתכווצת ומזיזה: תאים ארוכים, סיבי שריר.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/tissue-026-200.webp" data-cap="איור 6.7 — שלושת סוגי השריר"><img loading="lazy" src="img/tissue-026-200.webp" width="820" height="547" alt="שלושת סוגי השריר"><figcaption><b>איור 6.7 — שלושת סוגי השריר</b><span>מקור: מצגת "רקמות הגוף", שקופית 26</span></figcaption></figure><figure class="nbs-fig nbs-ill"><div class="nbs-art"><div class="scope"><svg id="scMu" viewBox="0 0 200 200"></svg></div></div><figcaption><b>איור 6.8 — שריר, ציור להמחשה</b><span>ציור להמחשה (סכמטי, בצבעי צביעת H&amp;E)</span></figcaption></figure></div>
    <dl class="nbs-pts"><div><dt>תפקיד</dt><dd>כיווץ ותנועה</dd></div><div><dt>סימן מזהה</dt><dd><ul><li>תאי שריר ארוכים (סיבי שריר)</li><li>מעט חומר בין-תאי</li></ul></dd></div><div><dt>דוגמאות</dt><dd>שריר הזרוע · הלב · הקיבה</dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>שריר הלב משורטט, אבל לא רצוני.</b> אל תתבלבל בין "פסים" ל"רצוני".</li><li><b>גרעינים:</b> שלד = הרבה, בהיקף. לב וחלק = אחד, במרכז.</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>עצב <span class="en">Nervous</span></h3>
    <p class="nbs-sum">רקמה שמעבירה מידע באותות חשמליים.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/tissue-027-207.webp" data-cap="איור 6.9 — נוירון (Neuron)"><img loading="lazy" src="img/tissue-027-207.webp" width="820" height="461" alt="נוירון (Neuron)"><figcaption><b>איור 6.9 — נוירון (Neuron)</b><span>מקור: מצגת "רקמות הגוף", שקופית 27</span></figcaption></figure><figure class="nbs-fig nbs-ill"><div class="nbs-art"><div class="scope"><svg id="scNe" viewBox="0 0 200 200"></svg></div></div><figcaption><b>איור 6.10 — עצב, ציור להמחשה</b><span>ציור להמחשה (סכמטי, בצבעי צביעת H&amp;E)</span></figcaption></figure></div>
    <dl class="nbs-pts"><div><dt>תפקיד</dt><dd>העברת מידע באותות חשמליים</dd></div><div><dt>סימן מזהה</dt><dd><ul><li>נוירונים עם שלוחות ארוכות (ותאי תמך)</li><li>מעט חומר בין-תאי</li></ul></dd></div><div><dt>דוגמאות</dt><dd>מוח · חוט שדרה · עצבים</dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>רקמת עצב כוללת גם את העצבים</b> – לא רק מוח וחוט שדרה.</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>אפיתל מול רקמת חיבור: מה החומר הבין-תאי משנה</h3>
    <p class="nbs-sum">ההבדל הגדול בין השתיים הוא כמות החומר הבין-תאי, וממנו נגזר גם איך הן ניזונות.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/tissue-009-080.webp" data-cap="איור 6.11 — חומר חוץ-תאי: מעט"><img loading="lazy" src="img/tissue-009-080.webp" width="335" height="251" alt="חומר חוץ-תאי: מעט"><figcaption><b>איור 6.11 — חומר חוץ-תאי: מעט</b><span>מקור: מצגת "רקמות הגוף", שקופית 9</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/tissue-009-081.webp" data-cap="איור 6.12 — חומר חוץ-תאי: הרבה"><img loading="lazy" src="img/tissue-009-081.webp" width="427" height="311" alt="חומר חוץ-תאי: הרבה"><figcaption><b>איור 6.12 — חומר חוץ-תאי: הרבה</b><span>מקור: מצגת "רקמות הגוף", שקופית 9</span></figcaption></figure></div>
    <aside class="nbs-hand"><span>שאלת חשיבה</span>פצע שטחי שלא מדמם נשאר באפיתל. פצע שמדמם כבר הגיע לרקמת החיבור, כי באפיתל עצמו אין כלי דם.</aside><dl class="nbs-pts"><div><dt>סימן מזהה</dt><dd><div class="tablewrap"><table class="nbs-cmp"><tr><th></th><th>אפיתל</th><th>רקמת חיבור</th></tr><tr><td>צפיפות התאים</td><td>צפופים מאוד</td><td>מעט תאים, מפוזרים</td></tr><tr><td>חומר בין-תאי</td><td>מועט ביותר, כמעט אין</td><td>רב: מוצק, נוזלי או נוזלי למחצה, שהתאים עצמם הפרישו</td></tr><tr><td>מקור ההזנה</td><td><span class="gl" data-g="diff">דיפוזיה</span> מרקמת החיבור שמתחת ל<span class="gl" data-g="bm">קרום הבסיס</span></td><td>כלי דם עוברים בה (בעיקר ברקמה הרפה)</td></tr></table></div></dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>באפיתל אין כלי דם</b> – הוא ניזון בדיפוזיה מרקמת החיבור. פצע שמדמם הגיע לרקמת החיבור.</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>ממה בנוי החומר החוץ-תאי?</h3>
    <p class="nbs-sum">החומר החוץ-תאי בנוי משני סוגים של חלבון + סוכר, ועוד חומצה היאלורונית.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/tissue-010-088.webp" data-cap="איור 6.13 — ה-ECM בארבעת סוגי הרקמות"><img loading="lazy" src="img/tissue-010-088.webp" width="820" height="547" alt="ה-ECM בארבעת סוגי הרקמות"><figcaption><b>איור 6.13 — ה-ECM בארבעת סוגי הרקמות</b><span>מקור: מצגת "רקמות הגוף", שקופית 10</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/tissue-011-095.webp" data-cap="איור 6.14 — פרוטאוגליקנים וגליקופרוטאינים"><img loading="lazy" src="img/tissue-011-095.webp" width="820" height="547" alt="פרוטאוגליקנים וגליקופרוטאינים"><figcaption><b>איור 6.14 — פרוטאוגליקנים וגליקופרוטאינים</b><span>מקור: מצגת "רקמות הגוף", שקופית 11</span></figcaption></figure></div>
    <dl class="nbs-pts"><div><dt>תפקיד</dt><dd>היצמדות תאים · שמירה על לחות הרקמה · עמידות בפני לחץ · ארגון מבנה המטריצה · העברת אותות</dd></div><div><dt>סימן מזהה</dt><dd><ul><li><b><span class="gl" data-g="glyco">גליקופרוטאינים</span> <span class="en">Glycoproteins</span></b>: חלבון + שרשראות סוכר <b>קצרות ומסועפות</b>. רוב המסה – חלבון. עוזרים לתאים להיצמד, מארגנים את המטריצה ו<span class="gl" data-g="signal">מעבירים אותות</span>.</li><li><b><span class="gl" data-g="proteo">פרוטאוגליקנים</span> <span class="en">Proteoglycans</span></b>: חלבון ליבה + שרשראות סוכר <b>ארוכות ולא מסועפות</b> (<span class="en"><span class="gl" data-g="gags">GAGs</span></span>). <span class="gl" data-g="charge">מטען שלילי</span> חזק, ולכן <b>סופגים מים</b>: לחות ועמידות בלחץ.</li><li><b>חומצה היאלורונית <span class="en">Hyaluronan</span></b>: היא <span class="en">GAG</span>, אבל לא מחוברת לחלבון ליבה – ולכן <b>אינה</b> פרוטאוגליקן.</li></ul></dd></div><div><dt>דוגמאות</dt><dd><ul><li>גליקופרוטאינים: <span class="en">fibronectin, laminin</span></li><li>פרוטאוגליקנים: <span class="en">aggrecan, decorin, perlecan</span></li></ul></dd></div></dl>
  </div>
  <div class="panel nbs nbs-sum-t">
    <h3>הכול בטבלה אחת</h3>
    <div class="tablewrap"><table>
      <tr><th>רקמה</th><th>תאים</th><th>חומר בין-תאי</th><th>תפקיד עיקרי</th><th>דוגמה</th></tr>
      <tr><td>אפיתל</td><td>תאי אפיתל צפופים מאוד, בשכבה אחת או יותר</td><td>מועט ביותר</td><td>ציפוי והגנה, ספיגה, הפרשה, חישה</td><td>העור, דופן המעי</td></tr>
      <tr><td>חיבור</td><td>כמה סוגי תאים, מעטים ורחוקים זה מזה</td><td>הרבה. מוצק, נוזלי או צמיגי, והתאים עצמם הפרישו אותו</td><td>מחבר, תומך, מעביר, מגן</td><td>גיד, עצם, דם</td></tr>
      <tr><td>שריר</td><td>תאי שריר ארוכים (סיבי שריר)</td><td>מעט</td><td>כיווץ ותנועה</td><td>שריר הזרוע, הלב, הקיבה</td></tr>
      <tr><td>עצב</td><td>נוירונים (ותאי תמך)</td><td>מעט</td><td>העברת מידע באותות חשמליים</td><td>מוח, חוט שדרה, עצבים</td></tr>
    </table></div>
  </div>
  <div class="panel"><h3>בדוק את עצמך</h3><div class="mini" data-mini="tissues"></div></div>
  <div class="nextprev" data-np="tissues"></div>
`;
