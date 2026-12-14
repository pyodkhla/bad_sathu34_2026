# สาธุ 34 แบดมินตันคู่ · Live scoreboard

เว็บนับคะแนนแบดมินตันคู่แบบสด สไตล์จิบิ ภาษาไทย/อังกฤษ (ค่าเริ่มต้นไทย) เกมเดียว 21 แต้ม เก็บสถิติรายบุคคล
คนดูเปิดลิงก์ได้เลยไม่ต้องล็อกอิน คะแนนอัปเดตพร้อมกันทุกเครื่อง (Firebase Firestore) กรรมการล็อกอินด้วย Google เพื่อนับแต้ม

## ไฟล์
- `index.html` – หน้าเว็บ
- `config.js` – ค่า Firebase และรายชื่ออีเมลกรรมการ
- `firestore.rules` – กฎฐานข้อมูล: ทุกคนอ่านได้ เฉพาะกรรมการเขียนได้
- `matches.json` – ตารางแข่ง 46 คู่ 4 คอร์ท (19 ธ.ค. 2569)

## ตั้งค่าครั้งแรก
1. สร้างโปรเจกต์ที่ https://console.firebase.google.com (ฟรี) แล้วเพิ่ม Web app เอาค่า config ใส่ `config.js`
2. Build > Firestore Database > Create database
3. Build > Authentication > เปิด Google sign-in และเพิ่ม `pyodkhla.github.io` ใน Authorized domains
4. ใส่อีเมลกรรมการใน `config.js` (SCORERS) และใน `firestore.rules` แล้ววาง rules ใน Firestore > Rules > Publish
5. เปิด GitHub Pages: Settings > Pages > Deploy from branch `main` / root
6. เปิดเว็บ ล็อกอินกรรมการ แล้วกด "นำเข้าตารางแข่ง" ครั้งเดียว
