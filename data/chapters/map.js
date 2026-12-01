/* Text of the page #map. Filled into <section id="v-map"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_map=`
  <div class="head">
    <span class="eyebrow">התמונה הגדולה · פרק ★</span>
    <h2>המפה: איך הכול מתחבר</h2>
    <p class="lede">כל מה שלמדנו עד עכשיו הוא בעצם סיפור אחד: <b>תאים</b> מייצרים <b>חומר בין-תאי</b>, ביחד הם בונים <b>רקמות</b>, רקמות בונות <b>מבנים</b> כמו עצם ושריר, מבנים בונים <b>מערכות</b>, ומערכות עושות <b>תנועה</b>. בפרק הזה רואים את כל השרשרת במקום אחד.</p>
  </div>

  <div class="panel">
    <h3>מפת הבנייה <span class="hint">לחצי על מושג כדי לראות ממה הוא בנוי ומה הוא בונה</span></h3>
    <div class="legend"><span><i style="background:var(--ecto)"></i>בנוי מ… (נכנס)</span><span><i style="background:var(--eosin)"></i>בונה / משתתף ב… (יוצא)</span></div>
    <div class="mapwrap"><svg class="fig" id="cmap" viewBox="0 0 1000 620" role="group" aria-label="מפת מושגים"></svg></div>
    <div class="box" id="cmapOut"></div>
  </div>

  <div class="panel">
    <h3>סיפור אחד: בעיטה בכדור <span class="hint">כל הקורס בתנועה אחת</span></h3>
    <p class="hint">עברי שלב אחרי שלב. בכל שלב כתוב איפה זה בקורס, עם קישור לפרק.</p>
    <div class="story" id="story"></div>
  </div>

  <div class="panel">
    <h3>שרשראות "למה" <span class="hint">כל חוליה מסבירה את הבאה</span></h3>
    <p class="hint">במקום לשנן עובדות בודדות, כדאי לזכור את הסיבה. ככה מבינים את העובדה גם כשהשאלה מנוסחת אחרת.</p>
    <div id="chains" style="display:flex;flex-direction:column;gap:12px"></div>
  </div>

  <div class="panel">
    <h3>העיקרון שחוזר בכל הקורס: המבנה מתאים לתפקיד</h3>
    <p class="hint">אם זוכרים מה תפקיד המבנה, אפשר לנחש איך הוא בנוי, וגם הפוך.</p>
    <div class="tablewrap"><table>
      <tr><th>מבנה</th><th>איך הוא בנוי</th><th>למה (התפקיד)</th><th>פרק</th></tr>
      <tr><td>נאדיות הריאה</td><td>אפיתל קשקשי <b>חד-שכבתי</b>, דק מאוד</td><td>מעבר מהיר של גזים</td><td><a href="#epithelium">7</a></td></tr>
      <tr><td>העור, הפה</td><td>אפיתל קשקשי <b>רב-שכבתי</b></td><td>הגנה מחיכוך: השכבה העליונה נשחקת ומתחלפת</td><td><a href="#epithelium">7</a></td></tr>
      <tr><td>גיד</td><td>סיבי קולגן <b>מקבילים</b> (צפופה סדירה)</td><td>הכוח מגיע מכיוון אחד, מהשריר אל העצם</td><td><a href="#connective">8</a></td></tr>
      <tr><td>עטיפות (periosteum, fascia)</td><td>סיבים <b>בכל הכיוונים</b> (צפופה לא סדירה)</td><td>עמידות מכמה כיוונים</td><td><a href="#connective">8</a></td></tr>
      <tr><td>דם</td><td><b>אין סיבים</b></td><td>הדם צריך לזרום חלק</td><td><a href="#connective">8</a></td></tr>
      <tr><td>עצם קומפקטית</td><td>מתפתחת <b>בכיוון העומס</b> שהיא מקבלת</td><td>לעמוד בכוחות שפועלים עליה</td><td><a href="#bone">11</a></td></tr>
      <tr><td>קצות העצמות במפרק</td><td>סחוס <b>היאליני</b> חלק ומבריק</td><td>להקטין חיכוך בין עצמות</td><td><a href="#cartilage">12</a></td></tr>
      <tr><td>האוזן החיצונית</td><td>סחוס <b>אלסטי</b></td><td>להתכופף ולחזור לצורה</td><td><a href="#cartilage">12</a></td></tr>
      <tr><td>דיסקים, מניסקוס</td><td>סחוס <b>פיברוטי</b>, הרבה קולגן</td><td>לעמוד בלחץ ובמתיחה</td><td><a href="#cartilage">12</a></td></tr>
      <tr><td>שריר חלק בדופן המעי</td><td>תאים מסודרים <b>בטבעת</b></td><td>כשמתכווץ, הנפח קטן והלחץ בפנים עולה, והתוכן נדחף</td><td><a href="#muscsys">13</a></td></tr>
      <tr><td>שריר הלב</td><td>תאים מחוברים ב-<span class="en">intercalated discs</span></td><td>להתכווץ יחד, כיחידה אחת</td><td><a href="#muscsys">13</a></td></tr>
    </table></div>
  </div>

  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="map"></div></div>
  <div class="nextprev" data-np="map"></div>
`;
