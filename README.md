# Portfolio – Metawee Maithong 🐞

เว็บไซต์ Portfolio ส่วนตัวของ **เมธาวี ไหมทอง (Panda)** นักศึกษา IT ปี 3 มหาวิทยาลัยเทคโนโลยีสุรนารี
สาย Full-Stack Web และ Mobile Application

### 🌐 ดูเว็บออนไลน์: **<https://metawee200502-coder.github.io/Portfolio/>**

เว็บออกแบบในธีม **"Career File"** ทุกส่วนเป็นแฟ้มเอกสารที่เปิด/ปิดได้ มีมาสคอต "น้องบั๊ก" เดินตามการเลื่อนหน้า
และมีลูกเล่นให้เล่นในแต่ละส่วน รองรับ **ภาษาไทย / English** และ **โหมดกลางวัน / กลางคืน**

เขียนด้วย **HTML + CSS + JavaScript ล้วน** ไม่มี framework และไม่ต้อง build

---

## ✨ ฟีเจอร์

| ส่วน | รายละเอียด |
|---|---|
| **หน้าแรก (Hero)** | แฟ้มผลงานพร้อมคีย์บอร์ด `HELLO WORLD` กดได้ทั้งเมาส์และคีย์บอร์ด |
| **โปรไฟล์** | บัตรห้อยคอที่ลาก เหวี่ยง และพลิกดูด้านหลัง (JSON) ได้ |
| **ผลการเรียน** | ตารางเกรดรายภาคการศึกษา พร้อม GPA / GPAX |
| **โปรเจกต์** | หน้าต่างแบบ desktop ลากย้ายได้ กดดูรายละเอียดแต่ละโปรเจกต์ |
| **สกิล** | ตู้กาชา หมุนเพื่อสุ่มเปิดสกิลทีละหมวด หรือกดดูทั้งหมด |
| **เกียรติบัตร** | อัลบั้มสติกเกอร์ ลอกเพื่อดูรูปเกียรติบัตรจริง |
| **ติดต่อ** | Terminal พิมพ์คำสั่งได้ (`help`, `contact`, `hire-me` …) + QR LINE |
| **Dock เครื่องมือ** | Dev Mode (ดูโครงสร้างและเหตุผลการออกแบบ), โหมด HR (สรุปหน้าเดียว + ดาวน์โหลด Resume), เสียงเอฟเฟกต์, เกมจับบั๊ก 5 ตัว |

---

## 📁 โครงสร้างโปรเจกต์

```
Portfolio/
├── index.html                  # โครงหน้าเว็บ (HTML) อย่างเดียว
├── README.md
│
├── css/
│   ├── base.css                # ตัวแปรสี/ฟอนต์, loader, มาสคอต, ปุ่มโคมไฟ
│   ├── sections/
│   │   ├── hero.css
│   │   ├── profile.css
│   │   ├── projects.css
│   │   ├── skills.css
│   │   ├── certificates.css
│   │   └── contact.css
│   ├── components.css          # Dock, Dialog, Toast, Confetti, Dev Mode
│   ├── responsive.css          # ปรับเลย์เอาต์ตามขนาดจอ
│   └── theme.css               # ธีม Career File (ทับสไตล์ด้านบน ต้องโหลดท้ายสุด)
│
├── js/
│   ├── data/                   # 👉 ข้อมูลทั้งหมด แก้ที่นี่ที่เดียว
│   │   ├── portfolio.js        # ชื่อ, ประวัติ, การศึกษา, ช่องทางติดต่อ, โปรเจกต์, สกิล, เกียรติบัตร
│   │   ├── grades.js           # ผลการเรียนรายภาค
│   │   └── assets.js           # path ของรูปและไฟล์ใน assets/
│   ├── core/
│   │   ├── utils.js            # ตัวช่วย ($, $$, store, esc)
│   │   ├── i18n.js             # ข้อความ TH / EN ทั้งเว็บ
│   │   ├── sound.js            # เสียงเอฟเฟกต์ (ปิดเป็นค่าเริ่มต้น)
│   │   └── effects.js          # confetti, toast, เอฟเฟกต์วงกลมตอนเปลี่ยนธีม/ภาษา
│   ├── components/
│   │   └── mascot.js           # น้องบั๊ก: SVG, คำพูด, เดินตามการเลื่อน
│   ├── sections/               # โค้ดของแต่ละส่วนในหน้า
│   │   ├── hero.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   ├── certificates.js
│   │   ├── contact.js          # Terminal + ข้อมูลติดต่อ
│   │   └── grades.js
│   ├── features/
│   │   ├── bug-hunt.js         # เกมจับบั๊ก
│   │   ├── theme.js            # โหมดกลางวัน / กลางคืน
│   │   ├── dev-mode.js
│   │   ├── hr-mode.js
│   │   └── resume.js           # ดาวน์โหลด Resume
│   ├── language.js             # สลับภาษาและเรนเดอร์ข้อความใหม่
│   ├── navigation.js           # แท็บเมนู, เมนูแฮมเบอร์เกอร์, เปิด/ปิดแฟ้ม
│   └── main.js                 # จุดเริ่มทำงานของเว็บ
│
└── assets/
    ├── images/
    │   ├── profile.jpg
    │   ├── line-qr.png
    │   ├── resume.jpg
    │   └── certificates/       # cert-01.jpg … cert-08.jpg
    └── files/
        └── Metawee-Maithong-Resume.pdf
```

> ⚠️ **ลำดับการโหลดไฟล์มีผล** ไฟล์ JS เป็น script ธรรมดาที่ใช้ตัวแปรร่วมกัน
> จึงต้องโหลดตามลำดับใน `index.html`: `data → core → components → sections → features → language → navigation → main`
> ส่วน CSS ต้องให้ `theme.css` อยู่ท้ายสุดเสมอ

---

## 🚀 วิธีเปิดดูบนเครื่อง

**วิธีที่ 1:** ดับเบิลคลิก `index.html` เปิดในเบราว์เซอร์ได้เลย

**วิธีที่ 2 (แนะนำ):** เปิดผ่าน local server เพื่อให้ทุกฟีเจอร์ (เช่น ดาวน์โหลด Resume) ทำงานเหมือนบนเว็บจริง

```powershell
npx http-server . -p 8080
```

แล้วเปิด <http://localhost:8080>
หรือใช้ส่วนขยาย **Live Server** ใน VS Code (คลิกขวา `index.html` → *Open with Live Server*)

### Deploy ด้วย GitHub Pages

เว็บนี้ deploy ด้วย GitHub Pages จาก branch `main` อยู่แล้ว
แค่ push ขึ้น `main` เว็บที่ <https://metawee200502-coder.github.io/Portfolio/> จะอัปเดตเองภายในไม่กี่นาที

---

## ✏️ แก้ไขข้อมูล

| อยากแก้ | ไฟล์ |
|---|---|
| ชื่อ, แนะนำตัว, การศึกษา, ช่องทางติดต่อ, โปรเจกต์, สกิล, เกียรติบัตร (ภาษาไทย) | `js/data/portfolio.js` |
| ข้อความภาษาอังกฤษของเนื้อหาด้านบน | `js/core/i18n.js` → `CONTENT.en` |
| ข้อความปุ่ม เมนู และคำพูดน้องบั๊ก (TH / EN) | `js/core/i18n.js` → `TEXT` |
| เกรด | `js/data/grades.js` |
| รูปโปรไฟล์ / QR / Resume / เกียรติบัตร | แทนที่ไฟล์ใน `assets/` (ชื่อเดิม) หรือแก้ path ใน `js/data/assets.js` |
| สีธีม | `css/theme.css` → ตัวแปรใน `:root` |

**เพิ่มเกียรติบัตรใหม่:** ใส่รูปใน `assets/images/certificates/` → เพิ่ม path ใน `ASSETS.certs` →
เพิ่มรายการใน `PORTFOLIO.certificates` (ค่า `img` คือลำดับใน `ASSETS.certs` เริ่มที่ 0)
และเพิ่มชื่อภาษาอังกฤษใน `CONTENT.en.certs` ตามลำดับเดียวกัน

---

## 🛠 เทคโนโลยี

- HTML5, CSS3 (Custom Properties, View Transitions), Vanilla JavaScript
- Google Fonts: Bricolage Grotesque, Mitr, Itim, IBM Plex Mono, Pinyon Script
- รองรับ `prefers-reduced-motion`, `prefers-color-scheme`, การใช้งานด้วยคีย์บอร์ด และ screen reader

---

## 📬 ติดต่อ

- Email: metawee.m1a@gmail.com
- Facebook: [metawee.maithong](https://www.facebook.com/metawee.maithong)
- LINE: [เพิ่มเพื่อน](https://line.me/ti/p/pNZ-HV4xLp)
