# 🚌 ระบบจองตั๋วขนส่งมวลชน จังหวัดมหาสารคาม

ระบบจองตั๋วขนส่งออนไลน์และออฟไลน์แบบครบวงจร พร้อมใช้งานจริง

## 📋 สารบัญ
1. [ภาพรวมระบบ](#ภาพรวมระบบ)
2. [ฟีเจอร์หลัก](#ฟีเจอร์หลัก)
3. [โครงสร้างระบบ](#โครงสร้างระบบ)
4. [การติดตั้ง](#การติดตั้ง)
5. [การใช้งาน](#การใช้งาน)
6. [ฐานข้อมูล](#ฐานข้อมูล)
7. [คู่มือผู้ใช้](#คู่มือผู้ใช้)
8. [คู่มือแอดมิน](#คู่มือแอดมิน)
9. [การพัฒนาต่อยอด](#การพัฒนาต่อยอด)

---

## 🎯 ภาพรวมระบบ

ระบบจองตั๋วขนส่งมวลชนจังหวัดมหาสารคาม เป็นระบบจองตั๋วออนไลน์แบบครบวงจรที่ออกแบบมาเพื่อ:
- ให้บริการจองตั๋วออนไลน์ผ่านเว็บไซต์
- รองรับการจองหน้าเคาน์เตอร์
- จัดการข้อมูลการจองและรอบเดินรถ
- ติดตามสถานะการชำระเงิน
- แสดงจำนวนที่นั่งว่างแบบ Real-time

---

## ✨ ฟีเจอร์หลัก

### สำหรับผู้ใช้ทั่วไป (index.html)
- ✅ **ระบบสมัครสมาชิก/เข้าสู่ระบบ**
  - สมัครสมาชิกด้วยอีเมลและรหัสผ่าน
  - เก็บข้อมูลผู้ใช้อย่างปลอดภัย

- 🎫 **จองตั๋วออนไลน์**
  - เลือกเส้นทาง วันที่ เวลาเดินทาง
  - ระบุจำนวนผู้โดยสารและประเภท
  - แสดงที่นั่งว่างแบบ Real-time
  - คำนวณราคาอัตโนมัติ

- 💳 **ช่องทางชำระเงิน**
  - ชำระที่เคาน์เตอร์
  - ชำระออนไลน์

- 📋 **จัดการตั๋วของฉัน**
  - ดูประวัติการจอง
  - ยกเลิกการจอง (ก่อนเวลาเดินทาง)
  - ตรวจสอบสถานะการชำระเงิน

- 🗺️ **ข้อมูลเส้นทาง**
  - รายละเอียดเส้นทางทั้งหมด
  - ระยะทาง เวลาเดินทาง ค่าโดยสาร

### สำหรับเจ้าหน้าที่ (counter.html)
- 🏢 **หน้าเคาน์เตอร์**
  - จองตั๋วหน้าเคาน์เตอร์
  - ไม่ต้องสมัครสมาชิก
  - ออกใบเสร็จอัตโนมัติ
  - พิมพ์ใบเสร็จได้ทันที

- 🔍 **ค้นหาการจอง**
  - ค้นหาด้วยรหัสการจอง
  - ค้นหาด้วยชื่อผู้โดยสาร
  - ค้นหาด้วยเบอร์โทร

- 📊 **Dashboard**
  - การจองวันนี้
  - รายได้วันนี้
  - สถิติการจอง

- 🚌 **จัดการรอบเดินรถ**
  - ดูจำนวนที่จองแต่ละรอบ
  - ตรวจสอบที่นั่งว่าง
  - แสดงกราฟเปอร์เซ็นต์ที่นั่ง

---

## 🏗️ โครงสร้างระบบ

```
transport-booking-system/
│
├── index.html           # หน้าหลักสำหรับผู้ใช้ทั่วไป
├── counter.html         # หน้าเคาน์เตอร์สำหรับเจ้าหน้าที่
├── styles.css           # CSS ทั้งหมด
├── app.js               # JavaScript หลักของระบบ
├── counter.js           # JavaScript สำหรับเคาน์เตอร์
└── README.md            # เอกสารนี้
```

### ไฟล์หลัก

**index.html** - หน้าเว็บสำหรับผู้ใช้ทั่วไป
- Hero Section
- ฟอร์มจองตั๋ว
- แสดงตั๋วของฉัน
- ข้อมูลเส้นทาง
- Modal สำหรับ Login/Register

**counter.html** - หน้าเว็บสำหรับเจ้าหน้าที่
- Dashboard สถิติ
- ฟอร์มจองหน้าเคาน์เตอร์
- ค้นหาการจอง
- จัดการรอบเดินรถ
- ออกและพิมพ์ใบเสร็จ

**styles.css** - รวม CSS ทั้งหมด
- Modern design with gradients
- Responsive layout
- Animations
- Print styles for receipts

**app.js** - จัดการ Logic หลัก
- Database class (LocalStorage)
- User authentication
- Booking management
- Schedule management

**counter.js** - เฉพาะหน้าเคาน์เตอร์
- Counter booking
- Dashboard updates
- Receipt generation

---

## 🚀 การติดตั้ง

### ขั้นตอนที่ 1: ดาวน์โหลดไฟล์
ดาวน์โหลดไฟล์ทั้งหมด:
- index.html
- counter.html
- styles.css
- app.js
- counter.js

### ขั้นตอนที่ 2: เปิดใช้งาน

**วิธีที่ 1: เปิดไฟล์โดยตรง**
```bash
# เปิดหน้าผู้ใช้
open index.html

# เปิดหน้าเคาน์เตอร์
open counter.html
```

**วิธีที่ 2: ใช้ Web Server (แนะนำ)**
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

จากนั้นเปิดเบราว์เซอร์:
- หน้าผู้ใช้: http://localhost:8000/index.html
- หน้าเคาน์เตอร์: http://localhost:8000/counter.html

### ขั้นตอนที่ 3: ทดสอบระบบ

**ทดสอบหน้าผู้ใช้:**
1. สมัครสมาชิกใหม่
2. เข้าสู่ระบบ
3. จองตั๋ว
4. ตรวจสอบตั๋วของฉัน

**ทดสอบหน้าเคาน์เตอร์:**
1. เปิด counter.html
2. จองตั๋วหน้าเคาน์เตอร์
3. ดู Dashboard
4. ค้นหาการจอง

---

## 💾 ฐานข้อมูล

ระบบใช้ **LocalStorage** เป็นฐานข้อมูล ซึ่งเก็บข้อมูลในเบราว์เซอร์

### โครงสร้างข้อมูล

#### 1. Users (users)
```javascript
{
  id: "U1234567890",
  name: "นายทดสอบ ระบบ",
  email: "test@example.com",
  phone: "0812345678",
  password: "hashed_password",
  createdAt: "2026-02-14T10:00:00.000Z"
}
```

#### 2. Bookings (bookings)
```javascript
{
  id: "B1234567890" or "C1234567890", // B = Online, C = Counter
  userId: "U1234567890" or "COUNTER",
  userName: "นายทดสอบ ระบบ",
  userPhone: "0812345678",
  scheduleId: "s1-1",
  routeId: "1",
  routeName: "มหาสารคาม - กันทรวิชัย",
  from: "มหาสารคาม",
  to: "กันทรวิชัย",
  date: "2026-02-15",
  time: "08:00",
  passengers: 2,
  passengerType: "ผู้ใหญ่ (เต็มราคา)",
  price: 25,
  total: 50,
  status: "pending" | "paid" | "cancelled",
  createdAt: "2026-02-14T10:00:00.000Z",
  paymentDeadline: "2026-02-14T12:00:00.000Z",
  bookingType: "online" | "counter"
}
```

#### 3. Schedules (schedules)
```javascript
{
  id: "s1-1",
  routeId: "1",
  time: "06:00",
  capacity: 40,
  booked: 15
}
```

### การจัดการข้อมูล

**เข้าถึงข้อมูล:**
```javascript
// ดูข้อมูลทั้งหมด
console.log(localStorage.getItem('users'));
console.log(localStorage.getItem('bookings'));
console.log(localStorage.getItem('schedules'));
```

**ลบข้อมูล:**
```javascript
// ลบข้อมูลทั้งหมด (Reset ระบบ)
localStorage.clear();

// ลบเฉพาะบางอย่าง
localStorage.removeItem('bookings');
```

**Export ข้อมูล:**
```javascript
// Copy ข้อมูลไปใช้ที่อื่น
const data = {
  users: JSON.parse(localStorage.getItem('users')),
  bookings: JSON.parse(localStorage.getItem('bookings')),
  schedules: JSON.parse(localStorage.getItem('schedules'))
};
console.log(JSON.stringify(data, null, 2));
```

---

## 📖 คู่มือผู้ใช้

### การสมัครสมาชิก

1. เปิด **index.html**
2. คลิกปุ่ม **"สมัครสมาชิก"**
3. กรอกข้อมูล:
   - ชื่อ-นามสกุล
   - อีเมล
   - เบอร์โทรศัพท์
   - รหัสผ่าน (อย่างน้อย 6 ตัว)
   - ยืนยันรหัสผ่าน
4. คลิก **"สมัครสมาชิก"**

### การจองตั๋ว

1. **เข้าสู่ระบบ**
2. ไปที่ส่วน **"จองตั๋วเดินทาง"**
3. เลือกข้อมูล:
   - เส้นทาง
   - วันที่เดินทาง
   - เวลาเดินทาง (เห็นที่นั่งว่าง)
   - จำนวนผู้โดยสาร
   - ประเภทผู้โดยสาร
4. ตรวจสอบสรุปการจอง
5. คลิก **"ยืนยันการจอง"**
6. เลือกช่องทางชำระเงิน

### การดูตั๋วของฉัน

1. เข้าสู่ระบบ
2. คลิกที่แท็บ **"ตั๋วของฉัน"**
3. ดูรายการจองทั้งหมด
4. สามารถ:
   - ชำระเงิน (ถ้ายังไม่ชำระ)
   - ยกเลิกการจอง

### ส่วนลดพิเศษ

- **เด็ก/ผู้สูงอายุ**: ลด 50%
- **นักเรียน/นักศึกษา**: ลด 20%
- **ผู้ใหญ่**: เต็มราคา

---

## 👨‍💼 คู่มือแอดมิน/เจ้าหน้าที่

### การเปิดหน้าเคาน์เตอร์

เปิดไฟล์ **counter.html** ในเบราว์เซอร์

### การจองหน้าเคาน์เตอร์

1. ไปที่แท็บ **"จองตั๋วใหม่"**
2. กรอกข้อมูล:
   - ชื่อผู้โดยสาร
   - เบอร์โทร
   - เส้นทาง
   - วันที่เดินทาง
   - เวลาเดินทาง
   - จำนวนผู้โดยสาร
   - ประเภทผู้โดยสาร
3. ตรวจสอบสรุปการจอง
4. คลิก **"ยืนยันและออกตั๋ว"**
5. ใบเสร็จจะปรากฏขึ้น
6. คลิก **"พิมพ์ใบเสร็จ"** เพื่อพิมพ์

### การค้นหาการจอง

1. ไปที่แท็บ **"ค้นหาการจอง"**
2. ใส่ข้อมูลค้นหา:
   - รหัสการจอง (B... หรือ C...)
   - ชื่อผู้โดยสาร
   - เบอร์โทร
3. คลิก **"ค้นหา"**
4. ดูผลลัพธ์และจัดการ

### การดู Dashboard

Dashboard แสดง:
- 📊 การจองวันนี้
- ✅ ชำระแล้ว
- ⏳ รอชำระ
- 💰 รายได้วันนี้

อัพเดทอัตโนมัติเมื่อมีการจองใหม่

### การจัดการรอบเดินรถ

1. ไปที่แท็บ **"จัดการรอบเดินรถ"**
2. เลือกเส้นทาง (หรือดูทั้งหมด)
3. ดูข้อมูล:
   - ความจุ
   - จองแล้ว
   - ที่นั่งว่าง
   - เปอร์เซ็นต์การจอง (กราฟ)

---

## 🔧 การพัฒนาต่อยอด

### เชื่อมต่อฐานข้อมูลจริง

แทนที่ LocalStorage ด้วย:

**Backend API (Node.js + Express + MongoDB):**

```javascript
// app.js - แก้ไขส่วน Database class
class Database {
  async createBooking(bookingData) {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    });
    return await response.json();
  }
  
  async getUserBookings(userId) {
    const response = await fetch(`/api/bookings/user/${userId}`);
    return await response.json();
  }
}
```

### เพิ่ม Payment Gateway

**Omise, 2C2P, หรือ PromptPay:**

```javascript
async function payOnline() {
  const bookingId = document.getElementById('confirmBookingId').textContent;
  
  // เรียก Payment Gateway API
  const paymentResponse = await processPayment({
    bookingId: bookingId,
    amount: totalAmount,
    method: 'promptpay'
  });
  
  if (paymentResponse.success) {
    db.updateBookingStatus(bookingId, 'paid');
    showNotification('ชำระเงินสำเร็จ!', 'success');
  }
}
```

### เพิ่มการแจ้งเตือน

**Email Notifications:**
```javascript
// ส่งอีเมลยืนยันการจอง
await sendEmail({
  to: user.email,
  subject: 'ยืนยันการจองตั๋ว',
  body: bookingDetails
});
```

**SMS Notifications:**
```javascript
// ส่ง SMS แจ้งเตือน
await sendSMS({
  to: user.phone,
  message: `รหัสจอง: ${bookingId}`
});
```

### เพิ่ม QR Code

```javascript
// สร้าง QR Code บนตั๋ว
const QRCode = require('qrcode');
const qrCode = await QRCode.toDataURL(bookingId);

// แสดงบนใบเสร็จ
<img src="${qrCode}" alt="QR Code" />
```

### รายงานและสถิติ

```javascript
// สร้างรายงาน Excel
function generateReport() {
  const bookings = db.getAllBookings();
  // ใช้ library เช่น xlsx
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(bookings);
  XLSX.utils.book_append_sheet(workbook, worksheet, "Bookings");
  XLSX.writeFile(workbook, "report.xlsx");
}
```

---

## 📱 การปรับให้ใช้งานกับมือถือ

ระบบนี้รองรับ Responsive Design แล้ว แต่สามารถพัฒนาเป็น Mobile App ได้:

**Progressive Web App (PWA):**
```javascript
// service-worker.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('transport-v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/styles.css',
        '/app.js'
      ]);
    })
  );
});
```

---

## 🔒 ความปลอดภัย

### แนะนำสำหรับการใช้งานจริง:

1. **เข้ารหัสรหัสผ่าน**
```javascript
// ใช้ bcrypt แทน plain text
const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash(password, 10);
```

2. **HTTPS**
ใช้ SSL Certificate สำหรับเว็บไซต์

3. **JWT Token**
```javascript
const jwt = require('jsonwebtoken');
const token = jwt.sign({ userId: user.id }, SECRET_KEY);
```

4. **Input Validation**
ตรวจสอบข้อมูลก่อนบันทึก

5. **Rate Limiting**
จำกัดการ request ต่อนาที

---

## 🎨 การปรับแต่ง UI

### เปลี่ยนสีธีม
แก้ไขใน **styles.css:**
```css
:root {
    --primary-color: #2563eb;      /* สีหลัก */
    --secondary-color: #7c3aed;    /* สีรอง */
    --success-color: #10b981;      /* สีสำเร็จ */
    --danger-color: #ef4444;       /* สีอันตราย */
}
```

### เปลี่ยนฟอนต์
```html
<link href="https://fonts.googleapis.com/css2?family=Prompt&display=swap" rel="stylesheet">
```
```css
body {
    font-family: 'Prompt', sans-serif;
}
```

---

## 🐛 การแก้ปัญหา

### ปัญหาที่พบบ่อย

**1. ข้อมูลหาย**
- เช็คว่ากด Clear Cache หรือไม่
- LocalStorage มีข้อจำกัด 5-10 MB

**2. ที่นั่งไม่อัพเดท**
- Refresh หน้าเว็บ (F5)
- ปิดเปิดเบราว์เซอร์ใหม่

**3. พิมพ์ใบเสร็จไม่ได้**
- ตรวจสอบ Printer Settings
- ตรวจสอบ CSS @media print

---

## 📞 การสนับสนุน

หากมีปัญหาหรือข้อสงสัย:
- ดูคู่มือนี้อีกครั้ง
- ตรวจสอบ Console ในเบราว์เซอร์ (F12)
- ติดต่อผู้พัฒนาระบบ

---

## 📄 License

ระบบนี้พัฒนาเพื่อใช้งานจริงในการจองตั๋วขนส่งมวลชน
สามารถนำไปปรับแต่งและใช้งานได้ตามต้องการ

---

## 🙏 ขอบคุณ

ขอบคุณที่ใช้งานระบบจองตั๋วขนส่งมวลชนจังหวัดมหาสารคาม
หวังว่าระบบนี้จะช่วยอำนวยความสะดวกให้กับผู้ใช้บริการทุกท่าน

---

**เวอร์ชัน:** 1.0.0  
**วันที่อัพเดท:** 14 กุมภาพันธ์ 2569  
**ผู้พัฒนา:** MSK Transport Team