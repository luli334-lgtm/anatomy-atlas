/* Atlas: learn by body region (stage 1, 02.12.2026).
   REFERENCES ONLY: no educational text lives here. Every region points at content that already exists:
   - aspects[].refs  : {ch: chapter id, sec: start of an <h3> heading (or "#element-id"), sub?: start of a sub-block inside it}
                       The link opens that exact place in the chapter. The label shown is the real heading from the chapter.
   - aspects[].skel  : names from the skeleton map in chapter 11 (SKD ids)
   - imgs / strips   : slide images already used in the chapters (data/slide-strips.js)
   - practice.spot   : picture-test stations: {t: chapter part of the tag, re?: must match question/answer, not?: must not match}
   - practice.q      : multiple-choice questions: {ch: chapter, re?, not?}
   - practice.t      : flashcards (TERMS): {ch?: chapter tag, re?: must match the term, not?}
   An aspect is shown only if its references exist and their text mentions it (checked by tools/check_regions.js).
   Upper limb / lower limb: only what the joints chapter and the skeleton map already show; hidden items stay hidden.
   Structure cards for a region live in data/atlas-cards.js (stage A, 14.12.2026). */
ATLAS.d.REGIONS=[
 {id:'head',he:'הראש',en:'Head',side:'front',
  aspects:[
   {k:'bones',refs:[{ch:'skull',sec:'שני חלקי הגולגולת'},{ch:'skull',sec:'6 עצמות הכיפה'},{ch:'skull',sec:'עצמות הפנים'},{ch:'skull',sec:'גולגולת תלת-ממד'},{ch:'skull',sec:'של מי הגולגולת'}]},
   {k:'joints',refs:[{ch:'joints',sec:'1. מפרקים פיברוטיים'},{ch:'joints',sec:'מפרקים מיוחדים',sub:'מפרק הלסת'},{ch:'headcav',sec:'מפרק הלסת ושרירי הלעיסה'}]},
   {k:'muscles',refs:[{ch:'headcav',sec:'מפרק הלסת ושרירי הלעיסה'}]},
   {k:'cavities',refs:[{ch:'skull',sec:'הסינוסים'},{ch:'headcav',sec:'ארובת העין'},{ch:'headcav',sec:'האוזן'},{ch:'headcav',sec:'חלל האף'},{ch:'headcav',sec:'גבולות האף'},{ch:'headcav',sec:'הדופן הלטרלית'},{ch:'headcav',sec:'מחיצת האף'},{ch:'headcav',sec:'חלל הפה'},{ch:'headcav',sec:'בלוטות הרוק'}]}],
  strips:[['skull','h:שני חלקי'],['skull','h:עצמות הפנים'],['skull','h:הסינוסים'],['headcav','h:ארובת העין'],['headcav','h:האוזן'],['headcav','h:חלל האף'],['headcav','h:חלל הפה'],['headcav','h:מפרק הלסת']],
  imgs:['joints-p13.jpg','joints-p14.jpg'],
  practice:{spot:[{t:'skull'},{t:'headcav',not:'NECK'},{t:'joints',re:'Suture|Gomphosis|TMJ|מפרק הלסת|דיסק מפרקי'}],
            q:[{ch:'skull'},{ch:'headcav',not:'NECK'}],
            t:[{ch:'skull'},{ch:'headcav',not:'NECK'}]}},
 {id:'neck',he:'הצוואר',en:'Neck',side:'front',
  aspects:[
   {k:'organs',refs:[{ch:'headcav',sec:'הצוואר'},{ch:'headcav',sec:'הלרינקס'},{ch:'headcav',sec:'מנגנוני ההגנה בבליעה'},{ch:'headcav',sec:'הפרינקס'},{ch:'headcav',sec:'מסלול האוויר'}]},
   {k:'bones',refs:[{ch:'spine',sec:'החוליות המיוחדות'},{ch:'spine',sec:'ההבדלים בין האזורים'}]}],
  strips:[['headcav','h:הצוואר'],['headcav','h:הלרינקס'],['headcav','h:הפרינקס'],['headcav','h:מסלול האוויר'],['spine','h:Atlas ו-Axis']],
  practice:{spot:[{t:'headcav',re:'NECK'},{t:'spine',re:'Atlas|Axis|C1|C2|C7|Dens|צוואר|Cervical|Bifid|Transverse foramen'}],
            q:[{ch:'headcav',re:'NECK'},{ch:'spine',re:'Atlas|Axis|C1|C2|C7|Dens|צוואר|Cervical'}],
            t:[{ch:'headcav',re:'NECK'},{ch:'spine',re:'Atlas|Axis|C1|C2|C7|Dens|צוואר|Cervical'}]}},
 {id:'spine',he:'עמוד השדרה',en:'Vertebral column',side:'back',
  aspects:[
   {k:'bones',refs:[{ch:'spine',sec:'האזורים של עמוד השדרה'},{ch:'spine',sec:'החוליה הטיפוסית'},{ch:'spine',sec:'ההבדלים בין האזורים'},{ch:'spine',sec:'החוליות המיוחדות'}]},
   {k:'joints',refs:[{ch:'spine',sec:'המפרקים בין החוליות'},{ch:'spine',sec:'הדיסק הבין-חולייתי'},{ch:'joints',sec:'2. מפרקים סחוסיים'}]},
   {k:'nerves',refs:[{ch:'spine',sec:'חוט השדרה והעצבים'},{ch:'spine',sec:'איפה יוצא כל עצב'},{ch:'spine',sec:'הדלת שדרכה יוצא העצב'},{ch:'spine',sec:'3 חורים'}]},
   {k:'clinical',refs:[{ch:'spine',sec:'מצבים קליניים'}]}],
  strips:[['spine','']],
  practice:{spot:[{t:'spine'},{t:'joints',re:'בין גופי החוליות'}],q:[{ch:'spine'}],t:[{ch:'spine'}]}},
 {id:'torso',he:'בית החזה, הבטן והאגן',en:'Trunk cavities',side:'front',
  aspects:[
   {k:'cavities',refs:[{ch:'cavities',sec:'#cav'}]},
   {k:'joints',refs:[{ch:'joints',sec:'2. מפרקים סחוסיים'}]}],
  strips:[['cavities','#cav']],
  practice:{spot:[{t:'cavities'},{t:'joints',re:'בקדמת האגן'}],q:[{ch:'cavities'}],t:[{ch:'cavities'}]}},
 {id:'thorax',he:'בית החזה',en:'Thorax',side:'front',
  aspects:[
   {k:'bones',refs:[{ch:'thorax',sec:'בית החזה הגרמי'},{ch:'thorax',sec:'כלוב הצלעות'},{ch:'thorax',sec:'גבולות בית החזה'}]},
   {k:'joints',refs:[{ch:'thorax',sec:'כלוב הצלעות'}]},
   {k:'muscles',refs:[{ch:'thorax',sec:'שרירי בית החזה'},{ch:'thorax',sec:'הסרעפת'},{ch:'thorax',sec:'השרירים שעובדים בשאיפה'},{ch:'thorax',sec:'נשיפה'}]}],
  practice:{spot:[{t:'thorax',re:'צלע|rib|Costal|סטרנום|Sternum|Xiphoid|Manubrium|סרעפת|Diaphragm|intercostal|בין-צלעי|Central tendon|hiatus|Caval|Thoracic inlet|Serratus|Pectoralis|Sterno|שרירי העזר|accessory'}],q:[{ch:'thorax',re:'צלע|rib|Costal|סטרנום|Sternum|Xiphoid|Manubrium|סרעפת|Diaphragm|intercostal|בין-צלעי|Central tendon|hiatus|Caval|Thoracic inlet|Serratus|Pectoralis|Sterno|שרירי העזר|accessory'}],t:[{ch:'thorax',re:'צלע|rib|Costal|סטרנום|Sternum|Xiphoid|Manubrium|סרעפת|Diaphragm|intercostal|בין-צלעי|Central tendon|hiatus|Caval|Thoracic inlet|Serratus|Pectoralis|Sterno|שרירי העזר|accessory'}]}},
 {id:'pelvis',he:'האגן',en:'Pelvis',side:'front',
  aspects:[
   {k:'bones',refs:[{ch:'bone',sec:'שמות העצמות והמפרקים בשלד'},{ch:'spine',sec:'החוליות המיוחדות'}],skel:['hipb']},
   {k:'joints',refs:[{ch:'joints',sec:'2. מפרקים סחוסיים'}]},
   {k:'cavities',refs:[{ch:'cavities',sec:'#cav'}]}],
  practice:{spot:[{t:'joints',re:'בקדמת האגן'},{t:'spine',re:'Sacrum|Coccyx|עצם העצה|עצם הזנב'}],q:[{ch:'spine',re:'Sacrum|Coccyx|עצה|זנב'},{ch:'joints',re:'סימפיז|symphys|pubi'},{ch:'cavities',re:'אגן|pelvi'}],t:[{re:'Sacrum|Coccyx|Pelvi|Hip bone|Coxa|Symphysis|Pubi|Ilium|Ischium|אגן'}]}},
 {id:'shoulder',he:'הכתף',en:'Shoulder',side:'front',
  aspects:[
   {k:'joints',refs:[{ch:'joints',sec:'6 סוגי מפרקים סינוביאליים'},{ch:'joints',sec:'הערות המרצה'}]},
   {k:'bones',refs:[{ch:'bone',sec:'שמות העצמות והמפרקים בשלד'}],skel:['clav','acro','scap','spsc','hum','shj']}],
  imgs:['joints-p08.jpg','joints-p09.jpg','joints-p11.jpg'],
  practice:{spot:[{t:'joints',re:'הכתף|Ball & socket'}],q:[{ch:'joints',re:'כתף|shoulder'}],t:[{re:'כתף|Shoulder|Clavicle|Scapula|Acromion|Humerus|בריח|שכמה'}]}},
 {id:'knee',he:'הברך',en:'Knee',side:'front',
  aspects:[
   {k:'joints',refs:[{ch:'joints',sec:'מפרקים מיוחדים',sub:'מפרק הברך'},{ch:'joints',sec:'הערות המרצה'}]},
   {k:'ligaments',refs:[{ch:'joints',sec:'מפרקים מיוחדים',sub:'מפרק הברך'}]},
   {k:'bones',refs:[{ch:'bone',sec:'שמות העצמות והמפרקים בשלד'}],skel:['fem','pat','tib','fib','knee']},
   {k:'clinical',refs:[{ch:'joints',sec:'כשמשהו משתבש'}]}],
  imgs:['joints-p15.jpg','joints-p16.jpg','joints-p17.jpg','joints-p18.jpg'],
  practice:{spot:[{t:'joints',re:'ברך|Femur|Tibia'}],q:[{ch:'joints',re:'ברך|knee|מניסק|menisc|cruciate'}],t:[{re:'ברך|Knee|Patella|Femur|Tibia|Fibula|מניסק|menisc|cruciate'}]}}
];
/* "NECK" in a filter = this list (larynx, pharynx and the rest of the neck section) */
ATLAS.d.REGION_RE={NECK:'לרינקס|Larynx|פרינקס|Pharynx|Epiglott|אפיגלוט|Thyroid|תירואיד|Cricoid|קריקואיד|Arytenoid|Trache|קנה הנשימה|מיתרי הקול|הוושט|esophag|בליעה|Hyoid|צוואר|גרון|לוע'};
