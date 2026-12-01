/* Text of the page #connective. Filled into <section id="v-connective"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_connective=`
  <div class="head">
    <span class="eyebrow">יחידה 2 · פרק 8</span>
    <h2>רקמת חיבור: המשפחה הכי גדולה</h2>
    <p class="lede">ההגדרה מההרצאה: רקמה שיש בה כמה סוגי תאים, <b>שקועים בהרבה חומר בין-תאי שהם עצמם הפרישו</b>. ההבדלים בין סוגי רקמת החיבור הם בעיקר בחומר הזה: האם הוא מוצק, נוזלי או צמיגי, וכמה סיבים יש בו.</p>
  </div>

  <div class="panel">
    <h3>ארבעת התפקידים</h3>
    <div class="grid4">
      <div class="box"><b>מחבר <span class="en">Connects</span></b><span class="hint">בין רקמות ואיברים</span></div>
      <div class="box"><b>תומך <span class="en">Supports</span></b><span class="hint">נגד כוח הכובד (עצם, סחוס)</span></div>
      <div class="box"><b>מעביר <span class="en">Transports</span></b><span class="hint">חומרים ממקום למקום (דם)</span></div>
      <div class="box"><b>מגן <span class="en">Defends</span></b><span class="hint">כמו הסחוס באף, ותאי מערכת החיסון</span></div>
    </div>
  </div>

  <div class="panel">
    <h3>התאים ברקמת חיבור <span class="new">חדש</span></h3>
    <div class="tablewrap"><table>
      <tr><th>תא</th><th>מה הוא עושה</th></tr>
      <tr><td><span class="en"><span class="gl" data-g="fibro">Fibroblast</span></span></td><td>"מייצר סיבים": מייצר קולגן, סיבים אלסטיים ו<span class="gl" data-g="ground">חומר יסוד</span>. התא העיקרי של רקמת החיבור האמיתית.</td></tr>
      <tr><td><span class="en">Macrophage</span></td><td>"בולע" חיידקים ושאריות (<span class="gl" data-g="phago">פגוציטוזה</span>) – מערכת החיסון.</td></tr>
      <tr><td><span class="en">Mast cell</span> – תא פיטום</td><td>משחרר <span class="gl" data-g="hista">היסטמין והפרין</span>: דלקת ואלרגיה.</td></tr>
      <tr><td><span class="en">Plasma cell</span></td><td>מייצר <span class="gl" data-g="antib">נוגדנים</span>.</td></tr>
      <tr><td><span class="en">Lymphocyte</span></td><td>תא דם לבן של מערכת החיסון.</td></tr>
      <tr><td><span class="en">Adipocyte</span></td><td>תא שומן – אוגר שומן.</td></tr>
    </table></div>
    <p class="hint">החומר הבין-תאי בנוי מ<b>סיבים</b> (קולגן, אלסטין, רטיקולין) ומ<b>חומר יסוד</b> (<span class="en">ground substance</span>): <span class="en">GAGs</span> כמו חומצה היאלורונית, פרוטאוגליקנים, גליקופרוטאינים ונוזל רקמה.</p>
  </div>

  <div class="panel">
    <h3>שני סוגי הסיבים <span class="hint">משכי בפס וראי מה קורה</span></h3>
    <div class="split">
      <div class="figbox"><svg class="fig" id="fibers" viewBox="0 0 400 200" aria-label="סיב קולגן וסיב אלסטין במתיחה"></svg>
        <label class="label-line" for="pull"><span>כוח המתיחה</span><span id="pullLbl">0%</span></label>
        <input type="range" class="slider" id="pull" min="0" max="100" value="0">
        <div class="btns"><button class="btn" id="release">שחררי</button></div>
      </div>
      <div class="grid2" style="grid-template-columns:1fr">
        <div class="box" style="border-color:var(--fib-c)"><b>קולגן <span class="en">Collagen</span></b><span class="hint">החלבון הנפוץ בגוף (כ-30% מכל החלבונים). סיב בודד שקוף, אגד נראה לבן. <b>כמעט לא נמתח</b>, ונותן לרקמה חוזק מול מתיחה. עם הגיל הקולגן בעור נחלש, ולכן נוצרים קמטים.</span></div>
        <div class="box" style="border-color:var(--fib-e)"><b>אלסטין <span class="en">Elastin</span></b><span class="hint">סיבים צהובים, דקים מהקולגן. במנוחה הם מקופלים כמו כדור צמר. <b>נמתחים וחוזרים לאורך המקורי</b>. נמצאים במקומות שצריכים גמישות: עורקים גדולים, <span class="gl" data-g="bronch">סימפונות</span>.</span></div>
        <div class="box"><b>רטיקולין <span class="en">Reticulin</span></b><span class="hint">סיבים דקים שיוצרים רשת עדינה, בעיקר <span class="gl" data-g="spleen">בטחול</span> ובאיברי הלימפה. יש מעט ממנו בגוף.</span></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <h3>הסיווג של רקמות החיבור <span class="hint">בחרי טבלה או עץ, ולחצי על כל רקמה לתעודת הזהות שלה</span></h3>
    <p style="margin:0 0 10px;line-height:1.7">קוראים את הטבלה מימין לשמאל, מהכללי לפרטי: <b>משפחה</b> ← <b>קבוצה</b> ← <b>סוג</b> ← <b>דוגמאות</b>.<br>הסדר לזכירה: <span class="ctf f1">1. אמיתית</span> (רפה, ואז צפופה) ← <span class="ctf f2">2. תומכת</span> (סחוס, ואז עצם) ← <span class="ctf f3">3. נוזלית</span> (דם, ואז לימפה).</p>
    <div class="btns vtog" style="margin:0 0 10px"><button class="btn" data-v="t">תצוגת טבלה</button><button class="btn" data-v="r">תצוגת עץ משפחה</button></div>
    <div class="tablewrap" id="treeTW"><table class="ctab" id="tree"></table></div>
    <div class="orgwrap" id="treeV" hidden><p class="hint orghint">בטלפון: גללי הצידה כדי לראות את כל העץ.</p><div class="org" id="treeOrg"></div></div>
    <div class="box" id="treeOut" style="margin-top:10px"></div>
    <div class="tip"><span class="k">גיד או רצועה?</span><p><b>גיד</b> (<span class="en">Tendon</span>) מחבר <b>שריר לעצם</b>. 100% קולגן, ולכן חזק מאוד ולא נמתח.<br><b>רצועה</b> (<span class="en">Ligament</span>) מחברת <b>עצם לעצם</b>. 95% קולגן ו-5% אלסטין, ולכן נמתחת קצת.<br>טריק: <b>ר</b>צועה = <b>ר</b>ק עצמות.</p></div>
  </div>

  <div class="panel">
    <h3>עצם וסחוס: רקמת החיבור התומכת <span class="new">חדש</span></h3>
    <div class="grid2">
      <div class="box"><b>עצם <span class="en">Bone</span></b><span class="hint">
        <b>חומר בין-תאי קשיח</b> משני חלקים: <b>אורגני</b> – סיבי קולגן (<span class="en"><span class="gl" data-g="type1">type I</span></span>), שנותנים גמישות ובלימת זעזועים; <b>אנאורגני</b> – מינרלים, סידן ופוספט (<span class="en"><span class="gl" data-g="hydroxy">hydroxyapatite</span></span>), שנדבקים על הקולגן ונותנים <b>קשיחות</b>.<br>
        <b>יש בה הרבה כלי דם.</b><br>
        <span class="en">Osteoblast</span> בונה (B = Build) · <span class="en">Osteocyte</span> תא בוגר שמתחזק את העצם · <span class="en">Osteoclast</span> מפרק (C = Crush).<br>
        <span class="pill">מהסיכום של גל</span> שלושת סוגי התאים תמיד קיימים, אבל היחס משתנה: בגיל צעיר בולטים ה-<span class="en">blasts</span>, בבגרות יש איזון, ואחרי גיל 40 בולטים ה-<span class="en">clasts</span>. יש שני סוגי עצם: <b>קומפקטית</b> (דחוסה, בנויה מאוסטאונים שבמרכזם תעלת הברס) ו<b>ספוגית</b>.</span></div>
      <div class="box"><b>סחוס <span class="en">Cartilage</span></b><span class="hint">
        תאים: <span class="en">chondrocytes</span>, בגומות (<span class="en"><span class="gl" data-g="lacunae">lacunae</span></span>).<br>
        <b>ECM:</b> קולגן <span class="en">type II</span> + פרוטאוגליקנים (<span class="en">aggrecan</span>) + חומצה היאלורונית.<br>
        <b>אין בו כלי דם</b> – ניזון ב<span class="gl" data-g="diff">דיפוזיה</span>. <b>רקמת החיבור היחידה בלי אספקת דם.</b><br>
        יושב בין עצמות ומאפשר להן לזוז.</span></div>
    </div>
    <div class="tablewrap"><table>
      <tr><th>סוג סחוס</th><th>מה מיוחד</th><th>איפה</th></tr>
      <tr><td>היאליני <span class="en">Hyaline</span></td><td>חלק ושקוף, לא רואים סיבים</td><td>קצות העצמות במפרק, קנה הנשימה, <span class="gl" data-g="larynx">הלרינקס</span>, <b>מחיצת האף</b>, סחוסי הצלעות</td></tr>
      <tr><td>אלסטי <span class="en">Elastic</span></td><td>הרבה אלסטין, חוזר לצורתו</td><td><b>האוזן החיצונית</b>, <b><span class="gl" data-g="epiglot">האפיגלוטיס</span></b>, <span class="gl" data-g="eust">חצוצרת השמע</span></td></tr>
      <tr><td>פיברוטי <span class="en">Fibrocartilage</span></td><td>הרבה קולגן, הכי עמיד</td><td><b>דיסקים בין-חולייתיים</b>, <span class="gl" data-g="menisc">המניסקוס</span> בברך, <span class="en"><span class="gl" data-g="symph">Symphysis pubis</span></span></td></tr>
    </table></div>
    <p class="hint">הרחבה מלאה ביחידה 3: <a href="#bone">פרק 11 עצם</a> · <a href="#cartilage">פרק 12 סחוס</a></p>
    <div class="tip warn"><span class="k">שאלת מבחן</span><p>מחיצת האף = <b>היאליני</b> (ולכן היא התשובה ל"איפה <u>אין</u> סחוס פיברוטי"). האפיגלוטיס = <b>אלסטי</b> (ולכן הוא התשובה ל"איפה <u>אין</u> סחוס היאליני"). <span class="en">Hydroxyapatite</span> נמצא רק ב<b>עצם</b>.</p></div>
  </div>

  <div class="panel">
    <h3>דם ולימפה: למה הם רקמת חיבור? <span class="new">חדש</span></h3>
    <p class="prose">ההגדרה של רקמת חיבור היא <b>תאים השקועים בהרבה חומר בין-תאי</b> – לא נוכחות של סיבים. בדם התאים (אדומים, לבנים וטסיות לקרישה) שקועים ב<span class="gl" data-g="plasma">פלסמה</span>. <b>אין בו סיבים, כי כל סיב היה מפריע לזרימה.</b></p>
    <p class="prose">מערכת הלימפה עובדת <b>במקביל למערכת הדם</b>. הלימפה נוצרת מהנוזל הבין-תאי וזהה לו בהרכבה, והמרכיב העיקרי שלה הוא מים. כשמערכת הלימפה לא מנקזת, הנוזל מצטבר ברקמה ונוצרת <b>בצקת</b>.</p>
  </div>

  <div class="panel">
    <h3>משחק מיון: לאיזה ענף זה שייך?</h3>
    <div class="out" id="sorter"></div>
  </div>
  <p class="vid">סרטונים מההרצאה: <a href="https://app.jove.com/embed/player?id=13972&access=13f8ea042a&t=1&s=1&fpv=1" target="_blank" rel="noopener">רקמת חיבור</a> · <a href="https://app.jove.com/embed/player?id=13975&access=a9b6c033da&t=1&s=1&fpv=1" target="_blank" rel="noopener">דם ולימפה</a> <span class="pill">JoVE · ייתכן שיידרש חיבור דרך האוניברסיטה</span></p>
  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="connective"></div></div>
  <div class="nextprev" data-np="connective"></div>
`;
