/* ===== Student accounts: settings (added 14.12.2026) =====
   Fill this in once, after you create the free Firebase project (see docs/accounts-setup.md).
   While "apiKey" is empty, the site works exactly as before: everyone is a guest, and progress is kept
   in the browser (localStorage). Nothing is sent anywhere.
   These values are NOT secret: Firebase web keys are meant to be in the page. What protects the data is
   the security rules in firestore.rules. */
window.AUTH_CONFIG = {
  firebase: {
    apiKey: "",            // e.g. "AIza..."
    authDomain: "",        // e.g. "anatomy-atlas-12345.firebaseapp.com"
    projectId: "",         // e.g. "anatomy-atlas-12345"
    appId: ""              // e.g. "1:1234567890:web:abc123"
  },
  // Your Google address. Only this address sees the admin page. Write the same address in firestore.rules.
  adminEmails: [""],
  // Sign-in options shown to students
  google: true,
  emailPassword: true
};
