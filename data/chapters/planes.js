/* Text of the page #planes. Filled into <section id="v-planes"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_planes=`
  <div class="head">
    <span class="eyebrow">יחידה 1 · פרק 3</span>
    <h2>מישורי הגוף והתנועות בכל מישור</h2>
    <p class="lede">מישור הוא "חיתוך" דמיוני דרך הגוף, כמו פרוסה. יש שלושה, וכל אחד מחלק את הגוף לשני חלקים אחרים. בחרי מישור והזיזי אותו.</p>
  </div>
  <div class="panel">
    <div class="btns" id="planeBtns"><button class="btn on" data-plane="sag">חיצי <span class="en">Sagittal</span></button><button class="btn" data-plane="cor">חזיתי <span class="en">Coronal</span></button><button class="btn" data-plane="tra">אופקי <span class="en">Transverse</span></button></div>
    <div class="split">
      <div class="grid2" style="gap:10px;grid-template-columns:1.25fr 1fr">
        <div class="figbox"><svg class="fig" id="planeFront" viewBox="-10 -10 330 590" aria-label="מבט מלפנים"></svg><p class="hint" style="text-align:center">מלפנים</p></div>
        <div class="figbox"><svg class="fig" id="planeSide" viewBox="0 -10 240 590" aria-label="מבט מהצד"></svg><p class="hint" style="text-align:center">מהצד</p></div>
      </div>
      <div class="out">
        <label class="label-line" for="planePos"><span>הזיזי את המישור</span><span id="planePosLbl"></span></label>
        <input type="range" class="slider" id="planePos" min="0" max="100" value="50">
        <div id="planeInfo" class="prose"></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <h3>אילו תנועות קורות בכל מישור? <span class="hint">גררי את הפס או לחצי "הפעילי"</span></h3>
    <p class="hint">הכלל: התנועה <b>מקבילה</b> למישור. דמייני שהגפה מחליקה על משטח זכוכית שהוא המישור.</p>
    <div class="grid3">
      <div class="box"><b>במישור החיצי</b><svg class="fig" id="mvSag" viewBox="0 -60 240 600"></svg><input type="range" class="slider" id="mvSagR" min="-50" max="175" value="0" aria-label="זווית הכתף"><div class="now" id="mvSagT"></div><button class="btn" id="mvSagP">הפעילי</button><span class="hint">כיפוף <span class="en">Flexion</span>: הזרוע עולה קדימה. פשיטה <span class="en">Extension</span>: חוזרת ויורדת אחורה.</span></div>
      <div class="box"><b>במישור החזיתי</b><svg class="fig" id="mvCor" viewBox="-30 -80 330 640"></svg><input type="range" class="slider" id="mvCorR" min="0" max="165" value="0" aria-label="זווית הכתף"><div class="now" id="mvCorT"></div><button class="btn" id="mvCorP">הפעילי</button><span class="hint">הרחקה <span class="en">Abduction</span>: הזרוע מתרחקת מקו האמצע. קירוב <span class="en">Adduction</span>: חוזרת אליו.</span></div>
      <div class="box"><b>במישור האופקי</b><svg class="fig" id="mvTra" viewBox="0 0 300 300"></svg><input type="range" class="slider" id="mvTraR" min="-60" max="85" value="0" aria-label="זווית סיבוב"><div class="now" id="mvTraT"></div><button class="btn" id="mvTraP">הפעילי</button><span class="hint">מבט מלמעלה על הראש והכתפיים. <span class="gl" data-g="forearm">האמה</span> מסתובבת החוצה <span class="en">Lateral rotation</span> או פנימה <span class="en">Medial rotation</span>.</span></div>
    </div>
    <div class="tablewrap"><table>
      <tr><th>מישור</th><th>מחלק את הגוף ל…</th><th>תנועות במישור</th><th>טריק</th></tr>
      <tr><td>חיצי <span class="en">Sagittal</span></td><td>ימין ושמאל</td><td>כיפוף ופשיטה <span class="en">Flexion / Extension</span></td><td><span class="en">Sagitta</span> = חץ בלטינית. חץ שנורה מלפנים ישר לאמצע</td></tr>
      <tr><td>חזיתי <span class="en">Coronal / Frontal</span></td><td>קדמי ואחורי</td><td>הרחקה וקירוב <span class="en">Abduction / Adduction</span></td><td><span class="en">Corona</span> = כתר. קשת של כתר עוברת מאוזן לאוזן</td></tr>
      <tr><td>אופקי <span class="en">Transverse / Horizontal</span></td><td>עליון ותחתון</td><td>סיבוב פנימה והחוצה <span class="en">Medial / Lateral rotation</span></td><td>אופק = קו ישר לרוחב</td></tr>
    </table></div>
    <div class="tip"><span class="k">לזכור</span><p>סימטריה אמיתית אפשרית רק במישור החיצי שעובר בדיוק באמצע הגוף: <span class="en">Mid-sagittal</span> (או <span class="en"><span class="gl" data-g="median">median</span></span>).</p></div>
  </div>

  <div class="panel">
    <h3>עוד זוגות תנועה <span class="new">חדש</span></h3>
    <p class="hint">תנועות באות בזוגות הפוכים, ושני בני הזוג תמיד באותו מישור. אלה הופיעו במצגת שאלות התרגול.</p>
    <div class="tablewrap"><table>
      <tr><th>תנועה</th><th>התנועה ההפוכה</th><th>מישור</th></tr>
      <tr><td>כפיפה <span class="en">Flexion</span> – הזווית <span class="gl" data-g="joint">במפרק</span> קטנה</td><td>יישור <span class="en">Extension</span> – הזווית גדלה</td><td>חיצי</td></tr>
      <tr><td>כפיפה גבית <span class="en">Dorsiflexion</span></td><td>כפיפה כפית <span class="en">Plantarflexion</span> – עלייה על קצות האצבעות</td><td>חיצי</td></tr>
      <tr><td>הרחקה <span class="en">Abduction</span></td><td>קירוב <span class="en">Adduction</span></td><td>חזיתי</td></tr>
      <tr><td><span class="gl" data-g="latflex">כפיפה צידית</span> של הגו לימין</td><td>כפיפה צידית לשמאל</td><td>חזיתי</td></tr>
      <tr><td>סיבוב פנימי <span class="en">Medial rotation</span></td><td>סיבוב חיצוני <span class="en">Lateral rotation</span></td><td>אופקי</td></tr>
      <tr><td>פרונציה <span class="en">Pronation</span> – כף היד פונה מטה</td><td>סופינציה <span class="en">Supination</span></td><td>אופקי</td></tr>
    </table></div>
    <div class="tip"><span class="k">כלל עזר</span><p>קדימה–אחורה = <b>חיצי</b> · לצדדים = <b>חזיתי</b> · סיבוב = <b>אופקי</b>. כשלא בטוחים – לקום ולעשות את התנועה!</p></div>
  </div>

  <div class="panel">
    <h3>משחק: באיזה מישור? <span class="new">חדש</span> <span class="hint">תנועות מהספורט</span></h3>
    <div class="out" id="planeGame"></div>
  </div>

  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="planes"></div></div>
  <div class="nextprev" data-np="planes"></div>
`;
