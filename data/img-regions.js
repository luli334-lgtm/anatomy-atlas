/* Areas on slide pictures (added 15.12.2026): shown in the picture viewer next to the text.
   Key = picture name (as in SLM). Coordinates are in the picture's own pixels (see DIM).
   Each area: k = id, t = name on the button (names only from the course material or the labels printed in the slide),
   c = color, d = SVG path, line = drawn as a thick line instead of a filled area,
   how = "how to recognize it" (only from the chapter text, the course material or what is printed on the slide; {gal} = source pill).
   g = group title (areas with the same g are listed together).
   dir = direction arrows on the picture (Anatomical terms from chapter 2).
   links = rows in the chapter text that open this picture with that area: v = page, h = heading text, rows = {area id: text in the first cell}. */
ATLAS.d.IMGREG={
 "hrt-003-00.jpg":{
  intro:'מבט מהצד. הפנים של האדם פונות <b>שמאלה</b>. האזור הירוק הוא המדיאסטינום.',
  dir:{x:760,y:770,up:'Superior',left:'Anterior',right:'Posterior'},
  regs:[
   {g:'הגבולות',k:'sup',t:'סופריורי · Thoracic inlet',c:'#2E8B57',line:1,d:'M350 168 L492 108',how:'הפתח העליון של בית החזה, בין הסטרנום לחוליה הראשונה (I). {gal} מקיפות אותו שתי הצלעות הראשונות.'},
   {g:'הגבולות',k:'ant',t:'אנטריורי · Sternum',c:'#C26B2E',line:1,d:'M352 166 L300 232 L268 320 L248 430',how:'העצם השטוחה בקדמת בית החזה. בתמונה הזו היא בצד <b>שמאל</b>, כי מסתכלים מהצד והפנים פונות שמאלה.'},
   {g:'הגבולות',k:'post',t:'פוסטריורי · עמוד השדרה',c:'#3C6FB4',line:1,d:'M492 108 L500 250 L497 400 L478 470',how:'החוליות הממוספרות I–XII, בצד <b>ימין</b> של התמונה.'},
   {g:'הגבולות',k:'inf',t:'אינפריורי · Diaphragm',c:'#C0392B',line:1,d:'M252 438 Q 330 385 420 412 Q 455 430 470 480',how:'הקו המקושת שסוגר את המדיאסטינום מלמטה. בתמונה של בית החזה מלפנים הוא מסומן בשם Diaphragm.'},
   {g:'החלקים (כמו שמסומן בתמונה)',k:'p-sup',t:'Superior mediastinum',c:'#7D5BA6',d:'M352 168 L492 108 L500 243 L285 243 Z',how:'החלק העליון, מעל הקו שיוצא מה-Sternal angle.'},
   {g:'החלקים (כמו שמסומן בתמונה)',k:'p-ant',t:'Anterior mediastinum',c:'#C26B2E',d:'M285 245 L318 245 L295 275 L278 330 L268 400 L252 430 L262 350 Z',how:'רצועה צרה בין הסטרנום לאזור הכחול.'},
   {g:'החלקים (כמו שמסומן בתמונה)',k:'p-mid',t:'Middle mediastinum',c:'#3C6FB4',d:'M300 262 L330 245 L425 245 L445 278 L440 340 L422 395 L340 402 L292 400 L274 360 L282 300 Z',how:'האזור הכחול באמצע.'},
   {g:'החלקים (כמו שמסומן בתמונה)',k:'p-post',t:'Posterior mediastinum',c:'#2E8B57',d:'M440 245 L500 245 L498 400 L478 470 L455 430 L424 398 L442 340 L447 278 Z',how:'בין האזור הכחול לעמוד השדרה.'}
  ],
  links:[{v:'heart',h:'המדיאסטינום',rows:{sup:'סופריורי',inf:'אינפריורי',ant:'אנטריורי',post:'פוסטריורי'}}]
 },
 "hrt-002-00.jpg":{
  intro:'מבט מלפנים. הצד <b>הימני</b> של האדם מופיע בצד <b>שמאל</b> של התמונה.',
  regs:[
   {k:'med',t:'Mediastinum',c:'#2E8B57',d:'M265 215 L350 215 L353 300 L357 345 L382 410 L372 440 L255 440 L246 410 L262 345 L264 300 Z',how:'העמוד הירוק באמצע, <b>בין שתי הריאות</b>.'},
   {k:'rl',t:'Right lung',c:'#7D5BA6',d:'M258 222 L255 430 L140 448 L122 380 L125 300 L150 250 L200 225 Z',how:'בצד <b>שמאל</b> של התמונה, כי מסתכלים על האדם מלפנים.'},
   {k:'ll',t:'Left lung',c:'#3C6FB4',d:'M358 222 L420 235 L455 280 L470 350 L462 448 L380 438 L362 345 L356 300 Z',how:'בצד <b>ימין</b> של התמונה.'},
   {k:'dia',t:'Diaphragm',c:'#C0392B',d:'M130 450 Q 300 400 465 450 L470 560 L455 650 L360 640 L300 600 L240 640 L120 655 L125 560 Z',how:'השריר בצורת כיפה שמתחת לריאות ולמדיאסטינום. הוא הגבול התחתון.'}
  ]
 },
 "thx-002-00.jpg":{
  intro:'בית החזה מלפנים, עם השמות שמודפסים בתמונה מהמצגת.',
  regs:[
   {k:'ant',t:'קדמי · הסטרנום',c:'#C26B2E',d:'M398 196 L440 190 L470 240 L480 300 L490 420 L472 468 L460 482 L440 440 L426 330 L410 250 Z',how:'Manubrium ו-Body of sternum: העצם באמצע מקדימה. יחד איתה גם הקצוות הקדמיים של הצלעות.'},
   {k:'lat',t:'צידי · צלעות',c:'#3C6FB4',d:'M248 160 L300 132 L245 250 L218 400 L232 560 L252 640 L206 602 L186 450 L186 300 L212 190 Z M484 160 L525 190 L548 245 L572 330 L577 450 L562 562 L546 604 L540 560 L555 440 L550 330 L528 245 Z',how:'הצלעות בשני הצדדים (Ribs).'},
   {k:'post',t:'אחורי · עמוד השדרה',c:'#2E8B57',d:'M325 100 L382 100 L384 128 L326 130 Z M298 650 L360 640 L372 720 L300 722 Z',how:'Vertebral column: רואים אותו למעלה ובתחתית התמונה, מאחורי הצלעות.'},
   {k:'sup',t:'עליון · Thoracic inlet',c:'#7D5BA6',line:1,d:'M285 135 Q 330 100 380 102 Q 440 110 470 160 Q 420 185 380 180 Q 320 170 285 135 Z',how:'Superior thoracic aperture: הפתח שבראש בית החזה, מוקף בצלע הראשונה (Rib I).'},
   {k:'inf',t:'תחתון · Diaphragm',c:'#C0392B',d:'M236 560 L330 598 L332 640 L262 646 L220 600 Z M466 480 L512 500 L546 560 L550 606 L510 592 L470 562 L456 520 Z',how:'Diaphragm: השריר האדום שסוגר את הפתח התחתון (Inferior thoracic aperture).'}
  ],
  links:[{v:'thorax',h:'גבולות בית החזה',rows:{ant:'קדמי',lat:'צידי',post:'אחורי',sup:'עליון',inf:'תחתון'}}]
 },
 "hrt-013-00.jpg":{
  intro:'שרטוט של 4 המדורים. הימין של הלב בצד שמאל של התמונה.',
  regs:[
   {k:'ra',t:'Right atrium',c:'#3C6FB4',d:'M35 365 L398 360 L398 145 L370 100 L300 35 L200 20 L100 50 L40 140 L25 260 Z',how:'למעלה משמאל בתמונה. עלייה: קיר <b>דק</b> {gal}.'},
   {k:'la',t:'Left atrium',c:'#C0392B',d:'M406 360 L775 355 L770 240 L745 130 L690 50 L590 20 L480 50 L410 140 Z',how:'למעלה מימין בתמונה. עלייה: קיר <b>דק</b> {gal}.'},
   {k:'rv',t:'Right ventricle',c:'#2E8B57',d:'M40 370 L398 366 L398 782 L150 540 L60 430 Z',how:'למטה משמאל בתמונה. קיר <b>בינוני</b> {gal}: שולח דם לריאות.'},
   {k:'lv',t:'Left ventricle',c:'#C26B2E',d:'M406 366 L770 360 L720 470 L600 610 L406 782 Z',how:'למטה מימין בתמונה. הקיר <b>הכי עבה</b> {gal}: שולח דם לכל הגוף.'}
  ],
  links:[{v:'heart',h:'מבנה הלב: 4 מדורים',rows:{ra:'Right atrium',rv:'Right ventricle',la:'Left atrium',lv:'Left ventricle'}}]
 },
 "thx-003-00.jpg":{
  intro:'בית החזה הגרמי מלפנים. הסוגריים בצד שמאל של התמונה מסמנים את סוגי הצלעות. הכחול הוא הסחוס (Costal cartilage).',
  regs:[
   {k:'true',t:'True ribs · 1–7',c:'#2E8B57',d:'M300 128 L395 108 L432 108 L520 128 L590 190 L625 260 L640 330 L640 470 L432 470 L432 445 L395 445 L395 470 L196 470 L196 340 L215 250 L250 180 Z',how:'צלעות 1–7, למעלה. מתחברות <b>ישירות</b> לסטרנום, במפרקי ה-sterno-costal. בתמונה: הסחוס הכחול של כל אחת מגיע עד הסטרנום.'},
   {k:'false',t:'False ribs · 8–10',c:'#C26B2E',d:'M196 472 L395 472 L370 500 L330 560 L285 615 L250 628 L212 622 L198 590 Z M432 452 L640 472 L640 600 L606 636 L556 638 L520 600 L480 530 Z',how:'צלעות 8–10. <b>לא ישירות</b>: הן מתחברות לסחוס של צלע 7. בתמונה רואים איך הסחוס הכחול שלהן מתחבר לסחוס שמעליו. (בתמונה מהמצגת הסוגר "False ribs VIII–XII" כולל גם את 11–12.)'},
   {k:'float',t:'Floating ribs · 11–12',c:'#7D5BA6',d:'M212 626 L276 636 L270 674 L220 670 Z M546 640 L608 640 L608 700 L550 700 Z',how:'צלעות 11–12, למטה. <b>לא מתחברות לסטרנום בכלל</b>: הקצה הקדמי שלהן חופשי. בתמונה הן מסומנות "Floating ribs".'}
  ]
 },
 "thx-013-00.jpg":{
  intro:'משמאל: הריאות מלפנים. מימין: הגדלה של הריבוע הקטן, מבחוץ (שמאל) פנימה (ימין).',
  regs:[
   {k:'wall',t:'Chest wall · דופן בית החזה',c:'#B98A57',d:'M462 158 L588 158 L566 538 L462 538 Z',how:'הצלע והשרירים הבין-צלעיים, בצד שמאל של ההגדלה.'},
   {k:'par',t:'Parietal pleura',c:'#3C6FB4',d:'M588 158 L622 158 L603 538 L566 538 Z',how:'השכבה החיצונית: הפס הכחול שצמוד לדופן בית החזה.'},
   {k:'cav',t:'Pleural cavity',c:'#7D5BA6',d:'M622 158 L652 158 L630 538 L603 538 Z',how:'המרווח הצר <b>בין</b> 2 השכבות, עם שכבה דקה של נוזל.'},
   {k:'vis',t:'Visceral pleura',c:'#C0392B',d:'M652 158 L697 158 L672 538 L630 538 Z',how:'השכבה הפנימית: הפס הוורוד שצמוד לריאה.'},
   {k:'lung',t:'Lung · הריאה',c:'#2E8B57',d:'M697 158 L910 158 L910 538 L672 538 Z',how:'רקמת הריאה, בצד ימין של ההגדלה.'}
  ],
  links:[{v:'thorax',h:'הפלאורה',sel:'.lyr-r',rows:{wall:'דופן בית החזה',par:'Parietal pleura',cav:'Pleural cavity',vis:'Visceral pleura',lung:'הריאה'}}]
 },
 "thx-015-00.jpg":{
  intro:'הריאה הימנית והשמאלית במבט מהצד, עם האונות בצבעים והחריצים בקו מקווקו.',
  regs:[
   {g:'אונות',k:'rU',t:'ימין · Upper lobe',c:'#C0392B',d:'M135 280 L150 230 L185 170 L250 148 L290 170 L305 230 L315 290 L300 300 L240 290 L160 282 Z',how:'האונה העליונה של הריאה הימנית, מעל ה-Horizontal fissure.'},
   {g:'אונות',k:'rM',t:'ימין · Middle lobe',c:'#2E8B57',d:'M160 282 L240 290 L300 300 L310 350 L296 432 L250 410 L200 372 L160 300 Z',how:'רק בריאה הימנית: בין ה-Horizontal fissure ל-Oblique fissure.'},
   {g:'אונות',k:'rL',t:'ימין · Lower lobe',c:'#3C6FB4',d:'M135 282 L160 300 L200 372 L250 410 L296 432 L250 452 L180 482 L130 500 L110 440 L105 360 L120 300 Z',how:'האונה התחתונה, מתחת ל-Oblique fissure.'},
   {g:'אונות',k:'lU',t:'שמאל · Upper lobe',c:'#C0392B',d:'M400 300 L410 220 L440 165 L480 150 L520 175 L545 260 L520 300 L480 350 L458 402 L430 388 L405 340 Z',how:'האונה העליונה של הריאה השמאלית. היא כוללת גם את ה-Lingula (הסגול).'},
   {g:'אונות',k:'ling',t:'שמאל · Lingula',c:'#7D5BA6',d:'M405 315 L432 310 L476 350 L458 405 L430 390 L408 352 Z',how:'חלק מהאונה העליונה השמאלית (בתמונה: "part of upper lobe"). בטבלה: ה-Lingular process.'},
   {g:'אונות',k:'lL',t:'שמאל · Lower lobe',c:'#3C6FB4',d:'M546 260 L575 360 L580 470 L585 520 L520 500 L460 482 L430 452 L458 405 L480 350 Z',how:'האונה התחתונה, מתחת ל-Oblique fissure.'},
   {g:'חריצים',k:'hf',t:'ימין · Horizontal fissure',c:'#C26B2E',line:1,d:'M128 278 L170 284 L240 292 L300 300',how:'רק בריאה הימנית. מפריד בין ה-Upper lobe ל-Middle lobe.'},
   {g:'חריצים',k:'rof',t:'ימין · Oblique fissure',c:'#7D5BA6',line:1,d:'M150 286 L200 372 L255 410 L296 432',how:'החריץ האלכסוני. בריאה הימנית הוא מפריד את ה-Lower lobe מהאונות שמעליו.'},
   {g:'חריצים',k:'lof',t:'שמאל · Oblique fissure',c:'#7D5BA6',line:1,d:'M548 258 L512 308 L480 350 L458 405 L440 445',how:'החריץ היחיד בריאה השמאלית. מפריד בין ה-Upper lobe ל-Lower lobe.'}
  ],
  links:[{v:'thorax',h:'האנטומיה של הריאות',rows:{'g:חריצים':'חריצים','g:אונות':'אונות',ling:'מיוחד'}}]
 },
 "hrt-009-00.jpg":{
  intro:'השם של כל שכבה מודפס בתמונה. לחצי על שכבה ותראי לאן הקו מצביע.',
  regs:[
   {k:'fib',t:'Fibrous pericardium',c:'#C0392B',nolab:1,d:'M509 137 H733 V177 H509 Z M598 240 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z M904 575 a88 86 0 1 0 176 0 a88 86 0 1 0 -176 0',how:'השק הפיברוטי, השכבה <b>החיצונית ביותר</b>. בשרטוט העגול (למטה מימין) זו הטבעת הירוקה שבחוץ.'},
   {k:'par',t:'Parietal pericardium',c:'#3C6FB4',nolab:1,d:'M709 220 H929 V258 H709 Z M612 292 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'השכבה החיצונית של ה-Serous pericardium, צמודה ל-Fibrous.'},
   {k:'fl',t:'Pericardial fluid',c:'#7D5BA6',nolab:1,d:'M562 402 H762 V444 H562 Z M616 360 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'{gal} נוזל בין 2 השכבות של ה-Serous שמונע חיכוך.'},
   {k:'vis',t:'Visceral pericardium',c:'#2E8B57',nolab:1,d:'M707 324 H934 V362 H707 Z M626 335 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'השכבה הפנימית של ה-Serous pericardium: עוטפת את הלב עצמו ודבוקה אליו.'}
  ],
  links:[{v:'heart',h:'העטיפות של הלב',sel:'.lyr-r',rows:{fib:'Fibrous pericardium'}}]
 },
 "hrt-012-00.jpg":{
  intro:'דופן הלב בחתך: מבחוץ (ימין, סגול) פנימה (שמאל).',
  regs:[
   {k:'par',t:'Parietal pericardium',c:'#7D5BA6',nolab:1,d:'M399 286 H647 V330 H399 Z M484 412 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'פנימית ל-Fibrous pericardium וצמודה אליו. בתמונה: השכבה הסגולה בחוץ.'},
   {k:'cav',t:'Pericardial cavity',c:'#3C6FB4',nolab:1,d:'M669 842 H881 V888 H669 Z M772 745 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'הרווח הצר בין 2 השכבות של ה-Serous. {gal} יש בו נוזל שמונע חיכוך.'},
   {k:'vis',t:'Visceral pericardium',c:'#2E8B57',nolab:1,d:'M628 372 H876 V416 H628 Z M688 535 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'עוטפת את הלב עצמו, דבוקה אליו: השכבה הדקה על פני השריר.'},
   {k:'myo',t:'Myocardium',c:'#C26B2E',nolab:1,d:'M52 644 H210 V688 H52 Z M392 536 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'שריר הלב: השכבה העבה.'},
   {k:'endo',t:'Endocardium',c:'#C0392B',nolab:1,d:'M156 797 H326 V841 H156 Z M471 676 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'הציפוי הפנימי של חללי הלב. {gal} שכבת אפיתל.'}
  ],
  links:[{v:'heart',h:'העטיפות של הלב',sel:'.lyr-r',rows:{par:'Parietal serous',cav:'נוזל',vis:'Visceral serous',myo:'Myocardium',endo:'Endocardium'}}]
 },
 "hrt-015-00.jpg":{
  intro:'הלב בחתך. כחול = דם שמגיע מהגוף והולך לריאות. אדום = דם שחוזר מהריאות והולך לגוף. החצים הלבנים הם כיוון הזרימה.',
  regs:[
   {g:'נכנס',k:'vc',t:'Vena cava → Right atrium',c:'#3C6FB4',nolab:1,d:'M34 154 H208 V208 H34 Z M386 182 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'הוורידים הנבובים (Superior ו-Inferior vena cava) מביאים דם מהגוף ל-<b>Right atrium</b>.'},
   {g:'נכנס',k:'ra',t:'Right atrium',c:'#5C8FB8',nolab:1,d:'M98 354 H208 V438 H98 Z M386 395 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מקבלת את הדם מה-Vena cava ומעבירה אותו ל-Right ventricle שמתחתיה.'},
   {g:'נכנס',k:'la',t:'Left atrium',c:'#C0392B',nolab:1,d:'M812 334 H924 V418 H812 Z M603 357 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מקבלת דם מהריאות דרך <b>4 Pulmonary veins</b> (2 מכל ריאה. הם לא מסומנים בשם בתמונה הזו).'},
   {g:'יוצא',k:'rv',t:'Right ventricle',c:'#2E8B57',nolab:1,d:'M68 549 H208 V633 H68 Z M496 588 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'שולח את הדם החוצה, ל-Pulmonary trunk.'},
   {g:'יוצא',k:'pa',t:'Pulmonary artery → לריאות',c:'#7D5BA6',nolab:1,d:'M812 249 H929 V333 H812 Z M568 289 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'ה-Pulmonary trunk מתפצל ל-Right ו-Left pulmonary arteries, וכך הדם מגיע לריאות.'},
   {g:'יוצא',k:'lv',t:'Left ventricle',c:'#C26B2E',nolab:1,d:'M812 492 H926 V576 H812 Z M621 533 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'שולח את הדם החוצה, לאבי העורקים (Aorta).'},
   {g:'יוצא',k:'ao',t:'Aorta → לגוף',c:'#A0522D',nolab:1,d:'M812 152 H906 V204 H812 Z M539 182 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'אבי העורקים: מוביל את הדם מה-Left ventricle לכל הגוף.'}
  ],
  links:[{v:'heart',h:'מה נכנס ומה יוצא',rows:{'g:נכנס':'נכנס','g:יוצא':'יוצא'}}]
 },
 "hrt-043-00.jpg":{
  intro:'הלב מלפנים. העורקים הכליליים הם הקווים האדומים על פני הלב.',
  regs:[
   {g:'Right coronary artery (RCA)',k:'rca',t:'RCA',c:'#C0392B',line:1,d:'M492 345 L470 380 L455 410 L430 470 L400 540 L378 620 L380 640',how:'Right coronary artery: יוצא מהאאורטה ויורד בצד ימין של הלב.'},
   {g:'Right coronary artery (RCA)',k:'ra',t:'Right atrium',c:'#5C8FB8',nolab:1,d:'M119 419 H249 V457 H119 Z M328 437 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'ה-RCA מביא אליה דם.'},
   {g:'Right coronary artery (RCA)',k:'rv',t:'Right ventricle',c:'#2E8B57',nolab:1,d:'M98 502 H248 V540 H98 Z M496 522 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'רובו מקבל דם מה-RCA (וחלק מה-LCA).'},
   {g:'Left coronary artery (LCA)',k:'lca',t:'LCA',c:'#C26B2E',line:1,d:'M505 312 L590 302 L650 322 L700 345 L740 360',how:'Left coronary artery: יוצא מהאאורטה ופונה שמאלה.'},
   {g:'Left coronary artery (LCA)',k:'aiva',t:'AIVA',c:'#7D5BA6',line:1,d:'M690 360 L700 420 L708 480 L712 560 L715 640 L712 720',how:'Anterior inter-ventricular artery: יוצא מה-LCA ויורד <b>בין החדרים מקדימה</b>. בתמונה: Anterior interventricular branch.'},
   {g:'Left coronary artery (LCA)',k:'lv',t:'Left ventricle',c:'#A0522D',nolab:1,d:'M864 564 H1000 V602 H864 Z M744 553 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'רובו מקבל דם מה-LCA (וחלק מה-RCA).'}
  ],
  links:[{v:'heart',h:'אספקת הדם לשריר הלב',sel:'thead th',rows:{'g:Right coronary artery (RCA)':'Right coronary','g:Left coronary artery (LCA)':'Left coronary'}}]
 },
 "hrt-027-00.jpg":{
  intro:'הלב מבפנים, עם 4 המסתמים. השם של כל מסתם מודפס בתמונה.',
  regs:[
   {k:'tri',t:'Tricuspid valve',c:'#3C6FB4',nolab:1,d:'M122 516 H246 V580 H122 Z M268 485 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'בין <b>Right atrium</b> ל-<b>Right ventricle</b>. 3 עלעלים.'},
   {k:'bic',t:'Bicuspid (mitral) valve',c:'#C0392B',nolab:1,d:'M594 374 H716 V466 H594 Z M466 398 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'בין <b>Left atrium</b> ל-<b>Left ventricle</b>. 2 עלעלים.'},
   {k:'pul',t:'Pulmonary valve',c:'#7D5BA6',nolab:1,d:'M306 676 H446 V738 H306 Z M354 545 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'בין <b>Right ventricle</b> ל-<b>Pulmonary trunk</b>. Semilunar.'},
   {k:'aor',t:'Aortic valve',c:'#C26B2E',nolab:1,d:'M560 190 H714 V230 H560 Z M491 272 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'בין <b>Left ventricle</b> ל-<b>Aorta</b>. Semilunar.'}
  ],
  links:[{v:'heart',h:'מסתמי הלב',rows:{tri:'Tricuspid',bic:'Bicuspid',pul:'Pulmonary',aor:'Aortic'}}]
 },
 "hrt-017-00.jpg":{
  intro:'ה-Right atrium פתוח, במבט מלפנים. לחצי על שם כדי לראות לאן הקו מצביע.',
  regs:[
   {g:'נכנס לעלייה',k:'svc',t:'Superior vena cava',c:'#3C6FB4',nolab:1,d:'M78 216 H230 V250 H78 Z M341 232 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מביא לעלייה הימנית דם מכל מה שמעל הסרעפת. {gal}'},
   {g:'נכנס לעלייה',k:'ivc',t:'Inferior vena cava',c:'#5C8FB8',nolab:1,d:'M132 596 H272 V630 H132 Z M348 612 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מביא לעלייה הימנית דם מכל מה שמתחת לסרעפת. {gal}'},
   {g:'נכנס לעלייה',k:'ocs',t:'Opening of coronary sinus',c:'#7D5BA6',nolab:1,d:'M512 666 H722 V700 H512 Z M446 548 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'כאן נשפך ה-<b>Coronary sinus</b>, הוריד הגדול שמנקז את הדם משריר הלב, לעלייה הימנית.'},
   {g:'מבנים בתמונה',k:'aur',t:'Right auricle',c:'#C26B2E',nolab:1,d:'M674 226 H778 V260 H674 Z M481 283 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מסומן בתמונה מהמצגת. ההסבר: לא מופיע במצגת ובסיכומים.'},
   {g:'מבנים בתמונה',k:'fo',t:'Fossa ovalis',c:'#2E8B57',nolab:1,d:'M122 534 H224 V568 H122 Z M359 465 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מסומן בתמונה מהמצגת. ההסבר: לא מופיע במצגת ובסיכומים.'},
   {g:'מבנים בתמונה',k:'cri',t:'Crista terminalis',c:'#A0522D',nolab:1,d:'M70 384 H234 V418 H70 Z M304 400 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מסומן בתמונה מהמצגת. ההסבר: לא מופיע במצגת ובסיכומים.'},
   {g:'מבנים בתמונה',k:'mp',t:'Musculi pectinati',c:'#C0392B',nolab:1,d:'M66 464 H238 V498 H66 Z M266 478 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z',how:'מסומן בתמונה מהמצגת. ההסבר: לא מופיע במצגת ובסיכומים.'}
  ]
 },
 "ribs-schema.svg":{
  src:'img/ribs-schema.svg',cap:'תרשים פשוט: צד אחד של בית החזה מלפנים',
  intro:'כל צלע (בז\'), והסחוס שלה (כחול). שימי לב לאן הסחוס מגיע: ישר לסטרנום, לסחוס של צלע 7, או לשום מקום.',
  regs:[
   {k:'true',t:'True ribs · 1–7',l:'True ribs',lx:200,ly:124,c:'#2E8B57',line:1,d:'M64 34 Q207.0 50 350 42 M350 42 Q401.0 46 452 52 M64 68 Q207.0 84 350 76 M350 76 Q401.0 80 452 92 M64 102 Q207.0 118 350 110 M350 110 Q401.0 114 452 132 M64 136 Q207.0 152 350 144 M350 144 Q401.0 148 452 172 M64 170 Q207.0 186 350 178 M350 178 Q401.0 182 452 212 M64 204 Q207.0 220 350 212 M350 212 Q401.0 216 452 252 M64 238 Q207.0 254 350 246 M350 246 Q401.0 250 452 292',how:'צלעות 1–7. הסחוס של כל אחת מגיע <b>ישירות לסטרנום</b> (במפרקי ה-sterno-costal).'},
   {k:'false',t:'False ribs · 8–10',l:'False ribs',lx:200,ly:296,c:'#C26B2E',line:1,d:'M64 272 Q204.5 288 345 280 M345 280 Q363 276.9475 406.1 265.9 M64 306 Q193.0 322 322 314 M322 314 Q340 291.64750000000004 395.9 261.3 M64 340 Q180.0 356 296 348 M296 348 Q314 306.72749999999996 385.7 257.5',how:'צלעות 8–10. <b>לא ישירות</b>: הסחוס שלהן מתחבר <b>לסחוס של צלע 7</b>, ולא לסטרנום.'},
   {k:'float',t:'Floating ribs · 11–12',l:'Floating ribs',lx:120,ly:404,c:'#7D5BA6',line:1,d:'M64 374 Q139.5 390 215 382  M64 408 Q117.0 424 170 416 ',how:'צלעות 11–12. <b>לא מתחברות לסטרנום בכלל</b>: הקצה הקדמי חופשי, בלי סחוס שמחבר אותן.'}
  ],
  links:[{v:'thorax',h:'כלוב הצלעות',rows:{true:'True ribs',false:'False ribs',float:'Floating ribs'}}]
 }
};
