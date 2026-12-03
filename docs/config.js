// ============================================================
// Kenya 2030 team log – settings
// ============================================================

// 1. Firebase: paste the web app config from
//    Firebase console → Project settings → General → Your apps → SDK setup and configuration → Config.
//    Leave as null to save on each device only (good for testing).
export const FIREBASE_CONFIG = { apiKey: "AIzaSyB5Vp_4Vf_ORr5vtDW9ml0VSzhoMt5dqc0", authDomain: "ycyw-humanities-portal.firebaseapp.com", projectId: "ycyw-humanities-portal", storageBucket: "ycyw-humanities-portal.firebasestorage.app", messagingSenderId: "141054228326", appId: "1:141054228326:web:13248804cf5e407a163aa7" };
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

// 3. (No longer used: steps are signed off with a tick box in the teacher view.)
export const TEACHER_CODE = "";

// 4. Teacher view (Home → Teacher login). Only a fingerprint of the admin password is kept here, not the password itself.
//    Each team's password is worked out from the admin password, so the teacher view always shows the right ones.
export const ADMIN_HASH = "d0341eb06f48541666e87e4db25b03c2313a598d8dbe6fb8585fbe49155b567a";

// 5. Fingerprints used to check each team's password (form_case). Do not edit by hand.
export const CODE_CHECKS = {
  "7A_1": "1ab06eba9e1df6d3",
  "7A_2": "5a30bacfa59aa865",
  "7A_3": "8bb0de6f05b0c4df",
  "7A_4": "512e8a9824e6a5b3",
  "7A_5": "732893d492f0baa0",
  "7A_6": "b70e5af806822370",
  "7B_1": "fbc1e2a8e516fb70",
  "7B_2": "a6291d06747dd6fe",
  "7B_3": "ed99926e935addbe",
  "7B_4": "56865a2ec5cdb20f",
  "7B_5": "9d0398c9c886d056",
  "7B_6": "1fbd6a69fbf27ad4",
  "7C_1": "b9e2591a388a4e2d",
  "7C_2": "59864ca57404b007",
  "7C_3": "d49758a6fff325a6",
  "7C_4": "b914adf764c0758c",
  "7C_5": "b7dc861a7eea4d06",
  "7C_6": "e24945709b9e2f19",
  "7D_1": "7a5efdd3ad388029",
  "7D_2": "187fe9b5fa3b7d5a",
  "7D_3": "4269859136c9f21d",
  "7D_4": "4c130d64f19b660e",
  "7D_5": "756cf8e7f0be1ab8",
  "7D_6": "754856deee708a28",
  "7E_1": "a5f200918a4ab737",
  "7E_2": "96ad7bac2be6dc42",
  "7E_3": "d64ba2cf7962b43f",
  "7E_4": "3ed6ced196fbdb2b",
  "7E_5": "3382026fbcbf8bf2",
  "7E_6": "15dd49d15d51e11b",
  "7F_1": "a7e05b55f51e114c",
  "7F_2": "27d822e5619338f8",
  "7F_3": "382bc4573b42372b",
  "7F_4": "be5908e30138e626",
  "7F_5": "bd6666539ac83b3b",
  "7F_6": "5031daf462552597",
  "7G_1": "3d3237fb0b75969a",
  "7G_2": "48f268ca986021b9",
  "7G_3": "33b4a6d03320fa83",
  "7G_4": "a770b6b2a764fb4f",
  "7G_5": "b32c11e727f3bb10",
  "7G_6": "8e3a4e6df94ae3de"
};
