// ใส่ค่า config จาก Firebase Console > Project settings > Your apps > Web app
// ค่าเหล่านี้เปิดเผยได้ (ไม่ใช่รหัสลับ) ความปลอดภัยมาจาก firestore.rules
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: ""
};
// อีเมล Google ของกรรมการที่นับแต้มได้ (ต้องตรงกับใน firestore.rules)
window.SCORERS = [];
