/* Text of the page #position. Filled into <section id="v-position"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_position=`
  <div class="head">
    <span class="eyebrow">יחידה 1 · פרק 2</span>
    <h2>המנח האנטומי ומילות הכיוון</h2>
    <p class="lede">כל מילות הכיוון באנטומיה הן <b><span class="gl" data-g="relative">יחסיות</span></b>: תמיד משווים איבר אחד לאיבר אחר. ותמיד מדמיינים שהגוף עומד במנח אחד קבוע.</p>
  </div>

  
  <div class="panel nbs">
    <h3>המנח האנטומי <span class="en">Anatomical position</span></h3>
    <p class="nbs-sum">כל מילות הכיוון מתייחסות לגוף שעומד במנח אחד קבוע: זקוף, מסתכל קדימה, כפות הידיים קדימה.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/intro-010-089.webp" data-cap="איור 2.1 — המנח האנטומי"><img loading="lazy" src="img/intro-010-089.webp" width="820" height="737" alt="המנח האנטומי"><figcaption><b>איור 2.1 — המנח האנטומי</b><span>מקור: מצגת "מושגי יסוד", שקופית 10</span></figcaption></figure></div>
    <aside class="nbs-hand"><span>ימין של מי?</span>כשמסתכלים על מישהו מולך, הימין שלו נמצא בצד שמאל שלך. באנטומיה "ימין" הוא תמיד הימין של האדם שבציור.</aside><dl class="nbs-pts"><div><dt>תפקיד</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>סימן מזהה</dt><dd><ul><li>עמידה זקופה על שתי רגליים, כפות הרגליים קדימה</li><li>הידיים לצד הגוף, <b>כפות הידיים מסובבות קדימה</b> (האגודלים החוצה)</li><li>הפנים והעיניים מסתכלות קדימה</li></ul></dd></div><div><dt>דוגמאות</dt><dd><b>האף תמיד סופריורי לפה</b>, גם כשהאדם שוכב או עומד על הראש.</dd></div><div><dt>בספורטתרפיה</dt><dd>שחקן ששוכב על הבטן על מיטת טיפולים? <b>האף עדיין סופריורי לפה</b>.</dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>האגודל לטרלי!</b> במנח האנטומי כפות הידיים מסובבות החוצה.</li><li><b>תמיד לפי המנח האנטומי</b> – גם כשהשחקן שוכב, האף סופריורי לפה.</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>מעבדת כיוונים: מבט מלפנים <span class="hint">לחצי על נקודה אחת ואז על נקודה שנייה</span></h3>
    <p class="nbs-sum">מעל ומתחת, מרכז וצד, קרוב ורחוק: תמיד משווים נקודה אחת לנקודה אחרת.</p>
    <div class="nbs-figs many"><figure class="nbs-fig nbs-real" data-src="img/intro-017-157.webp" data-cap="איור 2.2 — מילות כיוון"><img loading="lazy" src="img/intro-017-157.webp" width="820" height="624" alt="מילות כיוון"><figcaption><b>איור 2.2 — מילות כיוון</b><span>מקור: מצגת "מושגי יסוד", שקופית 17</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-018-159.webp" data-cap="איור 2.3 — מדיאלי ולטרלי"><img loading="lazy" src="img/intro-018-159.webp" width="654" height="820" alt="מדיאלי ולטרלי"><figcaption><b>איור 2.3 — מדיאלי ולטרלי</b><span>מקור: מצגת "מושגי יסוד", שקופית 18</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-016-148.webp" data-cap="איור 2.4 — גלילים: proximal, middle, distal"><img loading="lazy" src="img/intro-016-148.webp" width="661" height="636" alt="גלילים: proximal, middle, distal"><figcaption><b>איור 2.4 — גלילים: proximal, middle, distal</b><span>מקור: מצגת "מושגי יסוד", שקופית 16</span></figcaption></figure></div>
    <div class="nbs-try"><span class="nbs-tl">נסי בעצמך</span><div class="split">
      <div class="figbox"><svg class="fig" id="figFront" viewBox="0 0 300 560" role="group" aria-label="גוף במנח אנטומי, מבט מלפנים"></svg>
        <div class="btns" style="justify-content:center;margin-top:6px"><button class="btn" data-ov="si">מעל / מתחת</button><button class="btn" data-ov="ml">מרכז / צד</button><button class="btn" data-ov="pd">קרוב / רחוק</button></div>
      </div>
      <div class="out" id="relFront"></div>
    </div></div><dl class="nbs-pts"><div><dt>תפקיד</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>סימן מזהה</dt><dd><ul><li><span class="en">Superior / Inferior</span> = מעל / מתחת</li><li><span class="en">Medial / Lateral</span> = קרוב לקו האמצע / רחוק ממנו</li><li><span class="en">Proximal / Distal</span> = קרוב למרכז הגוף / רחוק ממנו (בגפיים)</li></ul></dd></div><div><dt>דוגמאות</dt><dd>האף סופריורי לפה · האף מדיאלי לאוזניים · המרפק פרוקסימלי לשורש כף היד</dd></div><div><dt>בספורטתרפיה</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><ul><li><b>Ventral/Dorsal רק לגו</b>; Anterior/Posterior לכל הגוף. <b>Proximal/Distal</b> – בגפיים.</li></ul></aside>
  </div>
  <div class="panel nbs">
    <h3>מעבדת כיוונים: מבט מהצד <span class="hint">כאן רואים קדימה ואחורה</span></h3>
    <p class="nbs-sum">מהצד רואים את הזוג השני: מקדימה ומאחורה.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/intro-012-118.webp" data-cap="איור 2.5 — קדמי ואחורי"><img loading="lazy" src="img/intro-012-118.webp" width="820" height="624" alt="קדמי ואחורי"><figcaption><b>איור 2.5 — קדמי ואחורי</b><span>מקור: מצגת "מושגי יסוד", שקופית 12</span></figcaption></figure></div>
    <div class="nbs-try"><span class="nbs-tl">נסי בעצמך</span><div class="split">
      <div class="figbox"><svg class="fig" id="figSide" viewBox="0 0 240 560" role="group" aria-label="גוף במבט מהצד"></svg></div>
      <div class="out" id="relSide"></div>
    </div></div><dl class="nbs-pts"><div><dt>תפקיד</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>סימן מזהה</dt><dd><ul><li><span class="en">Anterior / Posterior</span> = מקדימה / מאחורה, לכל הגוף</li><li><span class="en">Ventral / Dorsal</span> = לכיוון הבטן / הגב, <b>רק לגו</b></li></ul></dd></div><div><dt>דוגמאות</dt><dd>עצם החזה אנטריורית לעמוד השדרה · הטבור ונטרלי</dd></div><div><dt>בספורטתרפיה</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></aside>
  </div>
  <div class="panel nbs">
    <h3>כל זוגות המושגים במקום אחד</h3>
    <p class="nbs-sum">כל מילות הכיוון באות בזוגות, וכל זוג נמדד ביחס למנח האנטומי.</p>
    <div class="nbs-figs"><figure class="nbs-fig nbs-real" data-src="img/intro-019-168.webp" data-cap="איור 2.6 — Unilateral / Bilateral / Ipsilateral / Contralateral"><img loading="lazy" src="img/intro-019-168.webp" width="806" height="289" alt="Unilateral / Bilateral / Ipsilateral / Contralateral"><figcaption><b>איור 2.6 — Unilateral / Bilateral / Ipsilateral / Contralateral</b><span>מקור: מצגת "מושגי יסוד", שקופית 19</span></figcaption></figure><figure class="nbs-fig nbs-real" data-src="img/intro-014-134.webp" data-cap="איור 2.7 — "זכרו!": הכול ביחס למנח האנטומי"><img loading="lazy" src="img/intro-014-134.webp" width="450" height="600" alt=""זכרו!": הכול ביחס למנח האנטומי"><figcaption><b>איור 2.7 — "זכרו!": הכול ביחס למנח האנטומי</b><span>מקור: מצגת "מושגי יסוד", שקופית 14</span></figcaption></figure></div>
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
    </table></div><dl class="nbs-pts"><div><dt>תפקיד</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>סימן מזהה</dt><dd><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></dd></div><div><dt>דוגמאות</dt><dd><div class="box"><b>אצבעות: שלוש עצמות לפי המרחק</b>
      <svg class="fig" viewBox="0 0 420 70" style="max-width:520px" aria-hidden="true"><g style="fill:var(--body);stroke:var(--body-edge);stroke-width:2"><rect x="290" y="20" width="110" height="30" rx="12"/><rect x="175" y="21" width="105" height="28" rx="12"/><rect x="70" y="22" width="95" height="26" rx="12"/><rect x="0" y="23" width="62" height="24" rx="12"/></g><text x="345" y="66" text-anchor="middle" class="svgen">palm</text><text x="227" y="66" text-anchor="middle" class="svgen">proximal phalanx</text><text x="118" y="14" text-anchor="middle" class="svgen">middle phalanx</text><text x="4" y="66" text-anchor="start" class="svgen">distal phalanx</text></svg>
      <span class="hint">הגליל הכי קרוב לכף היד הוא <span class="en">proximal</span>, האמצעי <span class="en">middle</span>, והקצה (עם הציפורן) <span class="en">distal</span>.</span></div></dd></div><div><dt>בספורטתרפיה</dt><dd><div class="box"><b>דוגמאות מהמגרש <span class="new">חדש</span></b>
      <div class="tablewrap"><table>
        <tr><th>מצב</th><th>מונח</th></tr>
        <tr><td>כאב בברך ימין ובקרסול ימין</td><td><span class="en">Ipsilateral</span> – באותו צד</td></tr>
        <tr><td>כאב בשתי הכתפיים / דלקת בשני <span class="gl" data-g="achil">גידי אכילס</span></td><td><span class="en">Bilateral</span> – בשני הצדדים</td></tr>
        <tr><td>פגיעה בברך ימין וכאב ביד שמאל</td><td><span class="en">Contralateral</span> – בצד הנגדי</td></tr>
        <tr><td>כאב רק בברך שמאל</td><td><span class="en">Unilateral</span> – בצד אחד</td></tr>
        <tr><td>עצם החזה לעומת עמוד השדרה / <span class="gl" data-g="scap">השכמה</span> לעומת הצלעות</td><td><span class="en">Anterior</span> / <span class="en">Posterior</span></td></tr>
        <tr><td>עצם החזה לעומת הצלעות</td><td><span class="en">Medial</span></td></tr>
      </table></div>
    </div></dd></div></dl><aside class="nbs-trap"><span class="nbs-tl">מלכודות מבחן</span><span class="nbs-miss">לא מופיע במצגת ובסיכומים</span></aside>
  </div>
  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="position"></div></div>
  <div class="nextprev" data-np="position"></div>
`;
