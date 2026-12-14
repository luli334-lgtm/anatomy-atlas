/* Text of the page #bone. Filled into <section id="v-bone"> before the main script runs.
   Plain HTML inside the backticks. Do not use the backtick character or "${" in the text. */
ATLAS.d.HTML_bone=`
  <div class="head">
    <span class="eyebrow">יחידה 3 · פרק 11</span>
    <h2>עצם: רקמה חיה שכל הזמן נבנית ומתפרקת</h2>
    <p class="lede">בפרק 8 ראינו שעצם היא רקמת חיבור תומכת. עכשיו נכנסים פנימה: אילו תאים יש בה, ממה בנוי החומר הקשה, איך בנויה עצם ארוכה, איך עצם נוצרת ואיך היא מזדקנת.</p>
  </div>

  <div class="panel">
    <h3>5 התפקידים של העצם</h3>
    <div class="grid3">
      <div class="box"><b>1. תמיכה</b><span class="hint">השלד נותן לגוף את הצורה שלו. <span class="pill">מהסיכום של גל</span> הוא תומך ומחבר רקמות שונות, בעיקר שרירים.</span></div>
      <div class="box"><b>2. הגנה</b><span class="hint">עצמות שטוחות מגינות על האיברים שמאחוריהן. <span class="pill">מהסיכום של גל</span> למשל: עמוד השדרה מגן על חוט השדרה.</span></div>
      <div class="box"><b>3. ייצור תאי דם</b><span class="hint"><span class="pill">מהסיכום של גל</span> בחלק מהעצמות יש חללים עם <span class="gl" data-g="marrow">מח עצם</span>, והוא מייצר את תאי הדם.</span></div>
      <div class="box"><b>4. מאגר מינרלים</b><span class="hint"><span class="pill">מהערות המרצה במצגת</span> בחומר החוץ-תאי הקשיח יש מאגר גדול של סידן, מגנזיום ועוד. כשחסר לגוף, הוא לוקח משם.</span></div>
      <div class="box"><b>5. <span class="gl" data-g="lever">מנופים</span> לשרירים</b><span class="hint"><span class="pill">מהערות המרצה במצגת</span> העצם היא המנוף שהשריר מושך בו, וכך השריר מבצע את התפקיד שלו מהר וטוב.</span></div>
    </div>
  </div>

  <div class="panel">
    <h3>3 תאי העצם, ואיך היחס ביניהם משתנה עם הגיל <span class="hint">הזיזי את הגיל</span></h3>
    <div class="grid3">
      <div class="box" style="border-color:var(--ok)"><b><span class="en">Osteoblast</span>: בונה עצם</b><span class="hint">מייצר את החומר הבין-תאי של העצם. טריק: <b>B</b> = <b>B</b>uild.</span></div>
      <div class="box" style="border-color:var(--bad)"><b><span class="en">Osteoclast</span>: הורס עצם</b><span class="hint">מפרק את החומר הבין-תאי. טריק: <b>C</b> = <b>C</b>rush.</span></div>
      <div class="box" style="border-color:var(--hema)"><b><span class="en">Osteocyte</span>: תא עצם בוגר</b><span class="hint">לא משפיע על מבנה העצם. <span class="pill">מהערות המרצה במצגת</span> הוא לא יכול לזוז, ולכן הוא שולח שלוחות קטנות כדי לתקשר עם מה שנמצא לידו.</span></div>
    </div>
    <div class="split">
      <div class="figbox"><svg class="fig" id="ageFig" viewBox="0 0 360 220" aria-label="היחס בין בוני עצם להורסי עצם לפי גיל"></svg></div>
      <div class="out">
        <label class="label-line" for="ageR"><span>גיל</span><span id="ageLbl"></span></label>
        <input type="range" class="slider" id="ageR" min="5" max="80" value="10">
        <div id="ageOut" class="prose"></div>
      </div>
    </div>
    <div class="tip"><span class="k">מהמצגת</span><p>שני סוגי התאים (בונים והורסים) פעילים <b>כל החיים</b>. בגיל צעיר: <span class="en">blasts &gt; clasts</span>. במבוגרים צעירים: <span class="en">blasts = clasts</span>. אחרי גיל 40: <span class="en">clasts &gt; blasts</span>.</p></div>
    <div class="flw-r flw-step"><span class="flw-lab">היחס בין הבונים להורסים לאורך החיים</span><span class="flw-s"><b><span class="en">blasts &gt; clasts</span></b><small>בגיל צעיר</small></span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s"><b><span class="en">blasts = clasts</span></b><small>מבוגרים צעירים</small></span><span class="flw-a" aria-hidden="true">←</span><span class="flw-s"><b><span class="en">clasts &gt; blasts</span></b><small>אחרי גיל 40</small></span></div>
    <div class="tip"><span class="k">מהערות המרצה</span><p><span class="gl" data-g="stem">תאי גזע</span> עוד "לא יודעים" מה יהיו. חלקם הופכים לתאי עצם. התאים מפרישים את החומר החוץ-תאי, ובסוף שוקעים בו המלחים. ו<b>העצם מגיבה לעומס</b> (<span class="en">impact</span>).</p></div>
    <div class="tip fix supp"><span class="k">תיקון</span><p><span class="pill sup">חומר משלים · לא מחומרי הקורס</span> בהערות שמתחת לשקופית כתוב "אוסטאוציט – תא בונה עצם". לפי השקופית עצמה, <span class="en">osteocyte</span> הוא <b>תא עצם בוגר</b>. מי שבונה עצם הוא ה-<span class="en">osteoblast</span>.</p></div>
  </div>

  <div class="panel">
    <h3>החומר החוץ-תאי: "בטון מזוין"</h3>
    <div class="grid2">
      <div class="box"><b><span class="gl" data-g="organic">חומרים אורגניים</span></b><span class="hint">תרכובות שיש בהן פחמן ומימן קשורים זה לזה: <b>סיבי קולגן</b> (<span class="en">type I</span>), <b>חלבונים</b>, <b>סוכרים מורכבים</b> (<span class="en"><span class="gl" data-g="poly">polysaccharides</span></span>).<br>נותנים <b>גמישות מסוימת</b> (במיוחד אצל ילדים) ויכולת <b>לבלום זעזועים</b>.</span></div>
      <div class="box"><b>חומרים אנאורגניים (מינרלים)</b><span class="hint">תרכובת של <b>סידן + פוספט</b> = <span class="en"><span class="gl" data-g="hydroxy">hydroxyapatite</span></span>.<br>התרכובת הזו נותנת לעצם את <b>החוזק</b> שלה.</span></div>
    </div>
    <div class="tip"><span class="k">מהערות המרצה</span><p>העצם היא לא סתם "סידן". היא <b><span class="gl" data-g="composite">חומר מרוכב</span></b> (<span class="en">composite material</span>): סיבי הקולגן הם שלד אורגני שעמיד <b>במתיחה</b>, ועליהם ביניהם שוקעים גבישי המינרל שעמידים <b>בדחיסה</b>. כמו בטון (מינרל) עם מוטות ברזל (קולגן).</p></div>
    <p class="hint"><span class="pill">מהסיכום של גל</span> אם בתזונה אין מספיק חלבון, העצמות ייחלשו, וילדים לא יגיעו לגובה המקסימלי שלהם. כדי לשמור על עצם בריאה צריך להפעיל עליה עומסים, דרך פעילות גופנית.</p>
  </div>

  <div class="panel">
    <h3>המבנה של עצם ארוכה <span class="hint">לחצי על חלק בציור</span></h3>
    <div class="split">
      <div class="figbox"><svg class="fig" id="longBone" viewBox="0 0 300 520" style="max-height:540px" role="group" aria-label="עצם ארוכה בחתך"></svg></div>
      <div class="out" id="longBoneOut"></div>
    </div>
    <div class="tip"><span class="k">מהמצגת</span><p>העצם <b>הקומפקטית</b> בונה את המעטפת החיצונית ואת גוף העצם (<span class="en">shaft</span>) בעצמות ארוכות. העצם <b>הספוגית</b> נמצאת בהתרחבויות שבקצות העצמות הארוכות, וממלאת את רוב העצמות הלא סדירות.</p></div>
  </div>

  <div class="panel">
    <h3>עצם קומפקטית מול עצם ספוגית</h3>
    <div class="grid2">
      <div class="box"><b>קומפקטית (דחוסה) <span class="en">Compact bone</span></b><span class="hint">
        בנויה מ<b>אוסטאונים</b> (<span class="en">osteon</span> = <span class="en">Haversian system</span>): גלילים ארוכים של שכבות.<br>
        • <span class="en">Haversian canal</span>: התעלה במרכז. <span class="pill">מהסיכום של גל</span> עוברים בה עצבים, כלי דם ולימפה שמזינים את תאי העצם.<br>
        • <span class="en">Lamellae</span>: דפי עצם שמקיפים את התעלה. <span class="pill">מהסיכום של גל</span> שכבות של מינרלים וקולגן בצפיפות גבוהה מאוד.<br>
        • <span class="en">Osteocyte</span>: <span class="pill">מהסיכום של גל</span> יושב בין הלמלות, בגומה שנקראת <span class="en"><span class="gl" data-g="lacunae">lacuna</span></span>.<br>
        <span class="pill">מהערות המרצה במצגת</span> צפופה וקשה. הכיוון שלה נקבע לפי העומס: העצם מתפתחת לכיוון העומס שהיא מקבלת.</span></div>
      <div class="box"><b>ספוגית <span class="en">Spongy / trabecular bone</span></b><span class="hint">
        <span class="pill">מהערות המרצה במצגת</span> החלק בעצם שיש בו הרבה חללים, והוא לא דחוס. בחללים יש מקום למח העצם. בנוי משלוחות שיש ביניהן חללים, והכיוון שלו מתפתח מוקדם, לפי התנועות של התינוק.<br>
        <span class="pill">מהסיכום של גל</span> החומר הבין-תאי מסודר אחרת, <b>אין אוסטאונים</b>, והיא נמצאת באפיפיזה, בקצות העצם הארוכה.</span></div>
    </div>
    <div class="figbox lightfig"><svg viewBox="0 0 900 300" aria-label="אוסטאון">
      <g transform="translate(180,150)">
        <circle r="120" fill="#f3e3c8" stroke="#a07a4a" stroke-width="2"/>
        <circle r="100" fill="none" stroke="#c9a46e" stroke-width="10"/>
        <circle r="78" fill="none" stroke="#c9a46e" stroke-width="10"/>
        <circle r="56" fill="none" stroke="#c9a46e" stroke-width="10"/>
        <circle r="34" fill="none" stroke="#c9a46e" stroke-width="10"/>
        <circle r="16" fill="#fff" stroke="#a07a4a" stroke-width="2"/>
        <circle cx="-5" cy="-3" r="4" fill="#c7322b"/><circle cx="6" cy="4" r="4" fill="#3d5bc4"/>
        <g fill="#7a3c7d"><ellipse cx="0" cy="-67" rx="7" ry="4"/><ellipse cx="58" cy="34" rx="7" ry="4" transform="rotate(30 58 34)"/><ellipse cx="-62" cy="30" rx="7" ry="4" transform="rotate(-25 -62 30)"/><ellipse cx="0" cy="89" rx="7" ry="4"/><ellipse cx="-45" cy="-30" rx="6" ry="3.5" transform="rotate(35 -45 -30)"/><ellipse cx="80" cy="-48" rx="7" ry="4" transform="rotate(-30 80 -48)"/></g>
      </g>
      <g font-size="20">
        <line x1="190" y1="148" x2="420" y2="70" stroke="#999"/><text x="430" y="76" fill="#1F6F6B">Haversian canal – תעלה מרכזית עם כלי דם ועצבים</text>
        <line x1="236" y1="150" x2="420" y2="140" stroke="#999"/><text x="430" y="146" fill="#1F6F6B">Lamellae – שכבות עצם סביב התעלה</text>
        <line x1="187" y1="83" x2="420" y2="210" stroke="#999"/><text x="430" y="216" fill="#1F6F6B">Osteocyte בתוך lacuna</text>
        <text x="430" y="270" fill="#666" font-size="17">כל ה"גליל" הזה = Osteon</text>
      </g>
    </svg></div>
    <div class="tip fix supp"><span class="k">תיקון</span><p><span class="pill sup">חומר משלים · לא מחומרי הקורס</span> בסיכום של גל כתוב שבעצם הספוגית התאים "לא צריכים lacunas". זה לא מדויק: גם בעצם הספוגית תאי העצם יושבים בגומות (<span class="en">lacunae</span>) בתוך השלוחות. מה שאין בה זה <b>אוסטאונים</b>.</p></div>
  </div>

  <div class="panel">
    <h3>5 סוגי עצמות</h3>
    <div class="tablewrap"><table>
      <tr><th>סוג</th><th>איך היא נראית</th><th>דוגמאות <span class="pill">מהסיכום של גל</span></th></tr>
      <tr><td>ארוכה <span class="en">Long</span></td><td>גוף ארוך (<span class="gl" data-g="diaph">דיאפיזה</span>) ושני קצוות (אפיפיזות)</td><td>עצם הירך, עצם הזרוע, עצמות האמה</td></tr>
      <tr><td>קצרה <span class="en">Short</span></td><td>בערך קובייה, בלי דיאפיזה ואפיפיזה</td><td>שורש כף היד, שורש כף הרגל</td></tr>
      <tr><td>שטוחה <span class="en">Flat</span></td><td>רחבה ודקה</td><td>הגולגולת, עצם החזה (סטרנום)</td></tr>
      <tr><td>לא סדירה <span class="en">Irregular</span></td><td>מבנה מיוחד</td><td>חוליות, עצמות הפנים</td></tr>
      <tr><td>ססמואידית <span class="en">Sesamoid</span></td><td>מתפתחת <b>בתוך גיד</b>, בדרך כלל במקום שיש בו הרבה חיכוך</td><td>פיקת הברך (<span class="en">patella</span>)</td></tr>
    </table></div>
    <h3>משחק: איזה סוג עצם?</h3>
    <div class="out" id="boneGame"></div>
  </div>

  <div class="panel">
    <h3>איך עצם נוצרת: התגרמות <span class="en">Ossification</span> <span class="hint">עברי בין השלבים</span></h3>
    <div class="grid2">
      <div class="box"><b><span class="gl" data-g="ossif">התגרמות</span> תוך-סחוסית <span class="en">Endochondral</span></b><span class="hint">עצמות ארוכות, קצרות, ורוב העצמות הלא סדירות. העצם נבנית <b>על מודל של סחוס היאליני</b>.</span></div>
      <div class="box"><b>התגרמות תוך-ממברנית <span class="en">Intramembranous</span></b><span class="hint">העצמות השטוחות של הגולגולת. העצם נבנית <b>ישירות מרקמת חיבור</b>.</span></div>
    </div>
    <div data-sim="ossify" id="ossiSim"></div>
    <div class="tip"><span class="k">מהערות המרצה</span><p>הרצף בקצרה: <span class="en"><span class="gl" data-g="mesen">Mesenchymal cell</span> → Osteoblast → Osteoid → Mineralization → Osteocyte → Bone remodeling</span>.<br>תא גזע הופך לבונה עצם ← הבונה מפריש <span class="en"><span class="gl" data-g="osteoid">osteoid</span></span> (מטריקס לא מסויד, בעיקר קולגן <span class="en">type I</span>) ← שוקעים בו סידן ופוספט (<span class="en">hydroxyapatite</span>) ← חלק מהבונים נלכדים בתוך מה שבנו והופכים ל-<span class="en">osteocytes</span> בתוך <span class="en">lacunae</span> ← קודם נוצרת עצם לא מסודרת (<span class="en"><span class="gl" data-g="woven">woven bone</span></span>), ואחר כך היא מוחלפת בעצם מסודרת וחזקה (<span class="en">lamellar bone</span>).</p></div>
    <div class="box"><b>בלידה <span class="en">At birth</span></b><span class="hint">אזורים שעוד נמצאים בתהליך התגרמות בילדות: הקצוות של העצמות הארוכות, העצמות של שורש כף היד ושורש כף הרגל (<span class="en">carpals, tarsals</span>), אזורים רחבים באגן ובצלעות, ואזורים בעצמות הגולגולת. <span class="pill">מהסיכום של גל</span> צלחת הגדילה (<span class="en">epiphyseal plate</span>) נעלמת בערך בין גיל 15 ל-20, והאפיפיזה מתאחה עם הדיאפיזה.</span></div>
  </div>

  <div class="panel">
    <h3>התחדשות עצם <span class="en">Remodeling</span>: ההרס והבנייה עובדים יחד</h3>
    <p class="prose">תהליך שנמשך כל החיים: עצם ישנה או פגועה מתפרקת, ובמקומה נבנית עצם חדשה. בקיצור: <span class="en">Osteoclasts remove → Osteoblasts rebuild</span>.</p>
    <div class="steps4">
      <div class="box"><span class="pill">1</span><b>הפעלה <span class="en">Activation</span></b><span class="hint">עומס מכני, נזק קטן או שינויים <span class="gl" data-g="hormon">הורמונליים</span> מאותתים להתחיל. ל-<span class="en">osteocytes</span> יש תפקיד חשוב בזיהוי השינויים.</span></div>
      <div class="box"><span class="pill">2</span><b>ספיגה <span class="en">Resorption</span></b><span class="hint">ה-<span class="en">osteoclasts</span> מפרקים את המטריקס המינרלי והאורגני ויוצרים אזור ספיגה.</span></div>
      <div class="box"><span class="pill">3</span><b>מעבר <span class="en">Reversal</span></b><span class="hint">האזור מוכן לבנייה, ומגיעים אליו תאים שיהפכו ל-<span class="en">osteoblasts</span>.</span></div>
      <div class="box"><span class="pill">4</span><b>בנייה <span class="en">Formation</span></b><span class="hint">ה-<span class="en">osteoblasts</span> מפרישים <span class="en">osteoid</span> (בעיקר קולגן <span class="en">type I</span>), ואחר כך סידן ופוספט שוקעים בו. חלקם נלכדים והופכים ל-<span class="en">osteocytes</span>, ואחרים ל-<span class="en">bone lining cells</span>.</span></div>
    </div>
    <p class="hint"><b>התוצאה:</b> העצם נשארת חזקה, נזקים קטנים מתוקנים, העצם מתאימה את עצמה לעומסים, ובנוסף נשמר האיזון של סידן ופוספט בגוף.</p>
    <p class="hint"><span class="pill">מהסיכום של גל</span> עיצוב השלד תלוי בשלושה דברים: <b>גנטיקה, גיל ופעילות גופנית</b>. כשמפעילים עומסים על העצם, היא נבנית. כשלא מפעילים עומסים, היא מתפרקת.</p>
  </div>

  <div class="panel">
    <h3>הזדקנות העצם ואוסטאופורוזיס</h3>
    <p class="prose">בשקופית רואים 4 מצבים של עצם ספוגית: עצם תקינה, עצם עם אזורי ספיגה, עצם עם סדקים קטנים (<span class="en">microcracks</span>), ועצם אוסטאופורוטית. <span class="gl" data-g="biopsy">בביופסיה</span> רואים עצם אוסטאופורוטית לצד עצם חדשה.</p>
    <div class="box"><span class="pill">מהסיכום של גל</span><span class="hint">אחרי גיל 40 יש בעצם יותר <span class="en">osteoclasts</span> מ-<span class="en">osteoblasts</span>, ומתחיל תהליך של דלדול העצם: <b>אוסטאופורוזיס</b>. בגלל שהבונים מתחלקים לאט יותר, נוצר פחות קולגן ← העצם פחות חזקה ← יותר שברים, וההורסים ממשיכים לפרק.<br>
      <b>למה נשים סובלות מזה יותר מגברים?</b> (1) עצמות הגברים דחוסות וחזקות יותר. (2) עם <span class="gl" data-g="menop">הפסקת הווסת</span> נשים מאבדות 3–5% מהעצם בשנה. (3) יש גם סיבות גנטיות.</span></div>
  </div>

  <div class="panel">
    <h3>השלד: צירי ואפנדיקולרי</h3>
    <div class="grid2">
      <div class="box"><b>השלד הצירי <span class="en">Axial skeleton</span></b><span class="hint">"הציר" של הגוף. <span class="pill">מהסיכום של גל</span> גולגולת, עצם החזה, צלעות, חוליות, <span class="gl" data-g="sacrum">עצם העצה</span> (<span class="en">sacrum</span>) ועצם הזנב (<span class="en">coccyx</span>).</span></div>
      <div class="box"><b>השלד האפנדיקולרי <span class="en">Appendicular skeleton</span></b><span class="hint">שלד הגפיים. <span class="pill">מהסיכום של גל</span> עצם הבריח, השכמה, עצם הזרוע, עצמות האמה, שורש כף היד וכף היד, האצבעות, האגן, עצם הירך, פיקת הברך, עצמות השוק, שורש כף הרגל וכף הרגל.</span></div>
    </div>
    <p class="hint"><span class="pill">מהסיכום על עמוד השדרה והגפה העליונה</span> כל גפה מחוברת לשלד הצירי בעזרת <b><span class="gl" data-g="girdle">חגורה</span></b>. החגורה של הגפה העליונה היא חגורת הכתפיים.</p>
  </div>

  <div class="panel" id="skMapPanel">
    <h3>שמות העצמות והמפרקים בשלד</h3>
    <p style="margin:0 0 10px;line-height:1.7">לחצי על נקודה בשלד או על שם ברשימה. <b>●</b> = עצם, <b>○</b> = מפרק. במצב תרגול השמות מוסתרים, ואת מנסה לזהות לבד.</p>
    <div class="btns" style="margin:0 0 10px"><button class="btn" id="skMode">מצב תרגול: בלי שמות</button></div>
    <div class="skwrap">
      <div class="skfig"><svg id="skSvg" viewBox="30 10 340 960" role="img" aria-label="שלד עם נקודות לחיצות"></svg>
        <div class="skins"><svg id="skIns1" viewBox="0 0 250 150"></svg><svg id="skIns2" viewBox="0 0 330 110"></svg></div></div>
      <div class="skside">
        <div class="skout" id="skOut"><span class="hint">לחצי על נקודה או על שם.</span></div>
        <div id="skList"></div>
      </div>
    </div>
  </div>
  <div class="panel"><h3>בדקי את עצמך</h3><div class="mini" data-mini="bone"></div></div>
  <div class="nextprev" data-np="bone"></div>
`;
