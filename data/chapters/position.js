/* Text of the page #position. Filled into <section id="v-position"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_position=`
  <div class="head">
    <span class="eyebrow">יחידה 1 · פרק 2</span>
    <h2>המנח האנטומי ומילות הכיוון</h2>
    <p class="lede">כל מילות הכיוון באנטומיה הן <b><span class="gl" data-g="relative">יחסיות</span></b>: תמיד משווים איבר אחד לאיבר אחר. ותמיד מדמיינים שהגוף עומד במנח אחד קבוע.</p>
  </div>

  <div class="panel">
    <h3>המנח האנטומי <span class="en">Anatomical position</span></h3>
    <div class="grid2">
      <ul class="prose" style="margin:0;padding-inline-start:20px">
        <li>עמידה זקופה על שתי רגליים, כפות הרגליים קדימה</li>
        <li>הידיים לצד הגוף, <b>כפות הידיים מסובבות קדימה</b> (האגודלים החוצה)</li>
        <li>הפנים והעיניים מסתכלות קדימה</li>
      </ul>
      <div class="tip warn"><span class="k">חשוב</span><p>כל המושגים מתייחסים לגוף במנח אנטומי, גם כשהאדם שוכב או עומד על הראש. לכן <b>האף תמיד סופריורי לפה</b>.</p></div>
    </div>
    <div class="tip warn"><span class="k">מלכודת</span><p>במנח האנטומי כפות הידיים מסובבות החוצה, ולכן <b>האגודל לטרלי</b> והזרת מדיאלית. ושחקן ששוכב על הבטן על מיטת טיפולים? <b>האף עדיין סופריורי לפה</b>.</p></div>
    <div class="tip"><span class="k">ימין של מי?</span><p>כשמסתכלים על מישהו מולך, <b>הימין שלו נמצא בצד שמאל שלך</b>. באנטומיה "ימין" הוא תמיד הימין של האדם שבציור. בציור למטה סימנתי את זה.</p></div>
  </div>

  <div class="panel">
    <h3>מעבדת כיוונים: מבט מלפנים <span class="hint">לחצי על נקודה אחת ואז על נקודה שנייה</span></h3>
    <div class="split">
      <div class="figbox"><svg class="fig" id="figFront" viewBox="0 0 300 560" role="group" aria-label="גוף במנח אנטומי, מבט מלפנים"></svg>
        <div class="btns" style="justify-content:center;margin-top:6px"><button class="btn" data-ov="si">מעל / מתחת</button><button class="btn" data-ov="ml">מרכז / צד</button><button class="btn" data-ov="pd">קרוב / רחוק</button></div>
      </div>
      <div class="out" id="relFront"></div>
    </div>
  </div>

  <div class="panel">
    <h3>מעבדת כיוונים: מבט מהצד <span class="hint">כאן רואים קדימה ואחורה</span></h3>
    <div class="split">
      <div class="figbox"><svg class="fig" id="figSide" viewBox="0 0 240 560" role="group" aria-label="גוף במבט מהצד"></svg></div>
      <div class="out" id="relSide"></div>
    </div>
  </div>

  <div class="panel">
    <h3>כל זוגות המושגים במקום אחד</h3>
    <div class="tablewrap"><table>
      <tr><th>מושג</th><th>פירוש</th><th>דוגמה</th><th>טריק לזכירה</th></tr>
      <tr><td><span class="en">Superior / Inferior</span></td><td>מעל / מתחת</td><td>האף סופריורי לפה</td><td><span class="en">Super</span> = על</td></tr>
      <tr><td><span class="en">Cranial / Caudal</span></td><td>לכיוון הראש / לכיוון ה"זנב"</td><td>בית החזה קרניאלי לבטן</td><td><span class="en">Cranium</span> = גולגולת, <span class="en">Cauda</span> = זנב</td></tr>
      <tr><td><span class="en">Anterior / Posterior</span></td><td>מקדימה / מאחורה</td><td>עצם החזה אנטריורית לעמוד השדרה</td><td>לכל הגוף</td></tr>
      <tr><td><span class="en">Ventral / Dorsal</span></td><td>לכיוון הבטן / לכיוון הגב</td><td>הטבור ונטרלי</td><td><b>רק לגו (<span class="gl" data-g="torso">הטורסו</span>)</b>, לא לראש ולגפיים</td></tr>
      <tr><td><span class="en">Medial / Lateral</span></td><td>קרוב לקו האמצע / רחוק מקו האמצע</td><td>האף מדיאלי לאוזניים</td><td><span class="en">Medial</span> = מדיה = אמצע</td></tr>
      <tr><td><span class="en">Proximal / Distal</span></td><td>קרוב למרכז הגוף / רחוק ממנו (<span class="gl" data-g="limbs">בגפיים</span>)</td><td>המרפק פרוקסימלי ל<span class="gl" data-g="wrist">שורש כף היד</span></td><td><span class="en">Distal</span> כמו <span class="en">distant</span> = רחוק</td></tr>
      <tr><td><span class="en">Unilateral / Bilateral</span></td><td>בצד אחד / בשני הצדדים</td><td>לכליות יש פיזור בילטרלי</td><td><span class="en">bi</span> = שניים</td></tr>
      <tr><td><span class="en">Ipsilateral / Contralateral</span></td><td>באותו צד / בצד הנגדי</td><td>יד ימין ורגל ימין: איפסילטרליות</td><td><span class="en">Contra</span> = נגד</td></tr>
    </table></div>
    <div class="box"><b>אצבעות: שלוש עצמות לפי המרחק</b>
      <svg class="fig" viewBox="0 0 420 70" style="max-width:520px" aria-hidden="true"><g style="fill:var(--body);stroke:var(--body-edge);stroke-width:2"><rect x="290" y="20" width="110" height="30" rx="12"/><rect x="175" y="21" width="105" height="28" rx="12"/><rect x="70" y="22" width="95" height="26" rx="12"/><rect x="0" y="23" width="62" height="24" rx="12"/></g><text x="345" y="66" text-anchor="middle" class="svgen">palm</text><text x="227" y="66" text-anchor="middle" class="svgen">proximal phalanx</text><text x="118" y="14" text-anchor="middle" class="svgen">middle phalanx</text><text x="4" y="66" text-anchor="start" class="svgen">distal phalanx</text></svg>
      <span class="hint">הגליל הכי קרוב לכף היד הוא <span class="en">proximal</span>, האמצעי <span class="en">middle</span>, והקצה (עם הציפורן) <span class="en">distal</span>.</span></div>
    <div class="box"><b>דוגמאות מהמגרש <span class="new">חדש</span></b>
      <div class="tablewrap"><table>
        <tr><th>מצב</th><th>מונח</th></tr>
        <tr><td>כאב בברך ימין ובקרסול ימין</td><td><span class="en">Ipsilateral</span> – באותו צד</td></tr>
        <tr><td>כאב בשתי הכתפיים / דלקת בשני <span class="gl" data-g="achil">גידי אכילס</span></td><td><span class="en">Bilateral</span> – בשני הצדדים</td></tr>
        <tr><td>פגיעה בברך ימין וכאב ביד שמאל</td><td><span class="en">Contralateral</span> – בצד הנגדי</td></tr>
        <tr><td>כאב רק בברך שמאל</td><td><span class="en">Unilateral</span> – בצד אחד</td></tr>
        <tr><td>עצם החזה לעומת עמוד השדרה / <span class="gl" data-g="scap">השכמה</span> לעומת הצלעות</td><td><span class="en">Anterior</span> / <span class="en">Posterior</span></td></tr>
        <tr><td>עצם החזה לעומת הצלעות</td><td><span class="en">Medial</span></td></tr>
      </table></div>
    </div>
    <p class="vid">סרטון מההרצאה: <a href="https://app.jove.com/embed/player?id=13857&access=8a75dfacb0&t=1&s=1&fpv=1" target="_blank" rel="noopener">מושגי כיוון ומישורים (JoVE)</a> <span class="pill">ייתכן שיידרש חיבור דרך האוניברסיטה</span></p>
  </div>

  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="position"></div></div>
  <div class="nextprev" data-np="position"></div>
`;
