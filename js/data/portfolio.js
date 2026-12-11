/* ==========================================================
   แก้ข้อมูลในเว็บได้ที่ PORTFOLIO จุดเดียว
   เปลี่ยนรูปโปรไฟล์ได้ที่ js/data/assets.js (ASSETS.photo)
   ========================================================== */
const PORTFOLIO = {
  nameEn:"METAWEE MAITHONG", nameTh:"เมธาวี ไหมทอง", nick:"Panda", role:"Web Developer",
  intro:"นักศึกษา IT ปี 3 สาย Full-Stack Web และ Mobile Application จากมหาวิทยาลัยเทคโนโลยีสุรนารี",
  about:[
    "กำลังเรียนชั้นปีที่ 3 สาขาเทคโนโลยีสารสนเทศ มหาวิทยาลัยเทคโนโลยีสุรนารี โดยเน้น Full-Stack Web Development และ Mobile Applications",
    "มีประสบการณ์สร้างเว็บและแอปด้วย JavaScript, PHP, Python และ Swift ร่วมกับ React, Next.js และ Flutter พร้อมทั้งออกแบบ UI/UX ด้วย Figma ออกแบบฐานข้อมูล ทำระบบแชตแบบเรียลไทม์ และเชื่อมต่อบริการ AI"
  ],
  education:{school:"มหาวิทยาลัยเทคโนโลยีสุรนารี",rows:[
    ["ปริญญา","วท.บ. เทคโนโลยีสารสนเทศ"],["แขนง","Digital Technology, Web Development Track (กำลังศึกษา)"],
    ["GPAX","3.14"],["เริ่มเรียน","2024"],["คาดว่าจบ","มิถุนายน 2027"]]},
  contact:{phone:"098-025-4069",email:"metawee.m1a@gmail.com",line:"https://line.me/ti/p/pNZ-HV4xLp",facebook:"https://www.facebook.com/metawee.maithong",area:"สุรินทร์, ประเทศไทย"},
  languages:"ไทย (ภาษาแม่), อังกฤษ (พื้นฐาน / A2)",
  reference:"Assoc. Prof. Dr. Sirapat Boonkrong, SFHEA อาจารย์ มหาวิทยาลัยเทคโนโลยีสุรนารี",
  projects:[
    {id:"wanawan",title:"Wanawan",sub:"แพลตฟอร์มซื้อขายและแลกเปลี่ยนหนังสือพร้อม AI",period:"ก.ค. - ต.ค. 2026, Senior Capstone Project",path:"~/capstone/wanawan",
     stack:["PHP","MySQL","Laragon","WebSockets","Google Maps API","AI/LLM"],art:"book",
     pts:["พัฒนาเว็บแอปแบบ Full-Stack สำหรับซื้อ ขาย และแลกเปลี่ยนหนังสือ รองรับผู้ซื้อ ผู้ขาย และผู้ดูแลระบบ","สร้างระบบชำระเงินแบบ Escrow (Central Wallet) เพื่อคุ้มครองธุรกรรม และระบบ Live Chat ให้แอดมินช่วยแก้ปัญหาแบบเรียลไทม์","เชื่อมต่อ AI 3 ส่วน ได้แก่ Digital Twin แชตกับบุคลิกของหนังสือ, Mood Match ค้นหาหนังสือตามอารมณ์ และ Book Genome แนะนำตามสไตล์การเล่าเรื่อง","ใช้ Google Maps API แสดงตำแหน่งและคำนวณระยะทาง พร้อม WebSockets สำหรับข้อความระหว่างผู้ใช้","ดูแลงานครบวงจร ตั้งแต่ทำ Prototype ด้าน UI/UX, พัฒนา Front-end และ Back-end, ออกแบบ Database Schema ไปจนถึงเชื่อมต่อ AI และ API"]},
    {id:"finance",title:"Personal Finance Tracker",sub:"แอปบันทึกรายรับรายจ่ายรายวัน",period:"ก.พ. - มิ.ย. 2026",path:"~/apps/finance-tracker",
     stack:["Firebase","UI/UX"],art:"coins",
     pts:["ออกแบบ UI/UX และร่วมพัฒนา Front-end Component ของแอปบันทึกรายรับรายจ่าย","ใช้ Firebase จัดเก็บข้อมูลผู้ใช้ และสร้างโมดูลตั้งเป้าหมายการออมพร้อมการแสดงความคืบหน้าแบบโต้ตอบ"]},
    {id:"lostfound",title:"Campus Lost & Found",sub:"แอป iOS ตามหาและแจ้งของหายในมหาวิทยาลัย",period:"ก.พ. - มิ.ย. 2026",path:"~/ios/lost-and-found",
     stack:["Swift","iOS","UI/UX"],art:"pin",
     pts:["ร่วมออกแบบ UI/UX และพัฒนา Front-end ด้วย Swift สำหรับแอป iOS แบบ Native","ทำ Logic ตัวกรองการค้นหาและขั้นตอนเข้าสู่ระบบ เพื่อช่วยนักศึกษาตามหาและแจ้งของหายในมหาวิทยาลัย"]},
    {id:"supercare",title:"SuperCare",sub:"แอปติดตามสุขภาพและแคลอรีข้ามแพลตฟอร์ม",period:"ต.ค. 2025 - ม.ค. 2026",path:"~/flutter/supercare",
     stack:["Flutter","Firebase","Google Maps API"],art:"heart",
     pts:["ออกแบบ UI/UX และพัฒนาโครงสร้าง Front-end ของแอปติดตามสุขภาพด้วย Flutter","ทำโมดูลหลักสำหรับคำนวณแคลอรีรายวันและติดตามรอบเดือน","ใช้ Google Maps API ค้นหาสถานที่ออกกำลังกายใกล้เคียง และใช้ Firebase เก็บข้อมูลและยืนยันตัวตนบนคลาวด์"]}
  ],
  skills:[
    {name:"Programming Languages",items:["JavaScript","PHP","Python","Swift","Dart","Java","C++","HTML5/CSS3","SQL"],c:"#FFC09E"},
    {name:"Frontend Stack",items:["React","Next.js","Tailwind CSS","Flutter","Responsive Design"],c:"#FF9CBE"},
    {name:"Backend, Database & Cloud",items:["PHP","MySQL","Firebase (Auth / Firestore)","Laragon","phpMyAdmin","Linux (Ubuntu)"],c:"#9DEFCF"},
    {name:"APIs & Integrations",items:["RESTful APIs","WebSockets","Google Maps API","AI/LLM Services"],c:"#A9C7FF"},
    {name:"Design & Dev Tools",items:["Figma","Canva","Git","GitHub","VS Code","VirtualBox"],c:"#FFE585"},
    {name:"Office Suite",items:["Microsoft Excel (Advanced / Financial Analysis)","Microsoft Word","PowerPoint"],c:"#D2BBFF"},
    {name:"Soft Skills",items:["Financial Modeling & Cost Structuring","Rapid Prototyping & UX Problem-Solving","Agile Team Collaboration & Communication","Analytical & Time Management Skills"],c:"#FF9EC4"}
  ],
  certificates:[
    {t:"การพัฒนาโปรแกรมประยุกต์ไอโอเอส",lv:"Intermediate",aw:"Excellence",date:"17 ส.ค. 2569",tier:"gold",img:0},
    {t:"การพัฒนาโปรแกรมประยุกต์ด้วยภาษาสคริปต์",lv:"Intermediate",aw:"Achievement",date:"17 ส.ค. 2569",tier:"silver",img:1},
    {t:"การเขียนโปรแกรมเชิงอ็อบเจกต์และโครงสร้างข้อมูล",lv:"Intermediate",aw:"Achievement",date:"9 มิ.ย. 2569",tier:"silver",img:2},
    {t:"การพัฒนาส่วนต่อประสานกับผู้ใช้",lv:"Intermediate",aw:"Excellence",date:"1 มี.ค. 2569",tier:"gold",img:4},
    {t:"การบริหารฐานข้อมูล",lv:"Intermediate",aw:"Achievement",date:"1 มี.ค. 2569",tier:"silver",img:3},
    {t:"ความรู้เบื้องต้นเกี่ยวกับวิชาชีพนักพัฒนาซอฟต์แวร์",lv:"Beginner",aw:"Excellence",date:"19 พ.ค. 2568",tier:"gold",img:5},
    {t:"ความรู้เบื้องต้นเกี่ยวกับวิชาชีพนักวิทยาการข้อมูล",lv:"Intermediate",aw:"Achievement",date:"19 พ.ค. 2568",tier:"silver",img:6},
    {t:"การบริหารเทคโนโลยีดิจิทัล",lv:"Beginner",aw:"Achievement",date:"22 ธ.ค. 2567",tier:"silver",img:7}
  ]
};
