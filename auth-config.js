/* ===== Student accounts: settings (added 14.12.2026) =====
   Fill this in once, after you create the free Firebase project (see docs/accounts-setup.md).
   While "apiKey" is empty, the site works exactly as before: everyone is a guest, and progress is kept
   in the browser (localStorage). Nothing is sent anywhere.
   These values are NOT secret: Firebase web keys are meant to be in the page. What protects the data is
   the security rules in firestore.rules. */
window.AUTH_CONFIG = {
  firebase: {
    apiKey: "AIzaSyChOrX8jWywUPp6kRvtHeewtirqU948plQ",
    authDomain: "anatomy-atlas-4595d.firebaseapp.com",
    projectId: "anatomy-atlas-4595d",
    appId: "1:1081620413362:web:99e295900d25bf53c342ab"
  },
  // Your Google address. Only this address sees the admin page. Write the same address in firestore.rules.
  adminEmails: ["luli334@gmail.com"],
  // Sign-in options shown to students
  google: true,
  emailPassword: true
};
