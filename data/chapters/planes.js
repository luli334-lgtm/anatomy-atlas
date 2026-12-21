/* Text of the page #planes. Filled into <section id="v-planes"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_planes=`
  <div class="head">
    <span class="eyebrow">יחידה 1 · פרק 3</span>
    <h2>מישורי הגוף והתנועות בכל מישור</h2>
    <p class="lede">מישור הוא "חיתוך" דמיוני דרך הגוף, כמו פרוסה. יש שלושה, וכל אחד מחלק את הגוף לשני חלקים אחרים. בחרי מישור והזיזי אותו.</p>
  </div>
  
  <div class="panel nbs">
    <h3>שלושת המישורים <span class="hint">בחרי מישור והזיזי אותו</span></h3>
    <p class="nbs-sum">שלושה חיתוכים דמיוניים, וכל אחד מחלק את הגוף לשני חלקים אחרים.</p>
    <div class="nbs-figs many"><figure class="nbs-fig nbs-real" data-src="img/intro-022-202.webp" data-cap="איור 3.1 — 3 המישורים"><img loading="lazy" src="img/intro-022-202.webp" width="500" height="435" alt="3 המישורים"><figcaption><b>איור 3.1 — 3 המישורים</b><span>מקור: מצגת "מושגי יסוד", שקופית 22</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-023-212.webp" data-cap="איור 3.2 — Transverse, Frontal, Sagittal"><img loading="lazy" src="img/intro-023-212.webp" width="700" height="578" alt="Transverse, Frontal, Sagittal"><figcaption><b>איור 3.2 — Transverse, Frontal, Sagittal</b><span>מקור: מצגת "מושגי יסוד", שקופית 23</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-024-221.webp" data-cap="איור 3.3 — המישור הסגיטלי"><img loading="lazy" src="img/intro-024-221.webp" width="820" height="820" alt="המישור הסגיטלי"><figcaption><b>איור 3.3 — המישור הסגיטלי</b><span>מקור: מצגת "מושגי יסוד", שקופית 24</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-026-240.webp" data-cap="איור 3.4 — המישור הקורונלי"><img loading="lazy" src="img/intro-026-240.webp" width="820" height="820" alt="המישור הקורונלי"><figcaption><b>איור 3.4 — המישור הקורונלי</b><span>מקור: מצגת "מושגי יסוד", שקופית 26</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-028-259.webp" data-cap="איור 3.5 — המישור ההוריזונטלי"><img loading="lazy" src="img/intro-028-259.webp" width="820" height="820" alt="המישור ההוריזונטלי"><figcaption><b>איור 3.5 — המישור ההוריזונטלי</b><span>מקור: מצגת "מושגי יסוד", שקופית 28</span></figcaption></figure></div>
    <div class="nbs-try"><span class="nbs-tl">נסי בעצמך</span><div class="btns" id="planeBtns"><button class="btn on" data-plane="sag">חיצי <span class="en">Sagittal</span></button><button class="btn" data-plane="cor">חזיתי <span class="en">Coronal</span></button><button class="btn" data-plane="tra">אופקי <span class="en">Transverse</span></button></div><div class="split">
      <div class="grid2" style="gap:10px;grid-template-columns:1.25fr 1fr">
        <div class="figbox"><svg class="fig" id="planeFront" viewBox="-10 -10 330 590" aria-label="מבט מלפנים"></svg><p class="hint" style="text-align:center">מלפנים</p></div>
        <div class="figbox"><svg class="fig" id="planeSide" viewBox="0 -10 240 590" aria-label="מבט מהצד"></svg><p class="hint" style="text-align:center">מהצד</p></div>
      </div>
      <div class="out">
        <label class="label-line" for="planePos"><span>הזיזי את המישור</span><span id="planePosLbl"></span></label>
        <input type="range" class="slider" id="planePos" min="0" max="100" value="50">
        <div id="planeInfo" class="prose"></div>
      </div>
    </div></div><dl class="nbs-pts"><div><dt>תפקיד</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>סימן מזהה</dt><dd><ul><li><b>חיצי <span class="en">Sagittal</span></b>: מחלק לימין ושמאל (<span class="en">Sagitta</span> = חץ)</li><li><b>חזיתי <span class="en">Coronal / Frontal</span></b>: מחלק לקדמי ואחורי (<span class="en">Corona</span> = כתר)</li><li><b>אופקי <span class="en">Transverse / Horizontal</span></b>: מחלק לעליון ותחתון</li></ul></dd></div><div><dt>דוגמאות</dt><dd>סימטריה אמיתית רק במישור החיצי שעובר בדיוק באמצע: <span class="en">Mid-sagittal</span> (או <span class="en"><span class="gl" data-g="median">median</span></span>)</dd></div><div><dt>בספורטתרפיה</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>סגיטלי = ימין ושמאל</b> (לא קדמי ואחורי – זה קורונלי).</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>אילו תנועות קורות בכל מישור? <span class="hint">גררי את הפס או לחצי "הפעילי"</span></h3>
    <p class="nbs-sum">כל תנועה מקבילה למישור שלה, כאילו הגפה מחליקה על משטח זכוכית.</p>
    <div class="nbs-figs many"><figure class="nbs-fig nbs-real" data-src="img/intro-025-231.webp" data-cap="איור 3.6 — תנועות במישור הסגיטלי"><img loading="lazy" src="img/intro-025-231.webp" width="820" height="653" alt="תנועות במישור הסגיטלי"><figcaption><b>איור 3.6 — תנועות במישור הסגיטלי</b><span>מקור: מצגת "מושגי יסוד", שקופית 25</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-027-250.webp" data-cap="איור 3.7 — תנועות במישור הקורונלי"><img loading="lazy" src="img/intro-027-250.webp" width="363" height="221" alt="תנועות במישור הקורונלי"><figcaption><b>איור 3.7 — תנועות במישור הקורונלי</b><span>מקור: מצגת "מושגי יסוד", שקופית 27</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-029-269.webp" data-cap="איור 3.8 — סיבוב במישור ההוריזונטלי"><img loading="lazy" src="img/intro-029-269.webp" width="500" height="500" alt="סיבוב במישור ההוריזונטלי"><figcaption><b>איור 3.8 — סיבוב במישור ההוריזונטלי</b><span>מקור: מצגת "מושגי יסוד", שקופית 29</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-029-270.webp" data-cap="איור 3.9 — סיבוב פנימי וחיצוני של הירך"><img loading="lazy" src="img/intro-029-270.webp" width="338" height="385" alt="סיבוב פנימי וחיצוני של הירך"><figcaption><b>איור 3.9 — סיבוב פנימי וחיצוני של הירך</b><span>מקור: מצגת "מושגי יסוד", שקופית 29</span></figcaption></figure></div>
    <div class="nbs-try"><span class="nbs-tl">נסי בעצמך</span><div class="grid3">
      <div class="box"><b>במישור החיצי</b><svg class="fig" id="mvSag" viewBox="0 -60 240 600"></svg><input type="range" class="slider" id="mvSagR" min="-50" max="175" value="0" aria-label="זווית הכתף"><div class="now" id="mvSagT"></div><button class="btn" id="mvSagP">הפעילי</button><span class="hint">כיפוף <span class="en">Flexion</span>: הזרוע עולה קדימה. פשיטה <span class="en">Extension</span>: חוזרת ויורדת אחורה.</span></div>
      <div class="box"><b>במישור החזיתי</b><svg class="fig" id="mvCor" viewBox="-30 -80 330 640"></svg><input type="range" class="slider" id="mvCorR" min="0" max="165" value="0" aria-label="זווית הכתף"><div class="now" id="mvCorT"></div><button class="btn" id="mvCorP">הפעילי</button><span class="hint">הרחקה <span class="en">Abduction</span>: הזרוע מתרחקת מקו האמצע. קירוב <span class="en">Adduction</span>: חוזרת אליו.</span></div>
      <div class="box"><b>במישור האופקי</b><svg class="fig" id="mvTra" viewBox="0 0 300 300"></svg><input type="range" class="slider" id="mvTraR" min="-60" max="85" value="0" aria-label="זווית סיבוב"><div class="now" id="mvTraT"></div><button class="btn" id="mvTraP">הפעילי</button><span class="hint">מבט מלמעלה על הראש והכתפיים. <span class="gl" data-g="forearm">האמה</span> מסתובבת החוצה <span class="en">Lateral rotation</span> או פנימה <span class="en">Medial rotation</span>.</span></div>
    </div></div><dl class="nbs-pts"><div><dt>תפקיד</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>סימן מזהה</dt><dd><ul><li>חיצי: כיפוף ופשיטה <span class="en">Flexion / Extension</span></li><li>חזיתי: הרחקה וקירוב <span class="en">Abduction / Adduction</span></li><li>אופקי: סיבוב פנימה והחוצה <span class="en">Medial / Lateral rotation</span></li></ul></dd></div><div><dt>דוגמאות</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>בספורטתרפיה</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div></dl><div class="tablewrap"><table>
      <tr><th>מישור</th><th>מחלק את הגוף ל…</th><th>תנועות במישור</th><th>טריק</th></tr>
      <tr><td>חיצי <span class="en">Sagittal</span></td><td>ימין ושמאל</td><td>כיפוף ופשיטה <span class="en">Flexion / Extension</span></td><td><span class="en">Sagitta</span> = חץ בלטינית. חץ שנורה מלפנים ישר לאמצע</td></tr>
      <tr><td>חזיתי <span class="en">Coronal / Frontal</span></td><td>קדמי ואחורי</td><td>הרחקה וקירוב <span class="en">Abduction / Adduction</span></td><td><span class="en">Corona</span> = כתר. קשת של כתר עוברת מאוזן לאוזן</td></tr>
      <tr><td>אופקי <span class="en">Transverse / Horizontal</span></td><td>עליון ותחתון</td><td>סיבוב פנימה והחוצה <span class="en">Medial / Lateral rotation</span></td><td>אופק = קו ישר לרוחב</td></tr>
    </table></div><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>כפיפה ויישור = סגיטלי · הרחקה וקירוב = קורונלי · סיבובים = אופקי.</b> כפיפה צידית של הגו = קורונלי.</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>עוד זוגות תנועה <span class="new">חדש</span></h3>
    <p class="nbs-sum">תנועות באות בזוגות הפוכים, ושני בני הזוג תמיד באותו מישור.</p>
    
    <aside class="nbs-hand"><span>כלל עזר</span>כשלא בטוחים – לקום ולעשות את התנועה!</aside><dl class="nbs-pts"><div><dt>תפקיד</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>סימן מזהה</dt><dd>קדימה–אחורה = <b>חיצי</b> · לצדדים = <b>חזיתי</b> · סיבוב = <b>אופקי</b></dd></div><div><dt>דוגמאות</dt><dd><div class="tablewrap"><table>
      <tr><th>תנועה</th><th>התנועה ההפוכה</th><th>מישור</th></tr>
      <tr><td>כפיפה <span class="en">Flexion</span> – הזווית <span class="gl" data-g="joint">במפרק</span> קטנה</td><td>יישור <span class="en">Extension</span> – הזווית גדלה</td><td>חיצי</td></tr>
      <tr><td>כפיפה גבית <span class="en">Dorsiflexion</span></td><td>כפיפה כפית <span class="en">Plantarflexion</span> – עלייה על קצות האצבעות</td><td>חיצי</td></tr>
      <tr><td>הרחקה <span class="en">Abduction</span></td><td>קירוב <span class="en">Adduction</span></td><td>חזיתי</td></tr>
      <tr><td><span class="gl" data-g="latflex">כפיפה צידית</span> של הגו לימין</td><td>כפיפה צידית לשמאל</td><td>חזיתי</td></tr>
      <tr><td>סיבוב פנימי <span class="en">Medial rotation</span></td><td>סיבוב חיצוני <span class="en">Lateral rotation</span></td><td>אופקי</td></tr>
      <tr><td>פרונציה <span class="en">Pronation</span> – כף היד פונה מטה</td><td>סופינציה <span class="en">Supination</span></td><td>אופקי</td></tr>
    </table></div></dd></div><div><dt>בספורטתרפיה</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div></dl><p class="hint">הזוגות האלה הופיעו במצגת שאלות התרגול.</p><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></aside>
  </div>
  <div class="panel">
    <h3>משחק: באיזה מישור? <span class="new">חדש</span> <span class="hint">תנועות מהספורט</span></h3>
    <div class="out" id="planeGame"></div>
  </div>
  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="planes"></div></div>
  <div class="nextprev" data-np="planes"></div>
`;
