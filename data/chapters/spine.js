/* Text of the page #spine. Filled into <section id="v-spine"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_spine=`
  <div class="head">
    <span class="eyebrow">יחידה 3 · פרק 15</span>
    <h2>עמוד השדרה <span class="en">Vertebral column</span></h2>
    <p class="lede">עמוד השדרה בנוי מחוליות שחוזרות על אותו מבנה בסיסי, עם הבדלים קטנים בכל אזור. בין החוליות יש דיסקים ומפרקים, ובתוכן עובר חוט השדרה.</p>
  </div>

  <div class="panel">
    <h3>האזורים של עמוד השדרה</h3>
    <div class="grid3">
      <div class="box"><b>Cervical · צוואר</b><span class="hint"><b>7</b> חוליות: C1–C7</span></div>
      <div class="box"><b>Thoracic · גב</b><span class="hint"><b>12</b> חוליות: T1–T12</span></div>
      <div class="box"><b>Lumbar · מותני</b><span class="hint"><b>5</b> חוליות: L1–L5</span></div>
      <div class="box"><b>Sacrum · עצם העצה</b><span class="hint"><b>5</b> חוליות מאוחות: S1–S5</span></div>
      <div class="box"><b>Coccyx · עצם הזנב</b><span class="hint"><b>2–4</b> חוליות קטנטנות מאוחות (לפי המצגת)</span></div>
    </div>
    <div class="flw-r flw-step"><span class="flw-lab">מלמעלה למטה</span><span class="flw-s"><b>Cervical</b><small>7 חוליות</small></span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s"><b>Thoracic</b><small>12 חוליות</small></span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s"><b>Lumbar</b><small>5 חוליות</small></span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s"><b>Sacrum</b><small>5 מאוחות</small></span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s"><b>Coccyx</b><small>2–4 מאוחות</small></span></div>
    <div class="tip"><span class="k">טריק</span><p>ארוחת בוקר ב-<b>7</b>, צהריים ב-<b>12</b>, ערב ב-<b>5</b>.</p></div>
    <p class="hint"><span class="pill">מהסיכום על עמוד השדרה</span> בסך הכול <b>33</b> חוליות. תפקידי עמוד השדרה: <b>תמיכה</b> בשלד, <b>הגנה</b> על חוט השדרה, ו<b>תנועה</b> תוך שמירה על יציבות. בסיכום כתוב שב-Coccyx יש 3–5 חוליות, ובמצגת 2–4. למבחן כדאי ללכת לפי המצגת.</p>
    <p class="hint"><span class="pill">מהסיכום על עמוד השדרה</span> מלפנים עמוד השדרה נראה ישר. מהצד רואים צורת S:
      <b>עקומות ראשוניות</b> = <span class="gl" data-g="kyph">Kyphosis</span> (thoracic ו-sacral),
      <b>עקומות משניות</b> = <span class="gl" data-g="lord">Lordosis</span> (cervical ו-lumbar).
      העקומות מאפשרות לראש להיות מעל האגן ובולמות זעזועים. תינוק נולד עם עמוד שדרה קמור כולו, והעקומות המשניות מתפתחות כשהוא מרים את הראש, יושב ועומד. <b>עקמת</b> (Scoliosis) = עמוד השדרה סוטה מקו האמצע לצד.</p>
  </div>

  <div class="panel">
    <h3>החוליה הטיפוסית: לחצי על כל חלק</h3>
    <p class="hint" style="margin:0"><b>תמונה מהמצגת</b> (שקופית 14: חוליה מותנית במבט מלמעלה). כל חלק מסומן במספר. לחצי על חלק בתמונה או במקרא, והוא ייצבע בכתום.</p>
    <div class="split"><div class="figbox vphbox"><svg id="vertPhoto" class="vph" viewBox="0 0 1000 735" role="group" aria-label="חוליה אמיתית במבט מלמעלה"></svg></div><div class="out" id="vertPhotoOut"></div></div>
    <details class="vdraw"><summary>להציג גם את הציור הסכמטי</summary>
    <div class="split"><div class="figbox lightfig"><svg id="vertFig" viewBox="0 0 400 345" style="max-height:420px" role="group" aria-label="חוליה במבט מלמעלה"></svg></div><div class="out" id="vertOut"></div></div>
    </details>
    <p class="hint">החלקים שבמצגת (Lateral view): <b>Body</b>, <b>TP</b>, <b>SP</b>, <b>SAP</b>, <b>IAP</b>. <b>Pedicle + Lamina</b> = קשת החוליה.</p>
    <p class="hint"><span class="pill">מהסיכום על עמוד השדרה</span> גבולות התעלה: מקדימה <b>Body</b>, מאחור <b>2 Laminae</b>, מהצדדים <b>2 Pedicles</b>. מחלת השחפת "אוכלת" את גוף החוליה ופוגעת בנשיאת המשקל.</p>
  </div>

  <div class="panel" id="spCompare">
    <h3>ההבדלים בין האזורים: צוואר, גב, מותן</h3>
    <p class="hint" style="margin:0">כל שורה בטבלה משווה את אותו חלק בשלושת האזורים. מה שלא מהמצגת מסומן כך: <span class="src g">גל</span> = הסיכום של גל, <span class="src s">סיכום</span> = הסיכום על עמוד השדרה.</p>
    <div class="tablewrap"><table class="cmpT">
      <tr><th></th><th style="--rc:#2F62A8">צוואר<span>Cervical · C1–C7</span></th><th style="--rc:#A8436A">גב<span>Thoracic · T1–T12</span></th><th style="--rc:#2A7655">מותן<span>Lumbar · L1–L5</span></th></tr>
      <tr><td>כמה חוליות</td><td><b>7</b></td><td><b>12</b></td><td><b>5</b></td></tr>
      <tr><td>גוף החוליה</td><td><b>קטן</b>: נושא רק את הראש <span class="src g">גל</span></td><td><b>בינוני</b>, גדל ככל שיורדים</td><td><b>גדול</b>: נושא את כל המשקל שמעליו <span class="src g">גל</span></td></tr>
      <tr><td>חור החוליה</td><td><b>גדול</b>: חוט השדרה עבה בצוואר <span class="src g">גל</span></td><td><b>קטן ועגול</b></td><td><b>קטן</b></td></tr>
      <tr><td>SP<br><small>הזיז האחורי</small></td><td><b>מפוצל בקצה</b> (Bifid spine)</td><td>—</td><td>—</td></tr>
      <tr><td>TP<br><small>הזיזים לצדדים</small></td><td><b>יש בהם חור</b> (Transverse foramen). דרכו עובר העורק למוח <span class="src g">גל</span></td><td><b>יש עליהם משטח לצלע</b> (Transverse costal facet)</td><td>בבסיס שלהם יש בליטה קטנה (Accessory process)</td></tr>
      <tr><td>משהו נוסף</td><td>—</td><td><b>משטחים לצלעות גם על הגוף</b> (Superior costal facet). כל צלע = 2 מפרקים סינוביאליים מסוג plane <span class="src g">גל</span></td><td><b>Mammillary process</b>. ה-Pedicle עבה וחזק <span class="src s">סיכום</span></td></tr>
      <tr class="key"><td><svg class="icn" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg> הסימן המזהה</td><td><b>חור ב-TP</b></td><td><b>משטחים לצלעות</b></td><td><b>גוף ענק</b></td></tr>
      <tr><td>למה היא בנויה כך</td><td>להגן על העורק שעולה למוח</td><td>להחזיק את הצלעות, שזזות בכל נשימה</td><td>לשאת את כל משקל הגוף</td></tr>
      <tr><td>חוליות חריגות</td><td>C1, C2, C7 (בפאנל הבא)</td><td>T1, T10, T11–T12 <span class="src s">סיכום</span></td><td>—</td></tr>
    </table></div>
    <div class="tip"><span class="k">ככה זוכרים</span><p>מלמעלה למטה <b>הגוף גדל</b> (יותר משקל) ו<b>החור קטן</b>. בצוואר: <b>חור לעורק</b>. בגב: <b>משטחים לצלעות</b>. במותן: <b>גוף ענק</b>.</p></div>
    <h3 style="margin-top:16px">מה המילים בטבלה אומרות?</h3>
    <div class="grid2">
      <div class="box"><b>Bifid spine · זיז גבי מפוצל <span class="pill">צוואר</span></b><span class="hint"><b>Bifid</b> = מפוצל לשניים. הקצה של ה-SP (הזיז שבולט אחורה) מתפצל ל-2 "שיניים", כמו מזלג קטן, במקום להיגמר בחוד אחד. רואים את זה בתמונה של C4 בשקופית 7. החריגה היא C7, שה-SP שלה <b>לא</b> מפוצל.</span></div>
      <div class="box"><b>Transverse foramen · חור בזיז הצידי <span class="pill">צוואר</span></b><span class="hint"><b>Foramen</b> = חור. ב-TP (הזיזים לצדדים) של חוליות הצוואר יש חור קטן, אחד בכל צד. דרכו עובר ה-<b>Vertebral artery</b>, העורק שעולה למוח, והחוליות מגינות עליו. <b>רק לחוליות הצוואר יש חור כזה</b>, ולכן זה הסימן הכי בטוח לזהות אותן.</span></div>
      <div class="box"><b>Costal facets · משטחים לצלעות <span class="pill">גב</span></b><span class="hint"><b>Costal</b> = של הצלעות. <b>Facet</b> = משטח קטן וחלק שבו עצם נוגעת בעצם אחרת ויוצרת מפרק. בחוליות הגב יש משטחים כאלה <b>על הגוף</b> (Superior costal facet) ו<b>על ה-TP</b> (Transverse costal facet), ושם הצלעות מתחברות לחוליה. רואים אותם בתמונה של T6 בשקופית 9.</span></div>
      <div class="box supp"><b>Mammillary process ו-Accessory process <span class="pill">מותן</span></b><span class="hint">שתי בליטות קטנות שיש רק בחוליות המותן (במצגת הן מסומנות בתמונה של L2, שקופית 11). <span class="pill sup">חומר משלים · לא מחומרי הקורס (הסבר כללי)</span> <b>Mammillary</b> ("דמוי פטמה") = בליטה עגולה קטנה על הצד האחורי של ה-SAP. <b>Accessory</b> ("נוסף") = בליטה קטנה בבסיס ה-TP. שתיהן נקודות אחיזה לשרירי הגב העמוקים.</span></div>
    </div>
    <h3 style="margin-top:16px">משחק: מאיזה אזור החוליה?</h3>
    <div class="out" id="spineGame"></div>
  </div>

  <div class="panel" id="spSpecial">
    <h3>החוליות המיוחדות: Atlas ו-Axis, C7, Sacrum ו-Coccyx</h3>
    <p class="hint" style="margin:0">לכל חוליה אותם 3 דברים: מה מיוחד בה, מה התפקיד שלה, ומה חשוב לזכור.</p>
    <div class="spc">
      <div class="spcard" style="--rc:#5E4B8B"><h4>C1 · Atlas <span>החוליה הראשונה</span></h4>
        <p><b>מה מיוחד:</b> <b>אין לה גוף.</b> לכן היא נראית כמו טבעת, עם קשת קדמית וקשת אחורית <span class="src g">גל</span>.</p>
        <p><b>תפקיד:</b> הגולגולת יושבת עליה. C1 והגולגולת מסתובבות <b>יחד</b> סביב ה-Dens של C2, וכך מסובבים את הראש ימינה ושמאלה.</p>
        <p><b>לזכור:</b> בסיכום של גל כתוב שאין לה גם TP, אבל בשקופית 17 במצגת מסומן TP ב-C1. כדאי לבדוק עם המרצה.</p></div>
      <div class="spcard" style="--rc:#7A3FA8"><h4>C2 · Axis <span>החוליה השנייה, "הציר"</span></h4>
        <p><b>מה מיוחד:</b> <b>Dens</b> ("שן"): בליטה שעולה מהגוף ויושבת במקום שבו היה אמור להיות הגוף של C1. חוליה עבה מאוד <span class="src g">גל</span>.</p>
        <p><b>תפקיד:</b> ה-Dens הוא <b>ציר הסיבוב</b> של הראש. בינו לבין C1 יש מפרק סינוביאלי מסוג <b>pivot</b> <span class="src g">גל</span>, עם כ-45° רוטציה לכל צד <span class="src s">סיכום</span>. ה-<b>Transverse ligament</b> מחזיקה את ה-Dens במקום. במצגת: "הליגמנט החשוב ביותר בגוף".</p>
        <p><b>סכנה:</b> שבר ב-Dens או קרע ברצועה = C2 זזה, וחוט השדרה נקרע: מוות כמעט מיידי. סיבות: תאונת דרכים, קרב מגע, כפיפה או יישור יתר של הצוואר, <span class="gl" data-g="ra">Rheumatoid Arthritis</span>. תלייה שוברת את ה-<b>Laminae של C2</b> (Hangman's fracture) <span class="src g">גל</span>. בתאונה עם מעורבות של הצוואר מצלמים, ואם יש פגיעה בלי מוות מקבעים עד שהעצם מתאחה <span class="src g">גל</span>.</p></div>
      <div class="spcard" style="--rc:#2F62A8"><h4>C7 · Vertebra prominens <span>החוליה "הבולטת"</span> <span class="src s">סיכום</span></h4>
        <p><b>מה מיוחד:</b> ה-SP שלה <b>ארוך במיוחד</b> ו<b>לא מפוצל</b>, בניגוד לשאר חוליות הצוואר.</p>
        <p><b>לזכור:</b> זו הבליטה שממששים בבסיס הצוואר. היא גם הגדולה מבין חוליות הצוואר (במצגת: C7 גדולה מ-C6).</p></div>
      <div class="spcard" style="--rc:#B0701F"><h4>Sacrum · עצם העצה <span>S1–S5</span></h4>
        <p><b>מה מיוחד:</b> 5 חוליות שהתאחו לעצם אחת <b>בתקופת העוברות</b>. בין החוליות נשארו חורים (<b>Sacral foramina</b>), ודרכם יוצאים עצבים <span class="src g">גל</span>.</p>
        <p><b>תפקיד:</b> יחד עם ה-Coccyx יוצרת את <b>החלק האחורי של האגן</b>.</p>
        <p><b>לזכור:</b> החלק העליון של S1 נקרא <b>Sacral promontory</b>, והוא חשוב בתעלת הלידה <span class="src g">גל</span>. דרך ה-<b>Sacral hiatus</b> יוצאים העצבים האחרונים <span class="src s">סיכום</span>.</p></div>
      <div class="spcard" style="--rc:#8A6A3A"><h4>Coccyx · עצם הזנב</h4>
        <p><b>מה מיוחד:</b> <b>2–4</b> חוליות קטנטנות שהתאחו (במצגת). בסיכום כתוב 3–5 <span class="src s">סיכום</span>. למבחן כדאי ללכת לפי המצגת.</p>
        <p><b>לזכור:</b> לא יוצאים ממנו עצבים <span class="src s">סיכום</span>.</p></div>
    </div>
  </div>

  <div class="panel">
    <h3>המפרקים בין החוליות</h3>
    <p style="line-height:1.7">בין כל זוג חוליות יש <b>3 מפרקים</b>: אחד מקדימה ושניים מאחור.</p>
    <div class="tablewrap"><table class="cmpT">
      <tr><th></th><th style="--rc:#2F62A8">המפרק הקדמי<span>1 מפרק</span></th><th style="--rc:#A8436A">המפרקים האחוריים<span>2 מפרקים: ימין ושמאל</span></th></tr>
      <tr><td>שם</td><td><b>Intervertebral disc</b><br>הדיסק הבין-חולייתי</td><td><b>Facet joints</b><br>מפרקי ה-facet</td></tr>
      <tr><td>סוג המפרק</td><td><b>Secondary cartilaginous joint</b><br>מפרק סחוסי שניוני (Symphysis)</td><td><b>Synovial joint</b><br>מפרק סינוביאלי</td></tr>
      <tr><td>איפה</td><td>בין <b>גופי החוליות</b></td><td>בין ה-<b>Articular processes</b>: ה-<b>Inferior</b> articular process של החוליה העליונה מתחבר ל-<b>Superior</b> articular process של החוליה שמתחת</td></tr>
    </table></div>
    <p style="line-height:1.7"><span class="src g">גל</span> כשיש תנועה בין 2 חוליות, <b>כל 3 המפרקים זזים יחד</b>.</p>
    <p class="hint"><span class="src s">סיכום</span> מפרקי ה-Facet הם מסוג <b>plane</b> (החלקה). תפקידם העיקרי <b>לכוון את התנועה</b>, ופחות לשאת משקל. לכל חוליה בודדת יש 6 מפרקים: 2 דיסקים ו-4 facets.</p>
  </div>
  <div class="panel">
    <h3>הדיסק הבין-חולייתי: לחצי על כל חלק</h3>
    <div class="split"><div class="figbox lightfig"><svg id="discFig" viewBox="0 0 320 225" style="max-height:300px" role="group" aria-label="דיסק במבט מלמעלה"></svg></div><div class="out" id="discOut"></div></div>
    <p style="line-height:1.7"><b>תפקידים:</b> בולם זעזועים ומאפשר תנועה.</p>
    <div data-sim="disc"></div>
    <div class="box" style="border-color:var(--hema)"><b>פריצת דיסק <span class="en">Herniated disk</span></b><span class="hint">סדק ב-Annulus fibrosus, וה-Nucleus pulposus פורץ החוצה. <b>אחורה</b> = לחץ על חוט השדרה. <b>אחורה ולצד</b> (posterolateral) = לחץ על עצב ספינלי. מאבחנים ב-MRI.<br><span class="pill">מהסיכום על עמוד השדרה</span> ב-MRI: עצמות = אפור, חוט השדרה = לבן, דיסק = שחור. פגיעה בעצב עלולה לפגוע ביכולות מוטוריות.</span></div>
  </div>

  <div class="panel" id="spCord">
    <h3>חוט השדרה והעצבים הספינליים</h3>
    <p style="line-height:1.75"><b>חוט השדרה</b> (Spinal cord) הוא "הכבל" הראשי של מערכת העצבים: הוא יוצא מהמוח ויורד בתוך התעלה שבאמצע עמוד השדרה (ה-Vertebral canal, שנוצרת מכל חורי החוליות אחד מעל השני). כדי לדבר עם כל הגוף, יוצאים ממנו <b>עצבים</b> שעוברים <b>בין החוליות</b> אל השרירים והעור.</p>

    <div class="cordgrid">
      <div class="figbox cordbox"><svg viewBox="-120 0 600 669" class="cordfig" style="direction:ltr" role="img" aria-label="עמוד השדרה מהצד: איפה יוצא כל עצב"><path d="M100,46 Q190,10 290,46" fill="none" stroke="#999" stroke-width="3"/><text x="96" y="40" direction="rtl" text-anchor="start" font-size="15" fill="#888">גולגולת</text><text x="282" y="30" direction="rtl" text-anchor="end" font-size="15" font-weight="700" fill="#B8860B">צהוב = חוט השדרה</text><rect x="120" y="54" width="56" height="14" rx="4" fill="#2F62A8" fill-opacity=".18" stroke="#2F62A8"/><text x="112" y="65.0" text-anchor="end" font-size="15" font-weight="700" fill="#2F62A8">C1</text><rect x="120" y="73" width="56" height="14" rx="4" fill="#2F62A8" fill-opacity=".18" stroke="#2F62A8"/><text x="112" y="84.0" text-anchor="end" font-size="15" font-weight="700" fill="#2F62A8">C2</text><rect x="120" y="92" width="56" height="14" rx="4" fill="#2F62A8" fill-opacity=".18" stroke="#2F62A8"/><text x="112" y="103.0" text-anchor="end" font-size="15" font-weight="700" fill="#2F62A8">C3</text><rect x="120" y="111" width="56" height="14" rx="4" fill="#2F62A8" fill-opacity=".18" stroke="#2F62A8"/><text x="112" y="122.0" text-anchor="end" font-size="15" font-weight="700" fill="#2F62A8">C4</text><rect x="120" y="130" width="56" height="14" rx="4" fill="#2F62A8" fill-opacity=".18" stroke="#2F62A8"/><text x="112" y="141.0" text-anchor="end" font-size="15" font-weight="700" fill="#2F62A8">C5</text><rect x="120" y="149" width="56" height="14" rx="4" fill="#2F62A8" fill-opacity=".18" stroke="#2F62A8"/><text x="112" y="160.0" text-anchor="end" font-size="15" font-weight="700" fill="#2F62A8">C6</text><rect x="120" y="168" width="56" height="14" rx="4" fill="#2F62A8" fill-opacity=".18" stroke="#2F62A8"/><text x="112" y="179.0" text-anchor="end" font-size="15" font-weight="700" fill="#2F62A8">C7</text><rect x="120" y="187" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="199.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T1</text><rect x="120" y="208" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="220.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T2</text><rect x="120" y="229" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="241.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T3</text><rect x="120" y="250" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="262.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T4</text><rect x="120" y="271" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="283.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T5</text><rect x="120" y="292" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="304.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T6</text><rect x="120" y="313" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="325.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T7</text><rect x="120" y="334" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="346.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T8</text><rect x="120" y="355" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="367.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T9</text><rect x="120" y="376" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="388.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T10</text><rect x="120" y="397" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="409.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T11</text><rect x="120" y="418" width="56" height="16" rx="4" fill="#A8436A" fill-opacity=".18" stroke="#A8436A"/><text x="112" y="430.0" text-anchor="end" font-size="15" font-weight="700" fill="#A8436A">T12</text><rect x="120" y="439" width="56" height="22" rx="4" fill="#2A7655" fill-opacity=".18" stroke="#2A7655"/><text x="112" y="454.0" text-anchor="end" font-size="15" font-weight="700" fill="#2A7655">L1</text><rect x="120" y="467" width="56" height="22" rx="4" fill="#2A7655" fill-opacity=".18" stroke="#2A7655"/><text x="112" y="482.0" text-anchor="end" font-size="15" font-weight="700" fill="#2A7655">L2</text><rect x="120" y="495" width="56" height="22" rx="4" fill="#2A7655" fill-opacity=".18" stroke="#2A7655"/><text x="112" y="510.0" text-anchor="end" font-size="15" font-weight="700" fill="#2A7655">L3</text><rect x="120" y="523" width="56" height="22" rx="4" fill="#2A7655" fill-opacity=".18" stroke="#2A7655"/><text x="112" y="538.0" text-anchor="end" font-size="15" font-weight="700" fill="#2A7655">L4</text><rect x="120" y="551" width="56" height="22" rx="4" fill="#2A7655" fill-opacity=".18" stroke="#2A7655"/><text x="112" y="566.0" text-anchor="end" font-size="15" font-weight="700" fill="#2A7655">L5</text><path d="M120,579 L176,579 L160,649 L134,649 Z" fill="#B0701F" fill-opacity=".18" stroke="#B0701F"/><text x="112" y="609" text-anchor="end" font-size="15" font-weight="700" fill="#B0701F">Sacrum</text><rect x="186" y="46" width="20" height="573" rx="8" fill="#f4f4f4" stroke="#ddd"/><path d="M196,46 L196,452.0 Q196,466.0 195,470.0" stroke="#D9A10F" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M196,48 L266,48" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="48" r="2.5" fill="#2F62A8"/><text x="274" y="52" direction="rtl" text-anchor="end" font-size="15" fill="#2F62A8" font-weight="700">C1: בין הגולגולת ל-C1</text><path d="M196,70.5 L266,70.5" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="70.5" r="2.5" fill="#2F62A8"/><path d="M196,89.5 L266,89.5" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="89.5" r="2.5" fill="#2F62A8"/><path d="M196,108.5 L266,108.5" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="108.5" r="2.5" fill="#2F62A8"/><path d="M196,127.5 L266,127.5" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="127.5" r="2.5" fill="#2F62A8"/><path d="M196,146.5 L266,146.5" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="146.5" r="2.5" fill="#2F62A8"/><path d="M196,165.5 L266,165.5" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="165.5" r="2.5" fill="#2F62A8"/><text x="274" y="169.5" direction="rtl" text-anchor="end" font-size="15" fill="#2F62A8" font-weight="500">C7: מעל חוליה C7</text><path d="M196,184.5 L266,184.5" stroke="#2F62A8" stroke-width="2" fill="none"/><circle cx="266" cy="184.5" r="2.5" fill="#2F62A8"/><text x="274" y="188.5" direction="rtl" text-anchor="end" font-size="15" fill="#2F62A8" font-weight="700">C8: בין C7 ל-T1</text><path d="M196,205.5 L266,205.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="205.5" r="2.5" fill="#A8436A"/><text x="274" y="209.5" direction="rtl" text-anchor="end" font-size="15" fill="#A8436A" font-weight="500">T1: מתחת לחוליה T1</text><path d="M196,226.5 L266,226.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="226.5" r="2.5" fill="#A8436A"/><text x="274" y="230.5" direction="rtl" text-anchor="end" font-size="15" fill="#A8436A" font-weight="500">T2: בין T2 ל-T3</text><path d="M196,247.5 L266,247.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="247.5" r="2.5" fill="#A8436A"/><path d="M196,268.5 L266,268.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="268.5" r="2.5" fill="#A8436A"/><path d="M196,289.5 L266,289.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="289.5" r="2.5" fill="#A8436A"/><path d="M196,310.5 L266,310.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="310.5" r="2.5" fill="#A8436A"/><path d="M196,331.5 L266,331.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="331.5" r="2.5" fill="#A8436A"/><path d="M196,352.5 L266,352.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="352.5" r="2.5" fill="#A8436A"/><path d="M196,373.5 L266,373.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="373.5" r="2.5" fill="#A8436A"/><path d="M196,394.5 L266,394.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="394.5" r="2.5" fill="#A8436A"/><path d="M196,415.5 L266,415.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="415.5" r="2.5" fill="#A8436A"/><path d="M196,436.5 L266,436.5" stroke="#A8436A" stroke-width="2" fill="none"/><circle cx="266" cy="436.5" r="2.5" fill="#A8436A"/><text x="274" y="440.5" direction="rtl" text-anchor="end" font-size="15" fill="#A8436A" font-weight="500">T12: מתחת ל-T12</text><path d="M195,468.0 L197.2,457.5 L208,463.5 L266,463.5" stroke="#2A7655" stroke-width="1.6" fill="none"/><circle cx="266" cy="463.5" r="2.5" fill="#2A7655"/><text x="274" y="467.5" direction="rtl" text-anchor="end" font-size="15" fill="#2A7655" font-weight="500">L1</text><path d="M195,468.0 L198.4,485.5 L208,491.5 L266,491.5" stroke="#2A7655" stroke-width="1.6" fill="none"/><circle cx="266" cy="491.5" r="2.5" fill="#2A7655"/><path d="M195,468.0 L199.6,513.5 L208,519.5 L266,519.5" stroke="#2A7655" stroke-width="1.6" fill="none"/><circle cx="266" cy="519.5" r="2.5" fill="#2A7655"/><path d="M195,468.0 L200.8,541.5 L208,547.5 L266,547.5" stroke="#2A7655" stroke-width="1.6" fill="none"/><circle cx="266" cy="547.5" r="2.5" fill="#2A7655"/><path d="M195,468.0 L202.0,569.5 L208,575.5 L266,575.5" stroke="#2A7655" stroke-width="1.6" fill="none"/><circle cx="266" cy="575.5" r="2.5" fill="#2A7655"/><text x="274" y="579.5" direction="rtl" text-anchor="end" font-size="15" fill="#2A7655" font-weight="500">L5</text><path d="M195,468.0 L198,587 L256,591" stroke="#B0701F" stroke-width="1.4" fill="none"/><path d="M195,468.0 L199,601 L256,605" stroke="#B0701F" stroke-width="1.4" fill="none"/><path d="M195,468.0 L200,615 L256,619" stroke="#B0701F" stroke-width="1.4" fill="none"/><path d="M195,468.0 L201,629 L256,633" stroke="#B0701F" stroke-width="1.4" fill="none"/><text x="274" y="609" direction="rtl" text-anchor="end" font-size="15" fill="#B0701F">עצבי ה-Sacrum</text><path d="M188,466.0 L62,466.0" stroke="#555" stroke-dasharray="3 3"/><text x="58" y="462.0" text-anchor="end" font-size="15" font-weight="700" fill="#333">Conus medullaris</text><text x="58" y="477.0" direction="rtl" text-anchor="start" font-size="13" fill="#555">כאן נגמר חוט השדרה (L1–L2)</text><path d="M190,534.0 L62,564.0" stroke="#555" stroke-dasharray="3 3"/><text x="58" y="562.0" text-anchor="end" font-size="15" font-weight="700" fill="#333">Cauda equina</text><text x="58" y="577.0" direction="rtl" text-anchor="start" font-size="13" fill="#555">"זנב הסוס": שורשי העצבים</text></svg><p class="hint" style="margin:6px 0 0;text-align:center">עמוד השדרה במבט מהצד. כל קו צבעוני = עצב שיוצא מחוט השדרה (בכל צד יש עצב כזה).</p></div>
      <div class="cordtxt">
        <div class="cstep"><span class="cn">1</span><div><b>עמוד השדרה מגן על חוט השדרה ועל העצבים</b><br>חוט השדרה עובר בתוך התעלה, עטוף ברקמת חיבור, והחוליות מקיפות אותו מכל הכיוונים (שקופית 36).</div></div>
        <div class="cstep"><span class="cn">2</span><div><b>31 זוגות של עצבים</b><br>חוט השדרה מחובר לשאר הגוף דרך <b>עצבים פריפריים</b> (העצבים הספינליים) שיוצאים <b>מבין החוליות</b>. יש 31 זוגות: עצב אחד לכל צד, ימין ושמאל.</div></div>
        <div class="cstep"><span class="cn">3</span><div><b>כל עצב הוא "מעורב", חוץ מ-C1</b><br>עצב ספינלי מעביר <b>גם תחושה וגם הוראות תנועה</b> לשרירים (Mixed nerve). <b>C1 הוא החריג: הוא מוטורי בלבד</b> (לתנועה). <span class="src l">הערת המרצה</span> אצל C1 השורש שמביא תחושה (Dorsal root) קטן מאוד ולפעמים חסר, ולכן הוא "בעיקר מוטורי".</div></div>
        <div class="cstep"><span class="cn">4</span><div><b>איפה נגמר חוט השדרה?</b><br>לא בסוף עמוד השדרה! הוא נגמר בגובה <b>L1–L2</b>, בקצה מחודד שנקרא <b>Conus medullaris</b>. מתחתיו ממשיכים למטה רק <b>שורשי העצבים</b>, ויחד הם נראים כמו זנב של סוס: <b>Cauda equina</b>.</div></div>
      </div>
    </div>

    <h3 style="margin-top:8px">איפה יוצא כל עצב? הכלל בשלושה שלבים</h3>
    <div class="tablewrap"><table class="cmpT">
      <tr><th></th><th style="--rc:#2F62A8">C1–C7<span>צוואר</span></th><th style="--rc:#2F62A8">C8<span>החריג</span></th><th style="--rc:#A8436A">מ-T1 ומטה<span>גב, מותן, Sacrum</span></th></tr>
      <tr><td>יוצא</td><td><b>מעל</b> החוליה עם אותו מספר</td><td><b>בין C7 ל-T1</b></td><td><b>מתחת</b> לחוליה עם אותו מספר</td></tr>
      <tr><td>דוגמה</td><td>C1 יוצא בין הגולגולת ל-C1 <span class="src l">הערת המרצה</span><br>C5 יוצא בין C4 ל-C5</td><td>אין חוליה C8, אבל יש עצב C8</td><td>T2 יוצא בין T2 ל-T3<br>L4 יוצא בין L4 ל-L5</td></tr>
    </table></div>
    <div class="tip"><span class="k">למה 8 עצבים ורק 7 חוליות?</span><p>העצב הראשון (C1) יוצא <b>מעל</b> החוליה הראשונה, בין הגולגולת ל-C1. לכן בצוואר "נשאר" עצב אחד נוסף, <b>C8</b>, שיוצא מתחת ל-C7. מ-T1 והלאה הכיוון מתהפך, וכל עצב יוצא <b>מתחת</b> לחוליה שלו.</p></div>

    <h3 style="margin-top:8px">הדלת שדרכה יוצא העצב: Intervertebral foramen</h3>
    <div class="grid2">
      <div class="box"><b>מה זה?</b><span class="hint">בין כל זוג חוליות נוצר <b>מרווח בצד</b>, שנקרא <b>Intervertebral foramen</b> (הפתח הבין-חולייתי). יש <b>שניים</b>, אחד בכל צד. <span class="src g">גל</span> הוא נמצא בין ה-Pedicle של חוליה אחת ל-Pedicle של החוליה שמתחתיה.<br>דרך הפתח הזה <b>העצבים הספינליים יוצאים</b> מעמוד השדרה אל הגוף.</span></div>
      <div class="box" style="border-color:var(--hema)"><b>כשהפתח קטן: לחץ על העצב</b><span class="hint">אם הדיסק <b>מאבד מהגובה שלו</b> (בגלל שינויים ניווניים של הגיל או בגלל מחלה), החוליות מתקרבות, הצורה של הפתח משתנה והוא <b>נעשה צר</b>. אז הוא יכול <b>ללחוץ על העצב</b> שיוצא דרכו.<br>גם <b>פריצת דיסק לאחור ולצד</b> (posterolateral) לוחצת על עצב כזה, ופריצה ישר לאחור לוחצת על חוט השדרה עצמו.</span></div>
    </div>
    <h3 style="margin-top:8px">מצבים קליניים</h3>
    <div class="box" style="border-color:var(--hema)"><b>Spina bifida ואפידורל <span class="src s">סיכום</span></b><span class="hint"><b>Spina bifida:</b> הלמינות לא מתאחדות, נשאר רווח בקשת, וחוט השדרה יוצא החוצה. קשור למחסור בחומצה פולית, ולכן נשים לוקחות תוסף לפני הריון.<br><b>זריקת אפידורל:</b> מזריקים חומר מרדים לתעלת השדרה כדי לאלחש אזור מסוים (למשל בלידה).</span></div>
  </div>
  <div class="panel">
    <h3>3 חורים, לא להתבלבל</h3>
    <div class="grid3">
      <div class="box"><b>Vertebral foramen</b><span class="hint">החור שבאמצע כל חוליה. יחד הם יוצרים את התעלה של חוט השדרה.</span></div>
      <div class="box"><b>Intervertebral foramen</b><span class="hint">הרווח <b>בין</b> 2 חוליות. משם יוצאים העצבים.</span></div>
      <div class="box"><b>Transverse foramen</b><span class="hint">חור בזיז הצידי. <b>רק בחוליות הצוואר</b>.</span></div>
    </div>
  </div>

  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="spine"></div></div>
  <div class="nextprev" data-np="spine"></div>
`;
