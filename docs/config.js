// ============================================================
// Kenya 2030 team log – settings
// ============================================================

// 1. Firebase: paste the web app config from
//    Firebase console → Project settings → General → Your apps → SDK setup and configuration → Config.
//    Leave as null to save on each device only (good for testing).
export const FIREBASE_CONFIG = null;
/* Example:
export const FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
*/

// 2. Firestore collection. One document per team, named form_case, e.g. "7C_2".
export const COLLECTION = "kenya2030";

// 3. Code the teacher types to sign off a step on the checklist.
export const TEACHER_CODE = "kenya2030";
