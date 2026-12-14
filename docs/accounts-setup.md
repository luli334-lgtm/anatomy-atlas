# הפעלת החשבונות האישיים (Firebase) – 5 שלבים

עד שהשלבים האלה נעשים, האתר עובד כמו היום: כל מי שנכנס הוא אורחת, וההתקדמות נשמרת בדפדפן שלה.

1. **פותחים פרויקט:** נכנסים ל-https://console.firebase.google.com עם חשבון Google. לוחצים "Create a project", נותנים שם (למשל anatomy-atlas), מכבים את Google Analytics ולוחצים Create.
2. **מפעילים התחברות:** בתפריט: Build ← Authentication ← Get started.
   - בלשונית Sign-in method מפעילים את **Google**, ואם רוצים גם את **Email/Password**.
   - בלשונית Settings ← Authorized domains מוסיפים: `luli334-lgtm.github.io`
3. **פותחים מסד נתונים:** Build ← Firestore Database ← Create database. בוחרים מיקום באירופה (למשל `eur3`) ו-**Production mode**.
4. **מדביקים את כללי האבטחה:** ב-Firestore ← לשונית Rules. מוחקים את מה שיש, מדביקים את כל התוכן של הקובץ `firestore.rules`, ובשורה `['ADMIN@gmail.com']` כותבים את כתובת ה-Gmail שלך באותיות קטנות. לוחצים Publish.
5. **מעבירים את המפתחות:** גלגל השיניים ← Project settings ← למטה "Your apps" ← סמל `</>` (Web). נותנים שם ולוחצים Register app. מופיע קטע `firebaseConfig`.
   - מעתיקים ממנו 4 ערכים: `apiKey`, `authDomain`, `projectId`, `appId`.
   - מדביקים אותם בקובץ `auth-config.js`, ובשורה `adminEmails` כותבים את כתובת ה-Gmail שלך.
   - אפשר גם פשוט לשלוח אותם לClaude, והוא ידביק.

## מה כדאי לדעת
- המפתחות האלה **לא סודיים**. הם נועדו להופיע בדף. מה שמגן על הנתונים הוא כללי האבטחה משלב 4.
- כל סטודנט קורא ומשנה רק את ההתקדמות של עצמו. רק הכתובת שלך רואה את "דף מנהלת" (`#admin`).
- בדף מנהלת אפשר להפעיל "רק סטודנטים מאושרים" ולהוסיף כתובות לרשימה.
- **הפרקים עצמם נשארים פתוחים לכולם.** החשבונות שומרים את ההתקדמות האישית, ולא נועלים את התוכן.
- התוכנית החינמית של Firebase (Spark) מספיקה בשפע לכיתה.
