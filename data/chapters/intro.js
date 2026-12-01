/* Text of the page #intro. Filled into <section id="v-intro"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_intro=`
  <div class="head">
    <span class="eyebrow">יחידה 1 · פרק 1</span>
    <h2>מה זו אנטומיה, ואיך הגוף "מתוכנן"</h2>
    <p class="lede">אנטומיה היא תורת המבנה של הגוף. לפני שנכנסים לפרטים, שלוש שאלות: מי התחיל את זה, באילו דרכים לומדים את זה, ומהם ארבעת העקרונות שלפיהם בנוי כל גוף.</p>
  </div>

  <div class="panel">
    <h3>שלושה שמות שכדאי להכיר</h3>
    <div class="grid3">
      <div class="box"><span class="pill">130–200 לספירה</span><b>קלאודיוס גאלן <span class="en">Galen</span></b><span class="hint">רופא יווני-רומי. תיאר את הגוף בעיקר מניתוחי בעלי חיים, ולכן היו לו לא מעט טעויות. שלט בתחום כ-1,400 שנה.</span></div>
      <div class="box"><span class="pill">1514–1564</span><b>אנדראס וסאליוס <span class="en">Vesalius</span></b><span class="hint">ניתח גופות אדם בעצמו ותיקן את גאלן. נחשב לאבי האנטומיה המודרנית.</span></div>
      <div class="box"><span class="pill">המאה ה-19</span><b>ד"ר הנרי גריי <span class="en">Gray</span></b><span class="hint">כתב את ספר האנטומיה המפורסם "Gray's Anatomy". מת צעיר (מאבעבועות שחורות), והספר ממשיך להתעדכן עד היום.</span></div>
    </div>
  </div>

  <div class="panel">
    <h3>תחומי האנטומיה: באיזו "זכוכית מגדלת" מסתכלים?</h3>
    <div class="tablewrap"><table>
      <tr><th>תחום</th><th>במילים פשוטות</th><th>דוגמה</th></tr>
      <tr><td>אנטומיה גסה / מקרוסקופית <span class="en">Gross</span></td><td>מה שרואים בעין, בלי מיקרוסקופ. מרמת הרקמה ועד הגוף השלם.</td><td>הלב, עצם הירך</td></tr>
      <tr><td>אנטומיה מיקרוסקופית <span class="en">Histology</span></td><td>מה שרואים רק במיקרוסקופ. במצגת: <b><span class="gl" data-g="histo">היסטולוגיה</span></b> (רקמות) ו<b><span class="gl" data-g="cellanat">אנטומיה תאית</span></b> (תאים).</td><td>חוקרת בוחנת במיקרוסקופ את שכבות האפיתל של העור</td></tr>
      <tr><td>אנטומיה רדיולוגית <span class="en">Imaging</span></td><td>מסתכלים פנימה בלי לחתוך.</td><td><span class="en"><span class="gl" data-g="imaging">X-ray</span>, CT, 3-D CT, MRI, fMRI, PET</span>, <span class="gl" data-g="us">אולטרסאונד</span>. למשל: MRI לברך אחרי פציעה במשחק, אולטרסאונד לקרע בשריר</td></tr>
      <tr><td>אנטומיה טופוגרפית / של פני השטח <span class="en">Surface</span></td><td>מזהים מבנים פנימיים לפי מה שמרגישים ורואים מבחוץ.</td><td>למשש את <span class="gl" data-g="clav">עצם הבריח</span>, או את <span class="gl" data-g="tibia">הטיביה</span> כדי למצוא <span class="gl" data-g="landmark">נקודת ציון</span></td></tr>
      <tr><td>אנטומיה התפתחותית <span class="en">Embryology</span></td><td>איך הגוף נבנה אצל העובר: מ<span class="gl" data-g="fert">ההפריה</span> (ביצית + זרע) ועד הלידה.</td><td>שלוש שכבות העובר (בהמשך הפרק)</td></tr>
    </table></div>
    <div class="grid2">
      <div class="box"><b>אנטומיה אזורית</b><span class="hint">לומדים לפי "שכונות" בגוף: הראש, הצוואר, הבטן, הגפיים. בכל אזור רואים הכול: עצם, שריר, כלי דם, עצב.</span></div>
      <div class="box"><b>אנטומיה מערכתית</b><span class="hint">לומדים לפי "רשתות" שעוברות בכל הגוף: מערכת הדם, מערכת העיכול, מערכת העצבים.</span></div>
    </div>
    <div class="tablewrap supp"><table>
      <tr><th>קריטריון <span class="pill sup">חומר משלים · לא מחומרי הקורס (ממקורות היסטולוגיה)</span></th><th>אזורית <span class="en">Regional</span></th><th>מערכתית <span class="en">Systemic</span></th></tr>
      <tr><td>עיקרון</td><td>חלוקת הגוף לאזורים: ראש, צוואר, בית חזה, בטן, גפיים</td><td>חלוקת הגוף לפי מערכות: עצבים, דם, עיכול…</td></tr>
      <tr><td>מה לומדים יחד</td><td>את כל הרקמות והאיברים באותו אזור (בצוואר: שרירים, כלי דם, עצבים, קנה הנשימה)</td><td>את כל האיברים של מערכת אחת לאורך כל הגוף (למשל כלי הדם מהלב ועד קצות האצבעות)</td></tr>
      <tr><td>נקודת מבט</td><td>מרחבית: "מה נמצא ליד מה"</td><td>תפקודית: איך האיברים עובדים יחד</td></tr>
      <tr><td>שימוש קליני</td><td>ניתוח ובדיקה של אזור מסוים: עוברים שכבה אחרי שכבה באותו אזור</td><td>הבנה של מחלה או תפקוד של מערכת שלמה (<span class="gl" data-g="intmed">רפואה פנימית</span>, <span class="gl" data-g="physio">פיזיולוגיה</span>)</td></tr>
    </table></div>
    <div class="tip"><span class="k">מהתרגול</span><p>קורס שלומד את <b>כל המבנים בגפה התחתונה</b> = אנטומיה <b>אזורית</b>. קורס שלומד את <b>כל שרירי הגוף</b> = אנטומיה <b>מערכתית</b>.</p></div>
  </div>

  <div class="panel">
    <h3>ארבעת העקרונות של בניית הגוף</h3>
    <p class="hint">בהרצאה: <span class="en">Lamination · Segmentation · Cephalization · Symmetry</span>. הנה כל אחד עם ציור.</p>
    <div class="grid4">
      <div class="box"><svg class="fig" viewBox="0 0 160 90" aria-hidden="true"><rect x="10" y="14" width="140" height="18" rx="9" style="fill:var(--ecto)"/><rect x="10" y="36" width="140" height="18" rx="9" style="fill:var(--meso)"/><rect x="10" y="58" width="140" height="18" rx="9" style="fill:var(--endo)"/></svg><b>1. שכבות <span class="en">Lamination</span></b><span class="hint">כל הגוף מתפתח משלוש שכבות של העובר. פירוט מיד למטה.</span></div>
      <div class="box"><svg class="fig" viewBox="0 0 160 90" aria-hidden="true"><g style="fill:var(--hema-soft);stroke:var(--hema);stroke-width:2"><rect x="62" y="4" width="36" height="12" rx="4"/><rect x="62" y="21" width="36" height="12" rx="4"/><rect x="62" y="38" width="36" height="12" rx="4"/><rect x="62" y="55" width="36" height="12" rx="4"/><rect x="62" y="72" width="36" height="12" rx="4"/></g></svg><b>2. מקטעים <span class="en">Segmentation</span></b><span class="hint">הגוף בנוי מיחידות שחוזרות על עצמן. הדוגמה הכי ברורה: חוליות עמוד השדרה.</span></div>
      <div class="box"><svg class="fig" viewBox="0 0 160 90" aria-hidden="true"><path d="M20,45 Q60,22 110,40 Q140,45 150,45 Q140,47 110,52 Q60,70 20,45Z" style="fill:var(--body);stroke:var(--body-edge);stroke-width:2"/><circle cx="128" cy="42" r="4" style="fill:var(--eosin)"/><path d="M20,45 L6,34 L8,56 Z" style="fill:var(--body);stroke:var(--body-edge);stroke-width:2"/><text x="128" y="78" text-anchor="middle" class="svgen" style="font-size:11px">head</text></svg><b>3. כיווניות <span class="en">Cephalization</span></b><span class="hint">איברי החישה והמוח מתרכזים בקצה הקדמי של הגוף, בראש (<span class="en">Kephalē</span> = ראש ביוונית). כך נוצר כיוון: ראש וזנב.</span></div>
      <div class="box"><svg class="fig" viewBox="0 0 160 90" aria-hidden="true"><ellipse cx="80" cy="46" rx="30" ry="38" style="fill:var(--body);stroke:var(--body-edge);stroke-width:2"/><circle cx="68" cy="38" r="3.5" style="fill:var(--face)"/><circle cx="92" cy="38" r="3.5" style="fill:var(--face)"/><path d="M70,62 Q80,68 90,62" style="fill:none;stroke:var(--face);stroke-width:2"/><line x1="80" y1="2" x2="80" y2="88" style="stroke:var(--eosin);stroke-width:2;stroke-dasharray:4 3"/></svg><b>4. סימטריה <span class="en">Symmetry</span></b><span class="hint">קו דמיוני באמצע הגוף מחלק אותו לימין ולשמאל שדומים זה לזה (לא ב-100%: הלב, למשל, נוטה שמאלה).</span></div>
    </div>
    <div class="grid2">
      <div class="box supp"><b>למה הגוף בנוי במקטעים? <span class="pill sup">חומר משלים · לא מחומרי הקורס (ממקורות היסטולוגיה)</span></b><span class="hint">
        • <b>גמישות ותנועה</b>: אם עמוד השדרה היה עצם אחת, לא היה אפשר להתכופף. כל חוליה זזה קצת, ויחד מתקבלת תנועה גדולה.<br>
        • <b>גיבוי</b>: פגיעה במקטע אחד לא משביתה את כל השאר.<br>
        • <b>מהעובר</b>: בעובר נוצרים "בלוקים" שחוזרים על עצמם, ה<b><span class="gl" data-g="somites">סומיטים</span></b> (<span class="en">somites</span>), ומהם מתפתחים החוליות, הצלעות, שרירי השלד ודרמיס הגב.</span></div>
      <div class="box supp"><b>למה דווקא בראש? <span class="pill sup">חומר משלים · לא מחומרי הקורס (ממקורות היסטולוגיה)</span></b><span class="hint">כשגוף נע קדימה, החלק הראשון שפוגש את העולם הוא הקצה הקדמי, הראש. לכן מרוכזים שם המוח ואיברי החישה. <span class="en">Cephal</span> = ראש · <span class="en">Caudal</span> = זנב.</span></div>
    </div>
    <div class="tip fix supp"><span class="k">תיקון</span><p><span class="pill sup">חומר משלים · לא מחומרי הקורס</span> בסיכום כתוב שבכיווניות איברי החישה מתרכזים "בחלק הפנימי" של הגוף. הכוונה לחלק <b>הקדמי</b>, הראש.</p></div>
  </div>

  <div class="panel">
    <h3>שלוש שכבות העובר <span class="en">Lamination</span> <span class="hint">לחצי על שכבה</span></h3>
    <div class="split">
      <div class="figbox"><svg class="fig" id="germ" viewBox="0 0 320 210" role="group" aria-label="הדיסק התלת-שכבתי"></svg></div>
      <div class="gl-out" id="germOut"></div>
    </div>
    <div class="tip"><span class="k">לזכור</span><p><b>אקטו</b> = חוץ (כמו <span class="en">exit</span>) ← מה שפוגש את העולם: עור, עצבים, עיניים = <b>תחושה</b>.<br><b>מזו</b> = אמצע (מסופוטמיה = "בין הנהרות") ← השלד והשרירים = <b>תנועה</b>.<br><b>אנדו</b> = פנים (אנדוסקופ = מצלמה פנימה) ← צינורות פנימיים = <b>ספיגה</b>.</p></div>
    <p class="hint">למה זה חשוב? אם שכבה אחת נפגעת בזמן ההתפתחות, כל מה שאמור לצמוח ממנה עלול להיפגע.</p>
  </div>

  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="intro"></div></div>
  <div class="nextprev" data-np="intro"></div>
`;
