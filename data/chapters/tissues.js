/* Text of the page #tissues. Filled into <section id="v-tissues"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_tissues=`
  <div class="head">
    <span class="eyebrow">יחידה 2 · פרק 6</span>
    <h2>ארבע הרקמות מתחת למיקרוסקופ</h2>
    <p class="lede">יש בגוף רק ארבעה סוגי רקמות. כדי להבדיל ביניהן, שואלים ארבע שאלות: אילו תאים יש בה? כמה <b>חומר בין-תאי</b> יש בה? מה התפקיד? ומה מיוחד בה?</p>
  </div>
  <div class="panel">
    <div class="flw"><div class="flw-r flw-step"><span class="flw-lab">4 שאלות לכל רקמה</span><span class="flw-s">1. אילו תאים?</span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s">2. כמה חומר בין-תאי?</span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s">3. מה התפקיד?</span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s">4. מה מיוחד בה?</span></div></div>
    <div class="tip"><span class="k">מושג מפתח</span><p><b>חומר בין-תאי / חוץ-תאי</b> (<span class="en">Extracellular matrix, ECM</span>) = כל מה שנמצא <b>בין</b> התאים. הכמות וההרכב שלו משתנים מרקמה לרקמה, וזה מה שהכי עוזר להבדיל ביניהן.</p></div>
    <div class="btns"><button class="btn" id="ecmBtn">הדגישי בצהוב את החומר הבין-תאי</button></div>
    <div class="grid4" id="scopes">
      <div class="scope"><svg id="scEpi" viewBox="0 0 200 200"></svg><b>אפיתל <span class="en">Epithelial</span></b><span class="hint">תאים צמודים, כמעט אין חומר בין-תאי</span></div>
      <div class="scope"><svg id="scCt" viewBox="0 0 200 200"></svg><b>חיבור <span class="en">Connective</span></b><span class="hint">מעט תאים, הרבה חומר בין-תאי וסיבים</span></div>
      <div class="scope"><svg id="scMu" viewBox="0 0 200 200"></svg><b>שריר <span class="en">Muscle</span></b><span class="hint">סיבים ארוכים שמתכווצים</span></div>
      <div class="scope"><svg id="scNe" viewBox="0 0 200 200"></svg><b>עצב <span class="en">Nervous</span></b><span class="hint">נוירונים עם שלוחות ארוכות</span></div>
    </div>
    <p class="hint">הציורים סכמטיים, בצבעים של צביעת <span class="gl" data-g="he">H&amp;E</span> שמשתמשים בה במעבדה: גרעינים סגולים, <span class="gl" data-g="cyto">ציטופלסמה</span> וסיבים ורודים.</p>
  </div>
  <div class="panel">
    <h3>טבלת השוואה</h3>
    <div class="tablewrap"><table>
      <tr><th>רקמה</th><th>תאים</th><th>חומר בין-תאי</th><th>תפקיד עיקרי</th><th>דוגמה</th></tr>
      <tr><td>אפיתל</td><td>תאי אפיתל צפופים מאוד, בשכבה אחת או יותר</td><td>מועט ביותר</td><td>ציפוי והגנה, ספיגה, הפרשה, חישה</td><td>העור, דופן המעי</td></tr>
      <tr><td>חיבור</td><td>כמה סוגי תאים, מעטים ורחוקים זה מזה</td><td>הרבה. מוצק, נוזלי או צמיגי, והתאים עצמם הפרישו אותו</td><td>מחבר, תומך, מעביר, מגן</td><td>גיד, עצם, דם</td></tr>
      <tr><td>שריר</td><td>תאי שריר ארוכים (סיבי שריר)</td><td>מעט</td><td>כיווץ ותנועה</td><td>שריר הזרוע, הלב, הקיבה</td></tr>
      <tr><td>עצב</td><td>נוירונים (ותאי תמך)</td><td>מעט</td><td>העברת מידע באותות חשמליים</td><td>מוח, חוט שדרה, עצבים</td></tr>
    </table></div>
  </div>
  <div class="panel">
    <h3>אפיתל מול רקמת חיבור: מה החומר הבין-תאי משנה <span class="new">חדש</span></h3>
    <div class="tablewrap"><table>
      <tr><th>מאפיין</th><th>אפיתל</th><th>רקמת חיבור</th></tr>
      <tr><td>צפיפות התאים</td><td>צפופים מאוד</td><td>מעט תאים, מפוזרים</td></tr>
      <tr><td>חומר בין-תאי</td><td>מועט ביותר, כמעט אין</td><td>רב: מוצק, נוזלי או נוזלי למחצה, שהתאים עצמם הפרישו</td></tr>
      <tr><td>מקור ההזנה</td><td><span class="gl" data-g="diff">דיפוזיה</span> מרקמת החיבור שמתחת ל<span class="gl" data-g="bm">קרום הבסיס</span></td><td>כלי דם עוברים בה (בעיקר ברקמה הרפה)</td></tr>
    </table></div>
    <div class="tip"><span class="k">שאלת חשיבה</span><p>פצע שטחי שלא מדמם נשאר באפיתל. פצע <b>שמדמם</b> כבר הגיע לרקמת החיבור – כי באפיתל עצמו אין כלי דם.</p></div>
  </div>
  <div class="panel">
    <h3>ממה בנוי החומר החוץ-תאי? <span class="new">חדש</span></h3>
    <div class="grid3">
      <div class="box"><b><span class="gl" data-g="glyco">גליקופרוטאינים</span> <span class="en">Glycoproteins</span></b><span class="hint">חלבון + שרשראות סוכר <b>קצרות ומסועפות</b>. רוב המסה – חלבון. עוזרים לתאים להיצמד, מארגנים את המטריצה ו<span class="gl" data-g="signal">מעבירים אותות</span>. דוגמאות: <span class="en">fibronectin, laminin</span>.</span></div>
      <div class="box"><b><span class="gl" data-g="proteo">פרוטאוגליקנים</span> <span class="en">Proteoglycans</span></b><span class="hint">חלבון ליבה + שרשראות סוכר <b>ארוכות ולא מסועפות</b> (<span class="en"><span class="gl" data-g="gags">GAGs</span></span>). <span class="gl" data-g="charge">מטען שלילי</span> חזק, ולכן <b>סופגים מים</b>: לחות ועמידות בלחץ. דוגמאות: <span class="en">aggrecan, decorin, perlecan</span>.</span></div>
      <div class="box"><b>חומצה היאלורונית <span class="en">Hyaluronan</span></b><span class="hint">היא <span class="en">GAG</span>, אבל לא מחוברת לחלבון ליבה – ולכן <b>אינה</b> פרוטאוגליקן.</span></div>
    </div>
    <p class="hint"><b>תפקידי ה-ECM:</b> היצמדות תאים · שמירה על לחות הרקמה · עמידות בפני לחץ · ארגון מבנה המטריצה · העברת אותות.</p>
  </div>
  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="tissues"></div></div>
  <div class="nextprev" data-np="tissues"></div>
`;
