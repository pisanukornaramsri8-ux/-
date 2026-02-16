# 🚀 คู่มือการนำไปใช้งานจริง (Deployment Guide)

## 📋 สารบัญ
1. [ภาพรวม](#ภาพรวม)
2. [ข้อกำหนดระบบ](#ข้อกำหนดระบบ)
3. [วิธีการติดตั้ง](#วิธีการติดตั้ง)
4. [การ Deploy แบบต่างๆ](#การ-deploy-แบบต่างๆ)
5. [การตั้งค่า SSL](#การตั้งค่า-ssl)
6. [การเชื่อมฐานข้อมูลจริง](#การเชื่อมฐานข้อมูลจริง)
7. [การบำรุงรักษา](#การบำรุงรักษา)
8. [การแก้ปัญหา](#การแก้ปัญหา)

---

## 🎯 ภาพรวม

ระบบนี้สามารถนำไปใช้งานได้ 3 แบบ:

### 1. ใช้งานทดสอบ (Development)
- เปิดไฟล์ HTML โดยตรงบนเบราว์เซอร์
- ใช้ LocalStorage เป็นฐานข้อมูล
- เหมาะสำหรับทดสอบและพัฒนา

### 2. ใช้งานจริงขนาดเล็ก (Small Production)
- Deploy บน Web Server (Apache, Nginx)
- ใช้ LocalStorage เป็นฐานข้อมูล
- เหมาะสำหรับองค์กรขนาดเล็ก

### 3. ใช้งานจริงขนาดใหญ่ (Enterprise Production)
- Deploy บน Cloud (AWS, Google Cloud, Azure)
- เชื่อมต่อ Database จริง (MySQL, PostgreSQL)
- เพิ่ม Backend API (Node.js, PHP, Python)
- เหมาะสำหรับองค์กรขนาดใหญ่

---

## 💻 ข้อกำหนดระบบ

### สำหรับผู้ใช้:
- **เบราว์เซอร์:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **อุปกรณ์:** คอมพิวเตอร์, แท็บเล็ต, มือถือ
- **อินเทอร์เน็ต:** 2 Mbps ขึ้นไป

### สำหรับเซิร์ฟเวอร์:
- **CPU:** 2 Core ขึ้นไป
- **RAM:** 2 GB ขึ้นไป
- **Storage:** 10 GB ขึ้นไป
- **OS:** Linux (Ubuntu 20.04+), Windows Server 2019+

---

## 📦 วิธีการติดตั้ง

### ขั้นตอนที่ 1: เตรียมไฟล์

ดาวน์โหลดไฟล์ทั้งหมด:
```
transport-booking-system/
├── index.html          # หน้าผู้ใช้
├── counter.html        # หน้าเคาน์เตอร์
├── admin.html          # หน้าแอดมิน (ใหม่!)
├── styles.css          # CSS
├── app.js              # JavaScript หลัก
├── counter.js          # JavaScript เคาน์เตอร์
├── admin.js            # JavaScript แอดมิน (ใหม่!)
├── README.md           # คู่มือ
└── database_schema.sql # Schema ฐานข้อมูล
```

### ขั้นตอนที่ 2: ทดสอบบนเครื่องตัวเอง

**วิธีที่ 1: เปิดไฟล์โดยตรง**
```bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
```

**วิธีที่ 2: ใช้ Python Web Server**
```bash
cd transport-booking-system
python -m http.server 8000

# เปิดเบราว์เซอร์ไปที่
# http://localhost:8000/index.html
# http://localhost:8000/counter.html
# http://localhost:8000/admin.html
```

**วิธีที่ 3: ใช้ Node.js**
```bash
npx http-server -p 8000

# หรือติดตั้ง live-server
npm install -g live-server
live-server --port=8000
```

---

## 🌐 การ Deploy แบบต่างๆ

### 1. Deploy บน Shared Hosting (ง่ายที่สุด)

**เหมาะสำหรับ:** SME, หน่วยงานราชการขนาดเล็ก

**ขั้นตอน:**

1. **ซื้อ Shared Hosting**
   - แนะนำ: Hostinger, Niagahoster, SiteGround
   - ราคา: 50-200 บาท/เดือน

2. **Upload ไฟล์**
   ```
   - เข้า cPanel
   - ไปที่ File Manager
   - เข้าโฟลเดอร์ public_html
   - Upload ไฟล์ทั้งหมด
   ```

3. **ตั้งค่าโดเมน**
   ```
   - กำหนดโดเมน เช่น transport.msk.go.th
   - ชี้ DNS ไปที่ Hosting
   ```

4. **เข้าใช้งาน**
   ```
   https://transport.msk.go.th/index.html
   https://transport.msk.go.th/counter.html
   https://transport.msk.go.th/admin.html
   ```

---

### 2. Deploy บน VPS (แนะนำ)

**เหมาะสำหรับ:** องค์กรขนาดกลาง-ใหญ่

#### 2.1 ติดตั้ง Nginx บน Ubuntu

```bash
# 1. อัพเดทระบบ
sudo apt update
sudo apt upgrade -y

# 2. ติดตั้ง Nginx
sudo apt install nginx -y

# 3. เปิด Firewall
sudo ufw allow 'Nginx Full'
sudo ufw enable

# 4. สร้างโฟลเดอร์
sudo mkdir -p /var/www/transport
sudo chown -R $USER:$USER /var/www/transport

# 5. Upload ไฟล์
# ใช้ FileZilla, WinSCP, หรือ scp
scp -r * user@server:/var/www/transport/

# 6. ตั้งค่า Nginx
sudo nano /etc/nginx/sites-available/transport
```

**ไฟล์ config ของ Nginx:**
```nginx
server {
    listen 80;
    server_name transport.msk.go.th;
    
    root /var/www/transport;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    # Cache static files
    location ~* \.(css|js|jpg|jpeg|png|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript application/json;
}
```

```bash
# 7. Enable site
sudo ln -s /etc/nginx/sites-available/transport /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# 8. ตรวจสอบ
curl http://localhost
```

---

#### 2.2 ติดตั้ง Apache บน Ubuntu

```bash
# 1. ติดตั้ง Apache
sudo apt install apache2 -y

# 2. เปิด Firewall
sudo ufw allow 'Apache Full'

# 3. สร้างโฟลเดอร์
sudo mkdir -p /var/www/transport
sudo chown -R $USER:$USER /var/www/transport

# 4. Upload ไฟล์
scp -r * user@server:/var/www/transport/

# 5. ตั้งค่า Apache
sudo nano /etc/apache2/sites-available/transport.conf
```

**ไฟล์ config ของ Apache:**
```apache
<VirtualHost *:80>
    ServerName transport.msk.go.th
    ServerAdmin admin@msk.go.th
    DocumentRoot /var/www/transport
    
    <Directory /var/www/transport>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
    
    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined
</VirtualHost>
```

```bash
# 6. Enable site
sudo a2ensite transport.conf
sudo systemctl restart apache2
```

---

### 3. Deploy บน Cloud (Production Grade)

#### 3.1 Deploy บน AWS (Amazon Web Services)

**ค่าใช้จ่ายประมาณ:** 10-50 USD/เดือน

**ขั้นตอน:**

1. **สร้าง EC2 Instance**
   ```
   - เข้า AWS Console
   - EC2 > Launch Instance
   - เลือก Ubuntu Server 22.04 LTS
   - Instance Type: t2.micro (Free Tier) หรือ t3.small
   - เพิ่ม Security Group: HTTP (80), HTTPS (443)
   ```

2. **Connect ผ่าน SSH**
   ```bash
   chmod 400 your-key.pem
   ssh -i "your-key.pem" ubuntu@your-ec2-ip
   ```

3. **ติดตั้ง Nginx และ Deploy**
   ```bash
   # ติดตั้งตามขั้นตอน VPS ข้างต้น
   ```

4. **ใช้ Elastic IP** (IP แบบถาวร)
   ```
   - EC2 > Elastic IPs
   - Allocate Elastic IP
   - Associate กับ Instance
   ```

5. **ตั้งค่า Route 53** (DNS)
   ```
   - Route 53 > Hosted Zones
   - สร้าง A Record ชี้ไปที่ Elastic IP
   ```

---

#### 3.2 Deploy บน Google Cloud Platform

**ขั้นตอน:**

1. **สร้าง VM Instance**
   ```
   - Compute Engine > VM instances
   - Create Instance
   - Machine type: e2-micro (Free Tier)
   - Boot disk: Ubuntu 22.04 LTS
   - Firewall: Allow HTTP, HTTPS
   ```

2. **Connect และ Deploy**
   ```bash
   # SSH จาก Browser
   # ติดตั้งตามขั้นตอน VPS
   ```

---

#### 3.3 Deploy บน Azure

**ขั้นตอน:**

1. **สร้าง Virtual Machine**
   ```
   - Virtual Machines > Create
   - Image: Ubuntu 22.04 LTS
   - Size: B1s (Free Tier)
   - Networking: Allow 80, 443
   ```

2. **Connect และ Deploy**
   ```bash
   ssh username@your-vm-ip
   # ติดตั้งตามขั้นตอน VPS
   ```

---

### 4. Deploy บน Free Hosting (สำหรับทดสอบ)

#### 4.1 GitHub Pages (ฟรี)

```bash
# 1. สร้าง Repository บน GitHub
# 2. Upload ไฟล์ทั้งหมด
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/transport.git
git push -u origin main

# 3. Enable GitHub Pages
# Settings > Pages > Source: main branch

# 4. เข้าใช้งาน
# https://username.github.io/transport/index.html
```

#### 4.2 Netlify (ฟรี)

```bash
# 1. ติดตั้ง Netlify CLI
npm install -g netlify-cli

# 2. Deploy
cd transport-booking-system
netlify deploy

# 3. Production deploy
netlify deploy --prod

# หรือใช้ Web Interface
# 1. Drag & Drop โฟลเดอร์ที่ netlify.com
# 2. ได้ URL: https://random-name.netlify.app
```

#### 4.3 Vercel (ฟรี)

```bash
# 1. ติดตั้ง Vercel CLI
npm install -g vercel

# 2. Deploy
cd transport-booking-system
vercel

# หรือใช้ Web Interface
# เชื่อมต่อกับ GitHub Repository
```

---

## 🔒 การตั้งค่า SSL (HTTPS)

### วิธีที่ 1: Let's Encrypt (ฟรี - แนะนำ)

```bash
# 1. ติดตั้ง Certbot
sudo apt install certbot python3-certbot-nginx -y

# 2. สร้าง SSL Certificate
sudo certbot --nginx -d transport.msk.go.th

# 3. Certbot จะตั้งค่าให้อัตโนมัติ
# ใบ cert จะหมดอายุ 90 วัน แต่จะ renew อัตโนมัติ

# 4. ทดสอบ auto-renewal
sudo certbot renew --dry-run
```

### วิธีที่ 2: SSL ซื้อ (สำหรับองค์กร)

```bash
# 1. ซื้อ SSL จาก Provider (ราคา 1000-5000 บาท/ปี)
# 2. ติดตั้งตาม Guide ของ Provider

# ตัวอย่าง Nginx config with SSL
server {
    listen 443 ssl http2;
    server_name transport.msk.go.th;
    
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    # ... rest of config
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name transport.msk.go.th;
    return 301 https://$server_name$request_uri;
}
```

---

## 💾 การเชื่อมฐานข้อมูลจริง

### ขั้นตอนที่ 1: ติดตั้ง MySQL

```bash
# Ubuntu
sudo apt install mysql-server -y
sudo mysql_secure_installation

# เข้า MySQL
sudo mysql

# สร้าง Database
CREATE DATABASE transport_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'transport_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON transport_db.* TO 'transport_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Import Schema
mysql -u transport_user -p transport_db < database_schema.sql
```

### ขั้นตอนที่ 2: สร้าง Backend API

**ตัวอย่าง Node.js + Express API:**

```javascript
// server.js
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const pool = mysql.createPool({
    host: 'localhost',
    user: 'transport_user',
    password: 'strong_password',
    database: 'transport_db',
    waitForConnections: true,
    connectionLimit: 10
});

// API Endpoints
app.get('/api/bookings', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM bookings');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/bookings', async (req, res) => {
    try {
        const [result] = await pool.query(
            'INSERT INTO bookings SET ?',
            req.body
        );
        res.json({ id: result.insertId, ...req.body });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => {
    console.log('API Server running on port 3000');
});
```

```bash
# ติดตั้ง dependencies
npm init -y
npm install express mysql2 cors

# รัน server
node server.js

# ใช้ PM2 สำหรับ production
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save
```

### ขั้นตอนที่ 3: แก้ไข JavaScript ให้เรียก API

**แก้ไข app.js:**

```javascript
// เปลี่ยนจาก LocalStorage เป็น API calls
class Database {
    async createBooking(bookingData) {
        const response = await fetch('https://api.transport.msk.go.th/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });
        return await response.json();
    }
    
    async getAllBookings() {
        const response = await fetch('https://api.transport.msk.go.th/api/bookings');
        return await response.json();
    }
    
    // ... rest of methods
}
```

---

## 🔧 การบำรุงรักษา

### 1. Backup ข้อมูล

**สำหรับ LocalStorage:**
```javascript
// จาก admin.html > Settings > Backup Data
// จะได้ไฟล์ backup.json

// Restore โดย
localStorage.setItem('users', JSON.stringify(backupData.users));
localStorage.setItem('bookings', JSON.stringify(backupData.bookings));
```

**สำหรับ MySQL:**
```bash
# Backup
mysqldump -u transport_user -p transport_db > backup_$(date +%Y%m%d).sql

# Backup อัตโนมัติทุกวัน
crontab -e
# เพิ่มบรรทัด
0 2 * * * mysqldump -u transport_user -ppassword transport_db > /backup/transport_$(date +\%Y\%m\%d).sql

# Restore
mysql -u transport_user -p transport_db < backup_20260214.sql
```

### 2. อัพเดทระบบ

```bash
# อัพเดท Ubuntu
sudo apt update
sudo apt upgrade -y

# อัพเดท Nginx
sudo apt install nginx -y
sudo systemctl restart nginx

# อัพเดทไฟล์เว็บ
cd /var/www/transport
# Upload ไฟล์ใหม่ทับของเก่า
```

### 3. Monitor ระบบ

```bash
# ดู CPU, RAM
htop

# ดู Disk space
df -h

# ดู Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# ดู MySQL logs
sudo tail -f /var/log/mysql/error.log
```

---

## 🐛 การแก้ปัญหา

### ปัญหาที่พบบ่อย

#### 1. ข้อมูลหายหลัง Refresh
**สาเหตุ:** เบราว์เซอร์ลบ LocalStorage

**แก้ไข:**
```javascript
// ตรวจสอบว่ามี LocalStorage
if (typeof(Storage) !== "undefined") {
    // มี LocalStorage
} else {
    alert('เบราว์เซอร์ไม่รองรับ LocalStorage');
}

// Backup ข้อมูลบ่อยๆ
setInterval(() => {
    exportData(); // Export ข้อมูลอัตโนมัติ
}, 3600000); // ทุก 1 ชั่วโมง
```

#### 2. CORS Error เมื่อเรียก API
**สาเหตุ:** Backend ไม่อนุญาตให้เว็บไซต์เรียก API

**แก้ไข:**
```javascript
// ใน server.js
const cors = require('cors');
app.use(cors({
    origin: 'https://transport.msk.go.th',
    credentials: true
}));
```

#### 3. ไม่สามารถ Upload ไฟล์
**สาเหตุ:** Permission ไม่ถูกต้อง

**แก้ไข:**
```bash
sudo chown -R www-data:www-data /var/www/transport
sudo chmod -R 755 /var/www/transport
```

#### 4. SSL Certificate หมดอายุ
**แก้ไข:**
```bash
# Renew Let's Encrypt
sudo certbot renew
sudo systemctl restart nginx
```

#### 5. เว็บช้า
**แนวทางแก้ไข:**
- Enable Gzip compression
- Cache static files
- Minify CSS/JS
- ใช้ CDN

```nginx
# Nginx optimization
gzip on;
gzip_types text/css application/javascript;

location ~* \.(css|js|jpg|png)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## 📊 การติดตาม Analytics

### Google Analytics

```html
<!-- เพิ่มใน <head> ของทุกหน้า -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 💰 ประมาณการค่าใช้จ่าย

### 1. Shared Hosting
- **ราคา:** 50-200 บาท/เดือน
- **เหมาะสำหรับ:** 100-500 users/วัน
- **ข้อจำกัด:** CPU, RAM จำกัด

### 2. VPS
- **ราคา:** 200-1,000 บาท/เดือน
- **เหมาะสำหรับ:** 500-5,000 users/วัน
- **ข้อดี:** ควบคุมได้เต็มที่

### 3. Cloud (AWS/GCP/Azure)
- **ราคา:** $10-100/เดือน
- **เหมาะสำหรับ:** 5,000+ users/วัน
- **ข้อดี:** Scale ได้, Backup อัตโนมัติ

---

## ✅ Checklist ก่อน Go Live

- [ ] ทดสอบระบบทุกส่วน
- [ ] ตั้งค่า SSL (HTTPS)
- [ ] Backup ข้อมูล
- [ ] ตั้งค่า Firewall
- [ ] เพิ่ม Security Headers
- [ ] ทดสอบบนมือถือ
- [ ] ตรวจสอบความเร็ว
- [ ] เตรียม Documentation
- [ ] Train ผู้ใช้และ Admin
- [ ] เตรียม Support Contact

---

## 📞 การสนับสนุน

หากมีปัญหาในการ Deploy:

1. อ่านคู่มือนี้อีกครั้ง
2. ตรวจสอบ Logs
3. Google error message
4. ถาม ChatGPT / Claude
5. ติดต่อทีมพัฒนา

---

**สรุป:** ระบบนี้พร้อมใช้งานจริงแล้ว สามารถเริ่มจากการทดสอบบน Shared Hosting ก่อน แล้วค่อย Scale ขึ้นเป็น VPS หรือ Cloud เมื่อมีผู้ใช้เยอะขึ้น

**หมายเหตุ:** สำหรับการใช้งานจริงขนาดใหญ่ แนะนำให้เชื่อมต่อฐานข้อมูลจริงและสร้าง Backend API เพื่อความปลอดภัยและประสิทธิภาพที่ดีขึ้น

---

**เวอร์ชัน:** 1.0.0  
**วันที่:** 14 กุมภาพันธ์ 2569  
**ผู้เขียน:** MSK Transport Development Team