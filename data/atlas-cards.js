/* Atlas structure cards (added 14.12.2026, stage A: skeleton, joints and muscles).
   RULE (her decision, 14.12): only topics that appear in the lecturer's slides. Summaries are used only to add detail
   to a structure that the slides already show. Upper/lower limb, brain, brainstem, cerebellum and cranial nerves are
   not in the course yet and are NOT here.
   Card: {r: region id, g: group title, k: bone|land|joint|muscle, en, he, d: short Hebrew explanation,
          o/i/a/n (muscles only): origin / insertion / action / innervation, null = "not in the slides or summaries",
          ref: {ch, sec} the chapter section it comes from (optional), skel: skeleton-map id (optional), src: where it comes from}
   Inside any text, {gal} {ul} {img} {ex5} {pel} {abd} {lec} become the source label. Source keys: ASRC below. */
ATLAS.d.ASRC={
 gal:['מהסיכום של גל',1], ul:['מהסיכום על עמוד השדרה והגפה העליונה',1], lec:['הערת המרצה',1],
 img:['מתמונה במצגת',0], ex5:['מתרגיל 5 (בית החזה, הריאות והלב)',0], pel:['מהמצגת "האגן"',0], abd:['מהמצגת "הבטן"',0], thx:['מהמצגת "בית החזה והריאות"',0], ch:['מהפרק באתר',0]};
ATLAS.d.ACARDS=[
/* ===== THORAX: the bony thorax ===== */
 {r:'thorax',g:'עצמות בית החזה',k:'bone',en:'Sternum',he:'עצם החזה (סטרנום)',d:'עצם באמצע בית החזה, מקדימה. יוצרת עם הצלעות את הגבול הקדמי של בית החזה. {ul} בנויה מ-3 חלקים: Manubrium, Body ו-Xiphoid.',ref:{ch:'thorax',sec:'בית החזה הגרמי'},src:'thx'},
 {r:'thorax',g:'עצמות בית החזה',k:'land',en:'Manubrium of sternum',he:'',d:'{img} החלק העליון של הסטרנום. {ul} נקודת המשען של חגורת הכתפיים: עצם הבריח מתחברת אליו.',ref:{ch:'thorax',sec:'בית החזה הגרמי'},src:'img'},
 {r:'thorax',g:'עצמות בית החזה',k:'land',en:'Sternal angle',he:'',d:'{img} מסומנת בתמונה במצגת במקום שבו ה-Manubrium פוגש את גוף הסטרנום.',src:'img'},
 {r:'thorax',g:'עצמות בית החזה',k:'land',en:'Body of sternum',he:'גוף הסטרנום',d:'{img} החלק האמצעי והארוך של הסטרנום. ה-Pericardium נמצא מאחוריו (פרק 19).',ref:{ch:'thorax',sec:'בית החזה הגרמי'},src:'img'},
 {r:'thorax',g:'עצמות בית החזה',k:'land',en:'Xiphoid process',he:'',d:'{img} הקצה התחתון של הסטרנום. {gal} הסרעפת מתחברת לקצה התחתון של הסטרנום.',src:'img'},
 {r:'thorax',g:'עצמות בית החזה',k:'bone',en:'Ribs (12 pairs)',he:'הצלעות',d:'12 זוגות. כל זוג מתחבר מאחור לחוליה שלו, T1–T12. מקדימה הן מתחלקות ל-3 סוגים לפי החיבור לסטרנום.',ref:{ch:'thorax',sec:'בית החזה הגרמי'},src:'thx'},
 {r:'thorax',g:'עצמות בית החזה',k:'bone',en:'True ribs (1–7)',he:'צלעות אמיתיות',d:'צלעות 1–7. מתחברות ישירות לסטרנום, במפרקי ה-sterno-costal.',ref:{ch:'thorax',sec:'כלוב הצלעות'},src:'thx'},
 {r:'thorax',g:'עצמות בית החזה',k:'bone',en:'False ribs (8–10)',he:'צלעות "מזויפות"',d:'צלעות 8–10. לא מתחברות ישירות לסטרנום: הן מתחברות לסחוס של צלע 7. {img} בתמונה מהספר של Gray הכותרת היא VIII–XII, כלומר כולל הצלעות הצפות.',ref:{ch:'thorax',sec:'כלוב הצלעות'},src:'thx'},
 {r:'thorax',g:'עצמות בית החזה',k:'bone',en:'Floating ribs (11–12)',he:'צלעות צפות',d:'צלעות 11–12. לא מתחברות לסטרנום בכלל.',ref:{ch:'thorax',sec:'כלוב הצלעות'},src:'thx'},
 {r:'thorax',g:'עצמות בית החזה',k:'land',en:'Costal cartilage',he:'סחוס צלע',d:'{img} הסחוס שבקצה הקדמי של הצלע. הצלעות המזויפות (8–10) מתחברות לסחוס של צלע 7.',ref:{ch:'thorax',sec:'כלוב הצלעות'},src:'img'},
 {r:'thorax',g:'עצמות בית החזה',k:'land',en:'Intercostal space',he:'',d:'{img} המרווח שבין שתי צלעות. בו שוכבים 3 השרירים הבין-צלעיים.',ref:{ch:'thorax',sec:'שרירי בית החזה'},src:'img'},
 {r:'thorax',g:'עצמות בית החזה',k:'land',en:'Costal margin',he:'',d:'{img} הקו האדום בתמונה: השוליים התחתונים של כלוב הצלעות.',src:'img'},
 {r:'thorax',g:'עצמות בית החזה',k:'bone',en:'Thoracic vertebrae (T1–T12)',he:'החוליות הגביות',d:'12 חוליות שיוצרות את הגבול האחורי של בית החזה. {ul} רק בחוליות הגביות ה-Transverse process משמש גם נקודת חיבור לצלעות.',ref:{ch:'spine',sec:'ההבדלים בין האזורים'},src:'thx'},
 {r:'thorax',g:'גבולות בית החזה',k:'land',en:'Thoracic inlet (Superior thoracic aperture)',he:'פתח הכניסה לבית החזה',d:'הגבול העליון של בית החזה. {gal} נמצא בין הסטרנום לחוליה T1, ומקיפות אותו שתי הצלעות הראשונות. דרכו עוברים קנה הנשימה, הוושט, כלי דם ועצבים.',ref:{ch:'thorax',sec:'גבולות בית החזה'},src:'thx'},
 {r:'thorax',g:'גבולות בית החזה',k:'land',en:'Thoracic outlet (Inferior thoracic aperture)',he:'הפתח התחתון של בית החזה',d:'{gal} הגבול התחתון של בית החזה. הוא סגור על ידי הסרעפת.',ref:{ch:'thorax',sec:'גבולות בית החזה'},src:'gal'},
/* joints */
 {r:'thorax',g:'מפרקים',k:'joint',en:'Costo-vertebral joints',he:'',d:'12 זוגות של מפרקים סינוביאליים בין הצלעות לחוליות T1–T12. מאפשרים לצלעות לזוז, וזה חשוב לנשימה. {ul} כל צלע יוצרת 2 מפרקים: עם גוף החוליה (costovertebral) ועם ה-Transverse process (costotransverse). שניהם מסוג Plane.',ref:{ch:'thorax',sec:'בית החזה הגרמי'},src:'thx'},
 {r:'thorax',g:'מפרקים',k:'joint',en:'Sterno-costal joints',he:'',d:'של צלע 1: מפרק סחוסי ראשוני (דרך סחוס היאליני). של שאר הצלעות האמיתיות: מפרקים סינוביאליים.',ref:{ch:'thorax',sec:'כלוב הצלעות'},src:'thx'},
/* muscles */
 {r:'thorax',g:'שרירי הנשימה',k:'muscle',en:'External intercostal',he:'',d:'השטחי מבין 3 השרירים שבין כל שתי צלעות.',o:'צלע',i:'הצלע שמתחתיה (אינפריורית)',a:'בשאיפה: מרימים את הצלעות, ובית החזה גדל לצדדים ומלפנים לאחור. {ex5} בנשיפה מאומצת: מורידים את הצלעות. {gal} גם הופכים את הדופן לנוקשה ומונעים מהצלעות לקרוס פנימה.',n:null,ref:{ch:'thorax',sec:'שרירי בית החזה'},src:'thx'},
 {r:'thorax',g:'שרירי הנשימה',k:'muscle',en:'Internal intercostal',he:'',d:'השריר האמצעי מבין 3 השרירים הבין-צלעיים.',o:'צלע',i:'הצלע שמתחתיה (אינפריורית)',a:'כמו כל השרירים הבין-צלעיים: עוזר בשאיפה ובנשיפה. {ex5} {gal} מונע מהעור להישאב פנימה לרווחים שבין הצלעות.',n:null,ref:{ch:'thorax',sec:'שרירי בית החזה'},src:'thx'},
 {r:'thorax',g:'שרירי הנשימה',k:'muscle',en:'Innermost intercostal',he:'',d:'העמוק מבין 3 השרירים הבין-צלעיים.',o:'צלע',i:'הצלע שמתחתיה (אינפריורית)',a:'כמו כל השרירים הבין-צלעיים: עוזר בשאיפה ובנשיפה. {ex5}',n:null,ref:{ch:'thorax',sec:'שרירי בית החזה'},src:'thx'},
 {r:'thorax',g:'שרירי הנשימה',k:'muscle',en:'Diaphragm',he:'הסרעפת',d:'שריר שלד שמפריד בין חלל בית החזה לחלל הבטן. {gal} שריר הנשימה החשוב ביותר, בצורת כיפה.',o:'{gal} החלק התחתון של כלוב הצלעות והקצה התחתון של הסטרנום',i:null,a:'בשאיפה מתכווצת, משתטחת ויורדת, וכך בית החזה גדל בגובה. בנשימה שקטה עושה כ-85% מהעבודה. בנשיפה מאומצת נדחפת למעלה.',n:null,ref:{ch:'thorax',sec:'הסרעפת'},src:'thx'},
 {r:'thorax',g:'שרירי הנשימה',k:'land',en:'Central tendon of diaphragm',he:'',d:'{img} החלק הלבן במרכז הסרעפת.',ref:{ch:'thorax',sec:'הסרעפת'},src:'img'},
 {r:'thorax',g:'שרירי הנשימה',k:'land',en:'Caval opening (T8)',he:'',d:'{img} פתח בסרעפת שדרכו עובר ה-Inferior vena cava, בגובה T8.',ref:{ch:'thorax',sec:'הסרעפת'},src:'img'},
 {r:'thorax',g:'שרירי הנשימה',k:'land',en:'Esophageal hiatus (T10)',he:'',d:'{img} פתח בסרעפת שדרכו עובר הוושט, בגובה T10. {abd} סיבי הסרעפת עצמם משמשים כסוגר סביב הוושט.',ref:{ch:'thorax',sec:'הסרעפת'},src:'img'},
 {r:'thorax',g:'שרירי הנשימה',k:'land',en:'Aortic hiatus (T12)',he:'',d:'{img} פתח בסרעפת שדרכו עובר אבי העורקים, בגובה T12.',ref:{ch:'thorax',sec:'הסרעפת'},src:'img'},
 {r:'thorax',g:'שרירי עזר לנשימה',k:'muscle',en:'Serratus anterior',he:'שריר המסור הקדמי',d:'שריר עזר לנשימה מאומצת. שריר שלד (רצוני).',o:'8 הצלעות העליונות. {ul} החלק הלטרלי של צלעות 1–8.',i:'הצד הקדמי של השכמה. {ul} הגבול המדיאלי של השכמה (Medial border).',a:'בשאיפה מאומצת: עוזר להרחיב את בית החזה. {gal} מושך את הצלעות ומרחיב את בית החזה לצדדים. {ul} מקבע את השכמה על בית החזה.',n:'{ul} Long thoracic nerve',ref:{ch:'thorax',sec:'השרירים שעובדים בשאיפה'},src:'thx'},
 {r:'thorax',g:'שרירי עזר לנשימה',k:'muscle',en:'Pectoralis minor',he:'שריר החזה הקטן',d:'שריר עזר לנשימה מאומצת. שריר שלד (רצוני).',o:'צלעות 3–5. {ul} החלק הקדמי שלהן.',i:'בליטה בצד הקדמי של השכמה: Coracoid process.',a:'בשאיפה מאומצת: עוזר להרחיב את בית החזה. {ul} מקבע את השכמה על בית החזה.',n:'{ul} Medial pectoral nerve',ref:{ch:'thorax',sec:'השרירים שעובדים בשאיפה'},src:'thx'},
 {r:'thorax',g:'שרירי עזר לנשימה',k:'muscle',en:'Sternocleidomastoid',he:'',d:'שריר עזר לנשימה מאומצת. שריר שלד (רצוני).',o:'ה-Clavicle והסטרנום',i:'ה-Mastoid process בגולגולת',a:'בשאיפה מאומצת: עוזר להרחיב את בית החזה.',n:null,ref:{ch:'thorax',sec:'השרירים שעובדים בשאיפה'},src:'thx'},
 {r:'thorax',g:'שרירי עזר לנשימה',k:'muscle',en:'Abdominal muscles',he:'שרירי הבטן',d:'{abd} יוצרים את הגבול הקדמי והצידי של חלל הבטן.',o:null,i:null,a:'בנשיפה מאומצת: מתכווצים, הלחץ בבטן עולה והסרעפת נדחפת למעלה.',n:null,ref:{ch:'thorax',sec:'נשיפה'},src:'thx'},

/* ===== PELVIS: bones, boundaries, pelvic floor (slides "האגן") ===== */
 {r:'pelvis',g:'עצמות האגן',k:'bone',en:'Pelvic girdle',he:'חגורת האגן',d:'בנויה מ-2 עצמות אגן (Hip bones) ומה-Sacrum.',src:'pel'},
 {r:'pelvis',g:'עצמות האגן',k:'bone',en:'Hip bone (Os coxa)',he:'עצם האגן',d:'בלידה אלה 3 עצמות נפרדות: Ilium, Ischium ו-Pubis. הן מתאחות, והאיחוי הסופי קורה סביב גיל 20.',skel:'hipb',ref:{ch:'bone',sec:'שמות העצמות והמפרקים בשלד'},src:'pel'},
 {r:'pelvis',g:'עצמות האגן',k:'bone',en:'Ilium',he:'',d:'אחת מ-3 העצמות שמתאחות לעצם האגן.',src:'pel'},
 {r:'pelvis',g:'עצמות האגן',k:'bone',en:'Ischium',he:'',d:'אחת מ-3 העצמות שמתאחות לעצם האגן.',src:'pel'},
 {r:'pelvis',g:'עצמות האגן',k:'bone',en:'Pubis',he:'',d:'אחת מ-3 העצמות שמתאחות לעצם האגן. יחד עם ה-Symphysis pubis היא הגבול הקדמי של האגן האמיתי.',src:'pel'},
 {r:'pelvis',g:'עצמות האגן',k:'bone',en:'Sacrum',he:'עצם העצה',d:'חלק מחגורת האגן והגבול האחורי של האגן האמיתי. {ul} בנויה מ-5 חוליות מאוחות (S1–S5). בין החוליות נשארו חורים (Sacral foramina) שדרכם יוצאים עצבים. יחד עם ה-Coccyx היא יוצרת את החלק האחורי של האגן.',ref:{ch:'spine',sec:'החוליות המיוחדות'},src:'pel'},
 {r:'pelvis',g:'עצמות האגן',k:'land',en:'Sacral promontory',he:'',d:'{ul} החלק העליון של ה-Sacrum (S1). חשוב בתעלת הלידה, ומבדיל בין חלל הבטן לחלל האגן.',ref:{ch:'spine',sec:'החוליות המיוחדות'},src:'ul'},
 {r:'pelvis',g:'עצמות האגן',k:'bone',en:'Coccyx',he:'עצם הזנב',d:'{ul} חוליות שהתאחדו לעצם אחת. לא יוצאים דרכה עצבים. יחד עם ה-Sacrum היא יוצרת את החלק האחורי של האגן.',ref:{ch:'spine',sec:'החוליות המיוחדות'},src:'ul'},
 {r:'pelvis',g:'מפרקים',k:'joint',en:'Symphysis pubis',he:'',d:'החיבור בין שתי עצמות האגן מקדימה. יחד עם ה-Pubis הוא הגבול הקדמי של האגן האמיתי. סוג המפרק: ראו "מפרקים סחוסיים" בפרק 14.',ref:{ch:'joints',sec:'2. מפרקים סחוסיים'},src:'pel'},
 {r:'pelvis',g:'גבולות האגן',k:'land',en:'True pelvis',he:'אגן אמיתי',d:'גבולות: קדמי – Pubis ו-Symphysis pubis. אחורי – Sacrum. לטרלי – Hip bone. עליון – Pelvic inlet. תחתון – Pelvic outlet. בתוכו אברי האגן: מערכת השתן, מערכת המין, ה-Rectum וה-Anus.',src:'pel'},
 {r:'pelvis',g:'גבולות האגן',k:'land',en:'False pelvis',he:'אגן מדומה',d:'מופיע בכותרת של שקופית במצגת (True and False Pelvis), בלי הסבר נוסף. ההסבר לא מופיע במצגת ובסיכומים.',src:'pel'},
 {r:'pelvis',g:'גבולות האגן',k:'land',en:'Pelvic inlet',he:'',d:'הגבול העליון של האגן האמיתי. {abd} הוא גם הגבול התחתון של חלל הבטן.',src:'pel'},
 {r:'pelvis',g:'גבולות האגן',k:'land',en:'Pelvic outlet',he:'',d:'הגבול התחתון של האגן האמיתי.',src:'pel'},
 {r:'pelvis',g:'רצפת האגן',k:'muscle',en:'Levator ani',he:'',d:'השריר הגדול של קרקעית האגן (Pelvic floor). בנוי מ-3 חלקים: Puborectalis, Pubococcygeus ו-Iliococcygeus.',o:null,i:null,a:'יחד עם ה-Coccygeus יוצר את ה-Pelvic diaphragm. {gal} שרירי קרקעית האגן עוזרים בשליטה על שלפוחית השתן: כשהם מכווצים, הסוגרים סגורים, ובהטלת שתן הם מרפים.',n:null,src:'pel'},
 {r:'pelvis',g:'רצפת האגן',k:'muscle',en:'Puborectalis',he:'',d:'אחד מ-3 החלקים של ה-Levator ani.',o:null,i:null,a:null,n:null,src:'pel'},
 {r:'pelvis',g:'רצפת האגן',k:'muscle',en:'Pubococcygeus',he:'',d:'אחד מ-3 החלקים של ה-Levator ani.',o:null,i:null,a:null,n:null,src:'pel'},
 {r:'pelvis',g:'רצפת האגן',k:'muscle',en:'Iliococcygeus',he:'',d:'אחד מ-3 החלקים של ה-Levator ani.',o:null,i:null,a:null,n:null,src:'pel'},
 {r:'pelvis',g:'רצפת האגן',k:'muscle',en:'Coccygeus',he:'',d:'שריר בקרקעית האגן.',o:null,i:null,a:'יחד עם ה-Levator ani יוצר את ה-Pelvic diaphragm.',n:null,src:'pel'},
 {r:'pelvis',g:'רצפת האגן',k:'land',en:'Pelvic diaphragm',he:'',d:'Levator ani + Coccygeus = Pelvic diaphragm. זו קרקעית האגן.',src:'pel'},
 {r:'pelvis',g:'רצפת האגן',k:'muscle',en:'Anal sphincters (internal + external)',he:'הסוגרים של פי הטבעת',d:'{abd} פי הטבעת (Anus) מורכב משני סוגרים שריריים.',o:null,i:null,a:'{abd} הסוגר הפנימי: שריר חלק. הסוגר החיצוני: שריר שלד טבעתי.',n:null,src:'abd'},

/* ===== HEAD: skull landmarks (from the skull chapter) and the muscles of mastication ===== */
 {r:'head',g:'עצם ה-Temporal',k:'land',en:'External auditory meatus',he:'פתח תעלת האוזן',d:'פתח חיצוני בעצם ה-Temporal.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'עצם ה-Temporal',k:'land',en:'Mastoid process',he:'',d:'{gal} זיז גדול מאחורי פתח השמע החיצוני, בצורת פטמה. מתחבר אליו שריר גדול שאחראי על תנועת הצוואר. (ה-Sternocleidomastoid נאחז בו, פרק 18.)',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'עצם ה-Temporal',k:'land',en:'Styloid process',he:'הזיז המרצעי',d:'זיז שיוצא מה-Temporal למטה. {gal} זיז קטן וחד.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'עצם ה-Temporal',k:'land',en:'Zygomatic process',he:'הזיז הזיגומטי',d:'{img} זיז שפונה קדימה ומתחבר לעצם הלחי.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'עצם ה-Temporal',k:'land',en:'Petrous temporal bone',he:'החלק הסלעי',d:'החלק הפנימי של ה-Temporal. מכיל את האוזן התיכונה והפנימית.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'עצם ה-Temporal',k:'land',en:'Internal auditory meatus',he:'',d:'פתח בצד הפנימי של ה-Temporal, שדרכו עצב השמיעה עובר בדרכו אל המוח.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'עצם ה-Temporal',k:'land',en:'Squamous · Tympanic · Petromastoid',he:'',d:'{img} Squamous: החלק השטוח למעלה. Tympanic: סביב פתח האוזן. Petromastoid: Petrous + Mastoid, מאחור ובפנים.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'בסיס הגולגולת',k:'land',en:'Foramen magnum',he:'החור הגדול',d:'החור בעצם ה-Occipital. חוט השדרה, שמתחיל במוח, עובר דרכו ונכנס לעמוד השדרה.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'בסיס הגולגולת',k:'land',en:'Sella turcica',he:'האוכף הטורקי',d:'שקע במרכז עצם ה-Sphenoid, שמכיל את בלוטת יותרת המוח (hypophysis). {gal} שבר ב-Sella turcica עלול לפגוע בבלוטה.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'בסיס הגולגולת',k:'land',en:'Cribriform plate',he:'הלוחית המחוררת',d:'החלק המחורר של ה-Ethmoid, משני צידי ה-Crista galli. דרך החורים עוברים סעיפי עצב הריח מהאף אל המוח. {gal} שבר בה עלול לפגוע בחוש הריח.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'בסיס הגולגולת',k:'land',en:'Crista galli',he:'הכרבולת',d:'בליטה על קו האמצע של ה-Ethmoid.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'עצמות הפנים',k:'land',en:'Infraorbital foramen',he:'',d:'חור ב-Maxilla, שדרכו עובר עצב ה-trigeminal. העצב מעביר תחושות מגע וכאב מאזור הפנים אל המוח.',ref:{ch:'skull',sec:'עצמות הפנים'},src:'ch'},
 {r:'head',g:'תפרים ומפרקים',k:'joint',en:'Coronal suture',he:'התפר הקורונלי',d:'התפר בין ה-Frontal ל-Parietal. {gal} נקרא על שם המישור שלו.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'תפרים ומפרקים',k:'joint',en:'Sagittal suture',he:'התפר הסגיטלי',d:'התפר בין שתי ה-Parietal. נקודת המפגש עם ה-Coronal suture נקראת Bregma.',ref:{ch:'skull',sec:'6 עצמות הכיפה'},src:'ch'},
 {r:'head',g:'תפרים ומפרקים',k:'joint',en:'Temporo-mandibular joint (TMJ)',he:'מפרק הלסת',d:'מאפשר תנועה ב-3 מישורים: למעלה ולמטה, מצד לצד, קדימה ואחורה. {gal} יש בו דיסק של סחוס פיברוטי.',ref:{ch:'headcav',sec:'מפרק הלסת ושרירי הלעיסה'},src:'ch'},
 {r:'head',g:'שרירי הלעיסה',k:'muscle',en:'Temporalis',he:'',d:'משרירי הלעיסה. שריר שלד.',o:null,i:null,a:'מרים את הלסת (יחד עם ה-Masseter).',n:null,ref:{ch:'headcav',sec:'מפרק הלסת ושרירי הלעיסה'},src:'ch'},
 {r:'head',g:'שרירי הלעיסה',k:'muscle',en:'Masseter',he:'',d:'משרירי הלעיסה. שריר שלד.',o:null,i:null,a:'מרים את הלסת (יחד עם ה-Temporalis).',n:null,ref:{ch:'headcav',sec:'מפרק הלסת ושרירי הלעיסה'},src:'ch'},
 {r:'head',g:'שרירי הלעיסה',k:'muscle',en:'Pterygoids (lateral & medial)',he:'',d:'משרירי הלעיסה. שרירי שלד.',o:null,i:null,a:'מזיזים את הלסת מצד לצד.',n:null,ref:{ch:'headcav',sec:'מפרק הלסת ושרירי הלעיסה'},src:'ch'},
 {r:'head',g:'שרירי הלעיסה',k:'muscle',en:'Supra & infra hyoid muscles',he:'',d:'שרירי שלד.',o:null,i:null,a:'מורידים את הלסת.',n:null,ref:{ch:'headcav',sec:'מפרק הלסת ושרירי הלעיסה'},src:'ch'}
];
/* Masks that hide the printed labels of a slide image in "test yourself" mode: [x1, y1, x2, y2] in % of the image. */
ATLAS.d.AMASK={
 'thx-002-00.jpg':[[38,4.5,66,8.5],[23,8,41,11.5],[56,9,70,12.5],[5,16,25,20],[70,16,88,20],[73,19.5,80,23],[79,26,100,30],[79,33,94,37],[79,48.5,97,52.5],[8,60,15,64],[10,74.5,22,78.5],[79,71,96,75.5],[52,76.5,71,83]],
 'thx-003-00.jpg':[[47,6,66,10],[64,19,75,25.5],[6,33,18,40],[5,67,17,74],[57,86.5,71,90.5],[47,92,62,96]],
 'thx-006-00.jpg':[[10,2,25,13],[21,4,53,18],[11,65,25,76],[18,77,34,88],[32,88,46,95],[81,75,97,86],[69,84,84,95]],
 'thx-008-00.jpg':[[50,5,62,12],[62,7,75,11],[74,12,82,15.5],[30,13,53,21],[82,14,98,21.5],[29,77,52,85],[53,85,57,89],[75,81,97,89]],
 'skull-020-00.jpg':[[60,3,82,12],[1,58,31,66],[22,73,39,81],[40,85,65,93],[74,58,97,66]],
 'skull-022-00.jpg':[[45,62,62,72]],
 'hcav-031-00.jpg':[[8,39,30,45],[50,39,68,45],[3,84,33,95],[50,84,77,95],[83,61,93,66]],
 'hcav-029-00.jpg':[[36,40,67,46],[58,52,76,57],[42,77,98,88]]};
/* Extra pin views for slide images that have no numbered figure in the chapters yet. Same shape as a chapter figure:
   [region, image, caption, [[x%, y%, name, explanation], ...]] */
ATLAS.d.APINS=[
 ['thorax','thx-002-00.jpg','בית החזה הגרמי במבט אלכסוני',[[57,28,'Manubrium of sternum','החלק העליון של הסטרנום.'],[59,35,'Sternal angle','המפגש בין ה-Manubrium לגוף הסטרנום.'],[61,50,'Body of sternum','החלק האמצעי של הסטרנום.'],[61,60,'Xiphoid process','הקצה התחתון של הסטרנום.'],[60,21,'Rib I','הצלע הראשונה.'],[28,62,'Ribs','הצלעות.'],[51,13,'Superior thoracic aperture','פתח הכניסה לבית החזה (Thoracic inlet).'],[60,69,'Inferior thoracic aperture','הפתח התחתון, שהסרעפת סוגרת.'],[40,77,'Diaphragm','הסרעפת.']]]];
