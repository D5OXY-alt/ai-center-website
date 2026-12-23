/* ══════════════════════════════════════════════════════════════════════
   ข้อมูลของศูนย์: แก้ที่ไฟล์นี้ หน้าเว็บเปลี่ยนตามให้เอง

   วิธีแก้
   1. พิมพ์ข้อความระหว่างเครื่องหมาย ` ` เท่านั้น อย่าลบเครื่องหมาย ` หรือ , ที่อยู่รอบ ๆ
   2. th คือภาษาไทย  en คือภาษาอังกฤษ (ถ้าเว้น en ว่าง หน้าอังกฤษจะแสดงภาษาไทยแทน)
   3. บันทึกไฟล์ แล้วกด Ctrl + F5 ที่หน้าเว็บ
   4. รูปภาพ: วางไฟล์ไว้ในโฟลเดอร์ images แล้วใส่ชื่อแบบ `images/ชื่อไฟล์.jpg`

   ช่องที่เขียนว่า "ร่างไว้" มีข้อความร่างให้แล้ว ตรวจและแก้ได้เลย
   ช่องที่เขียนว่า "รอกรอก" ยังว่างอยู่

   ถ้าแก้หัวข้อ share, ชื่อศูนย์, คำโปรย, โลโก้ หรือชื่อบริการ ให้ดับเบิลคลิกไฟล์ update-share.bat หนึ่งครั้งด้วย
   เพราะ Facebook และ LINE อ่านได้เฉพาะข้อความและรูปที่ไฟล์นั้นบันทึกไว้ให้
   ══════════════════════════════════════════════════════════════════════ */
window.SITE = {

  // true  = ฉบับร่าง: แสดงแถบเหลืองด้านบน และป้าย [รอข้อมูล] ตรงช่องที่ว่าง
  // false = พร้อมเผยแพร่: แถบเหลืองหายไป และช่องหรือส่วนที่ยังว่างจะถูกซ่อนให้เอง
  draft: false,

  // โลโก้ (รอกรอก) เช่น `images/logo.png` ใช้ไฟล์ PNG หรือ SVG พื้นหลังโปร่งใสจะสวยที่สุด
  // โลโก้จะขึ้นที่หัวเว็บ บนตัวชิป ท้ายเว็บ และไอคอนบนแท็บเบราว์เซอร์
  logo: ``,

  // ชื่อศูนย์ (ร่างไว้) short คือชื่อสั้นที่ใช้เป็นตัวหนังสือยักษ์
  // name กับ short แสดงต่อกัน: หน้าไทยอ่านว่า "ศูนย์ปัญญาประดิษฐ์ AI Center" หน้าอังกฤษอ่านว่า "Thaksin University AI Center"
  short: `AI Center`,
  name: {
    th: `ศูนย์ปัญญาประดิษฐ์`,
    en: `Thaksin University`,
  },

  // คำโปรยใต้ชื่อ (ร่างไว้)
  slogan: {
    th: `ศูนย์กลางการเรียนรู้ การวิจัย และการนำปัญญาประดิษฐ์ไปใช้แก้ปัญหาจริงของชุมชนภาคใต้`,
    en: `A hub for learning, research, and applying artificial intelligence to real problems in communities across southern Thailand`,
  },

  // ───────────── ชื่อบนแท็บเบราว์เซอร์ และข้อความกับรูปตอนแชร์ลิงก์ (ร่างไว้) ─────────────
  // แก้ส่วนนี้แล้วให้ดับเบิลคลิก update-share.bat
  // ชื่อศูนย์ในส่วนนี้ไม่เปลี่ยนตามช่อง short และ name ด้านบน ถ้าเปลี่ยนชื่อศูนย์ ให้แก้ตรงนี้ด้วย
  share: {
    title: {
      th: `AI Center | คณะวิศวกรรมศาสตร์ มหาวิทยาลัยทักษิณ`,
      en: `AI Center | Faculty of Engineering, Thaksin University`,
    },
    description: {
      th: `ศูนย์ปัญญาประดิษฐ์ (AI Center) คณะวิศวกรรมศาสตร์ มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง: อบรม วิจัย และบริการวิชาการด้าน AI`,
      en: `AI Center, Faculty of Engineering, Thaksin University, Phatthalung Campus: AI training, research, and academic services`,
    },
    // รูปตอนแชร์: เว้นว่าง = ให้ update-share.bat วาดจากหัวเว็บให้เอง (ได้ไฟล์ images/share.jpg)
    // ถ้าจะใช้รูปของตัวเอง ขนาดที่พอดีคือ 1200 x 630 และอย่าตั้งชื่อว่า share.jpg เพราะจะถูกวาดทับ
    image: ``,
    // ที่อยู่เว็บจริง ใส่เมื่อได้โดเมนแล้ว เช่น `https://ชื่อเว็บ` ถ้ายังว่าง Facebook และ LINE จะไม่ขึ้นรูป
    url: `https://d5oxy-alt.github.io/ai-center-website`,
  },

  // ───────────── บุคลากร (รอกรอก) ─────────────
  // เพิ่มคน: คัดลอกทั้งบรรทัด { ... }, แล้ววางต่อท้าย   ลบคน: ลบทั้งบรรทัด
  // รูปแนวตั้ง สัดส่วนประมาณ 4:5 จะพอดีที่สุด  ถ้ายังไม่มีรูปให้เว้นว่าง
  team: [
    { name: { th: ``, en: `` }, position: { th: `ผู้อำนวยการศูนย์`, en: `Center Director` }, email: ``, photo: `` },
    { name: { th: ``, en: `` }, position: { th: ``, en: `` }, email: ``, photo: `` },
    { name: { th: ``, en: `` }, position: { th: ``, en: `` }, email: ``, photo: `` },
    { name: { th: ``, en: `` }, position: { th: ``, en: `` }, email: ``, photo: `` },
  ],

  // ───────────── เกี่ยวกับเรา ─────────────
  // พาดหัวใหญ่ (ร่างไว้)
  headline: {
    th: `ปัญญาประดิษฐ์เพื่อการศึกษา งานวิจัย และชุมชน`,
    en: `Artificial intelligence for education, research, and the community`,
  },
  // แนะนำศูนย์ (ร่างไว้)
  about: {
    th: `AI Center คณะวิศวกรรมศาสตร์ มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง ทำหน้าที่พัฒนาทักษะด้าน AI ให้นักศึกษา บุคลากร และผู้สนใจ สนับสนุนงานวิจัยที่ใช้ข้อมูลและ AI และร่วมมือกับหน่วยงานในพื้นที่เพื่อนำเทคโนโลยีไปใช้ประโยชน์จริง`,
    en: `The AI Center at the Faculty of Engineering, Thaksin University, Phatthalung Campus builds AI skills for students, staff, and the public, supports research that uses data and AI, and works with local organizations to put the technology to practical use.`,
  },
  // ประวัติการก่อตั้งและปีที่เริ่มดำเนินงาน (รอกรอก)
  history: { th: ``, en: `` },
  // วิสัยทัศน์ (รอกรอก)
  vision: { th: ``, en: `` },
  // พันธกิจ (ร่างไว้)
  mission: [
    { th: `พัฒนากำลังคนด้าน AI ทั้งในและนอกมหาวิทยาลัย`, en: `Develop AI talent inside and outside the university` },
    { th: `สนับสนุนการวิจัยและนวัตกรรมที่ใช้ AI`, en: `Support research and innovation that use AI` },
    { th: `ให้บริการวิชาการและคำปรึกษาแก่หน่วยงานและชุมชน`, en: `Provide academic services and consulting to organizations and communities` },
    { th: `สร้างเครือข่ายความร่วมมือด้าน AI ในภาคใต้`, en: `Build an AI collaboration network across southern Thailand` },
  ],
  // ตัวเลขผลงาน (รอกรอก) เช่น number: `1,200+`  ใส่เฉพาะตัวเลขจริง ช่องไหนไม่มีให้เว้นว่าง
  stats: [
    { number: ``, label: { th: `ผู้ผ่านการอบรม`, en: `People trained` } },
    { number: ``, label: { th: `โครงการและงานวิจัย`, en: `Projects and studies` } },
    { number: ``, label: { th: `หน่วยงานเครือข่าย`, en: `Partner organizations` } },
    { number: ``, label: { th: `หลักสูตรอบรม`, en: `Training courses` } },
  ],

  // ───────────── บริการ (ร่างไว้) ─────────────
  // ต้องมี 4 รายการพอดี เพราะแต่ละรายการคู่กับชิปหนึ่งชั้น
  // label = คำสั้นข้างชิป (ภาษาอังกฤษใช้เป็นตัวหนังสือยักษ์)  short = ประโยคสั้นบนหัวเว็บ  text = คำอธิบายเต็ม
  services: [
    {
      label: { th: `อบรม`, en: `Training` },
      title: { th: `อบรมและพัฒนาทักษะ`, en: `Training and upskilling` },
      short: { th: `หลักสูตรระยะสั้นด้าน AI สำหรับนักศึกษา บุคลากร และบุคคลทั่วไป`, en: `Short AI courses for students, staff, and the general public` },
      text: { th: `หลักสูตรระยะสั้นด้าน AI, Machine Learning และการใช้เครื่องมือ Generative AI สำหรับนักศึกษา บุคลากร และบุคคลทั่วไป`, en: `Short courses in AI, machine learning, and generative AI tools for students, staff, and the general public` },
    },
    {
      label: { th: `วิจัย`, en: `Research` },
      title: { th: `สนับสนุนงานวิจัย`, en: `Research support` },
      short: { th: `เตรียมข้อมูล สร้างโมเดล และทรัพยากรการประมวลผล`, en: `Data preparation, model building, and computing resources` },
      text: { th: `ให้คำแนะนำด้านการเตรียมข้อมูล การสร้างโมเดล และทรัพยากรการประมวลผลสำหรับโครงการวิจัย`, en: `Guidance on data preparation, model building, and computing resources for research projects` },
    },
    {
      label: { th: `ที่ปรึกษา`, en: `Consult` },
      title: { th: `ที่ปรึกษาและพัฒนาระบบ`, en: `Consulting and system development` },
      short: { th: `ระบบ AI ต้นแบบสำหรับหน่วยงานภาครัฐ เอกชน และวิสาหกิจชุมชน`, en: `Prototype AI systems for agencies, businesses, and community enterprises` },
      text: { th: `ร่วมออกแบบและพัฒนาระบบ AI ต้นแบบให้หน่วยงานภาครัฐ เอกชน และวิสาหกิจชุมชน`, en: `Co-designing and building prototype AI systems for government agencies, businesses, and community enterprises` },
    },
    {
      label: { th: `บริการชุมชน`, en: `Outreach` },
      title: { th: `บริการวิชาการแก่ชุมชน`, en: `Community outreach` },
      short: { th: `เผยแพร่ความรู้ด้าน AI ให้โรงเรียนและชุมชนในพัทลุงและพื้นที่ใกล้เคียง`, en: `Sharing AI knowledge with schools and communities in and around Phatthalung` },
      text: { th: `กิจกรรมเผยแพร่ความรู้ด้าน AI ให้โรงเรียนและชุมชนในจังหวัดพัทลุงและพื้นที่ใกล้เคียง`, en: `Activities that share AI knowledge with schools and communities in Phatthalung and nearby areas` },
    },
  ],

  // ───────────── เครื่องมือ AI ที่ศูนย์ให้บริการ ─────────────
  // เพิ่ม: คัดลอกทั้งบรรทัด { ... }, แล้ววางต่อท้าย   ลบ: ลบทั้งบรรทัด   สลับลำดับ: ย้ายบรรทัด
  // วงโคจรจัดระยะห่างให้เอง ใส่ได้ไม่เกิน 10 รายการถึงจะไม่ทับกัน
  // logo = ไฟล์ SVG หรือ PNG วางในโฟลเดอร์ images/tools (สีอะไรก็ได้ยกเว้นสีขาว เพราะพื้นหลังเป็นสีขาว) ถ้าเว้นว่างจะแสดงตัวอักษรแรกของชื่อแทน
  tools: [
    { name: `Claude`, logo: `images/tools/claude.svg`, text: { th: `ผู้ช่วย AI ของ Anthropic เด่นด้านการเขียน วิเคราะห์เอกสารยาว และเขียนโค้ด`, en: `Anthropic's AI assistant, strong at writing, analyzing long documents, and coding` } },
    { name: `ChatGPT`, logo: `images/tools/openai.svg`, text: { th: `ผู้ช่วย AI ของ OpenAI ใช้ได้ทั้งงานเขียน ค้นคว้า สร้างภาพ และงานประจำวัน`, en: `OpenAI's AI assistant for writing, research, image generation, and everyday tasks` } },
    { name: `n8n`, logo: `images/tools/n8n.svg`, text: { th: `สร้างเวิร์กโฟลว์อัตโนมัติ เชื่อม AI เข้ากับระบบและแอปที่หน่วยงานใช้อยู่`, en: `Build automated workflows that connect AI to the systems and apps your organization already uses` } },
    { name: `LM Studio`, logo: `images/tools/lmstudio.svg`, text: { th: `รันโมเดลภาษาบนเครื่องของตัวเอง ข้อมูลไม่ต้องส่งออกนอกองค์กร`, en: `Run language models on your own machine, so data never leaves your organization` } },
  ],

  // ───────────── โครงการ (รอกรอก) ─────────────
  // field = สาขา  summary = 1–2 ประโยคพร้อมผลลัพธ์  image = รูปแนวนอน  link = ลิงก์อ่านต่อ (เว้นว่างได้)
  projects: [
    { field: { th: ``, en: `` }, title: { th: ``, en: `` }, summary: { th: ``, en: `` }, image: ``, link: `` },
    { field: { th: ``, en: `` }, title: { th: ``, en: `` }, summary: { th: ``, en: `` }, image: ``, link: `` },
    { field: { th: ``, en: `` }, title: { th: ``, en: `` }, summary: { th: ``, en: `` }, image: ``, link: `` },
  ],

  // ───────────── ข่าวและกิจกรรม (รอกรอก) ─────────────
  // เรียงข่าวใหม่ไว้บนสุด  date เขียนแบบ ปี ค.ศ.-เดือน-วัน เช่น `2027-01-15` หน้าเว็บแปลงเป็น พ.ศ. ให้เอง (พิมพ์ปี พ.ศ. มาก็ได้)
  news: [
    { date: ``, title: { th: ``, en: `` }, summary: { th: ``, en: `` }, image: ``, link: `` },
    { date: ``, title: { th: ``, en: `` }, summary: { th: ``, en: `` }, image: ``, link: `` },
    { date: ``, title: { th: ``, en: `` }, summary: { th: ``, en: `` }, image: ``, link: `` },
  ],

  // ───────────── ติดต่อ (แสดงในหน้า contact.html) ─────────────
  contact: {
    address: {
      th: `คณะวิศวกรรมศาสตร์ มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง อ.ป่าพะยอม จ.พัทลุง`,
      en: `Faculty of Engineering, Thaksin University, Phatthalung Campus, Pa Phayom District, Phatthalung`,
    },
    room: { th: ``, en: `` },     // อาคาร ห้อง และรหัสไปรษณีย์ (รอกรอก)
    phone: ``,                    // เบอร์โทร (รอกรอก)
    email: ``,                    // อีเมลศูนย์ (รอกรอก)
    hours: { th: ``, en: `` },    // วันและเวลาทำการ (รอกรอก)
    facebook: ``,                 // ลิงก์เพจ Facebook (รอกรอก)
    line: ``,                     // LINE เช่น `@aicenter` หรือลิงก์ (รอกรอก)
    map: ``,                      // ลิงก์ Google Maps เว้นว่างได้ ปุ่มแผนที่จะค้นหาชื่อคณะให้
  },
};
