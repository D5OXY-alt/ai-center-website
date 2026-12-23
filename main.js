const root = document.documentElement;
const reduceMotion = root.dataset.motion !== 'full'; // set by the <head> script
const saved = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: the choice lasts this visit only */ } };

// Content: fills the empty containers in index.html and contact.html from data.js. Runs first, so the language switch,
// the scroll reveal and the card effects below find the finished page.
const SITE = window.SITE || {}; // missing when data.js has a typing mistake
{
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt()};`);
  const pick = (v, a, b) => String((v && typeof v === 'object' ? v[a] || v[b] : v) || '').trim();
  const th = (v) => pick(v, 'th', 'en');
  const en = (v) => pick(v, 'en', 'th');
  // Text in both languages, or while drafting an amber marker that names what is missing
  const text = (v, missingTh, missingEn) => {
    if (th(v)) return `<span data-en="${esc(esc(en(v)))}">${esc(th(v))}</span>`;
    return SITE.draft && missingTh ? `<span class="todo" data-en="[TBD: ${missingEn}]">[รอข้อมูล: ${missingTh}]</span>` : '';
  };
  const wrap = (tag, html, cls = '') => (html ? `<${tag}${cls && ` class="${cls}"`}>${html}</${tag}>` : '');
  const put = (selector, html) => document.querySelectorAll(selector).forEach((el) => { el.innerHTML = html; });
  const kept = (items, key) => (items || []).filter((item) => SITE.draft || th(item[key])); // blank entries only show in the draft
  const num = (i) => String(i + 1).padStart(2, '0');
  const url = (u) => (/^www\.|^[\w-]+(\.[\w-]+)+\//.test(u) ? `https://${u}` : u); // "facebook.com/x" typed without https://
  console.assert(url('facebook.com/x') === 'https://facebook.com/x' && url('images/a.jpg') === 'images/a.jpg' && url('https://a.b/c') === 'https://a.b/c');
  const out = (u, html, cls = '') => `<a class="${cls}" href="${esc(url(u))}" target="_blank" rel="noopener">${html}<span class="sr-only" data-en="(opens in a new tab)">(เปิดในแท็บใหม่)</span></a>`;
  const photo = (src) => (src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ''); // a wrong file name falls back to the artwork
  const more = (link) => (link ? out(link, '<span data-en="Read more">อ่านต่อ</span> <span aria-hidden="true">→</span>', 'more') : '');
  const cog = '<svg class="cog" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"><use href="#gear"/><circle r="62"/><circle class="ticks" r="71"/></svg>';
  const letters = (w) => w.replace(/\p{M}/gu, '').length; // Thai vowels and tone marks above or below take no width
  const word = (w, cls, light = '') => `<p class="hero-word ${cls}" style="--len: ${letters(w)}">${esc(w.toUpperCase())}${light}</p>`;
  const PARTS = ['lid', 'die', 'board', 'pins']; // chip layers, top to bottom
  const short = SITE.short || 'AI Center';

  // Browser tab, search results and shared links. Facebook and LINE don't run scripts, so update-share.bat copies these into both pages
  const share = SITE.share || {};
  const meta = (key) => document.querySelector(`meta[name="${key}"], meta[property="${key}"]`);
  if (th(share.title)) {
    const title = document.querySelector('title');
    const named = (page, name) => (page ? `${page} | ${name}` : name); // contact.html puts its own name first
    title.textContent = meta('og:title').content = named(title.dataset.thPage, th(share.title));
    title.dataset.en = esc(named(title.dataset.enPage, en(share.title)));
  }
  if (th(share.description)) {
    meta('description').content = meta('og:description').content = th(share.description);
    meta('description').setAttribute('data-en-content', en(share.description));
  }
  const site = share.url ? url(`${share.url.trim()}/`).replace(/\/+$/, '') : '';
  meta('og:image').content = [/^https?:/.test(share.image) ? '' : site, share.image || 'images/share.jpg'].filter(Boolean).join('/');

  // Names and hero
  const services = (SITE.services || []).slice(0, 4);
  put('.short', esc(short));
  put('.hero h1', `${text(SITE.name)}<br><span class="short">${esc(short)}</span>`);
  put('.hero .lead', text(SITE.slogan, 'คำโปรยของศูนย์', 'slogan'));
  put('.words', word(short, '', `<i data-word="${esc(short.toUpperCase())}"></i>`) + services.map((s, i) => word(en(s.label), `step-word word-${PARTS[i]}`)).join(''));
  put('.chip-labels', services.map((s, i) => `<li class="lab-${PARTS[i]}"><b>${num(i)}</b>${text(s.label)}</li>`).join(''));
  put('.caps', services.map((s, i) => `<li class="cap-${PARTS[i]}"><b>${num(i)}</b><strong>${text(s.title)}</strong><p>${text(s.short)}</p></li>`).join(''));

  put('.tape p', [short.toUpperCase(), 'FACULTY OF ENGINEERING', 'THAKSIN UNIVERSITY'].map((w) => `${esc(w)} <i>✦</i> `).join('').repeat(3));

  // Team
  const team = kept(SITE.team, 'name');
  put('.team', team.map((p, i) => `<article class="card person" style="--i: ${i}">
    <div class="photo">${cog}<svg class="face" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="36" r="19"/><path d="M10 100c0-26 17-39 40-39s40 13 40 39Z"/></svg>${photo(p.photo)}</div>
    <div class="who"><h3>${text(p.name, 'ชื่อ-นามสกุล', 'full name')}</h3>${wrap('p', text(p.position, 'ตำแหน่ง', 'position'))}${p.email ? `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : ''}</div>
  </article>`).join(''));

  // About
  put('.fill', text(SITE.headline, 'พาดหัวส่วนเกี่ยวกับเรา', 'About headline').replace(/งานวิจัย(?=[^<>]*<\/)/, '<span class="nw">$&</span>')); // the text, not the data-en copy of it
  put('.about-text', wrap('blockquote', text(SITE.vision, 'วิสัยทัศน์', 'vision')) + wrap('p', text(SITE.about, 'แนะนำศูนย์', 'about the center'))
    + wrap('p', text(SITE.history, 'ประวัติการก่อตั้งและปีที่เริ่มดำเนินงาน', 'founding history and year operations began')));
  put('.mission', (SITE.mission || []).map((m) => wrap('li', text(m))).join(''));
  put('.stats', kept(SITE.stats, 'number').map((s) => `<li><strong>${s.number ? esc(s.number) : text('', 'ตัวเลข', 'number')}</strong>${text(s.label)}</li>`).join(''));

  // Services: each panel shows its own layer of the chip
  put('.stack', services.map((s, i) => `<li class="panel" style="--i: ${i}">
    <div><b class="num" aria-hidden="true">${num(i)}</b><h3>${text(s.title)}</h3><p>${text(s.text)}</p></div>
    <div class="panel-art" aria-hidden="true">${cog}<div class="slab"><div class="layer layer-${PARTS[i]}"><i></i><i></i>${i ? '' : '<b>AI</b>'}</div></div></div>
  </li>`).join(''));

  // AI tools: a card each, and the same logos spread evenly around the orbit
  const tools = kept(SITE.tools, 'name');
  const badge = (t, cls) => `<span class="${cls}" aria-hidden="true">${esc(th(t.name)[0] || '?')}${photo(t.logo)}</span>`; // the letter shows when there is no logo
  put('.tools', tools.map((t) => `<li class="card tool">${badge(t, 'badge')}<h4>${text(t.name, 'ชื่อเครื่องมือ', 'tool name')}</h4>${wrap('p', text(t.text, 'คำอธิบายสั้น ๆ', 'short description'))}</li>`).join(''));
  const plane = document.querySelector('.plane');
  plane?.style.setProperty('--n', tools.length);
  plane?.insertAdjacentHTML('afterbegin', tools.map((t, i) => `<div class="arm" style="--a: ${45 + 360 / tools.length * i}deg">${badge(t, 'planet')}</div>`).join(''));
  if (!tools.length) document.querySelectorAll('.tools-title, .forge').forEach((el) => el.remove());

  // Projects
  const projects = kept(SITE.projects, 'title');
  put('.gallery', projects.map((p, i) => `<article class="project" style="--i: ${i}">
    <div class="shot">${photo(p.image)}</div><b class="num" aria-hidden="true">${num(i)}</b>
    <div class="project-copy">${wrap('span', text(p.field, 'สาขา', 'field'), 'tag')}<h3>${text(p.title, 'ชื่อโครงการ', 'project name')}</h3>${wrap('p', text(p.summary, 'คำอธิบาย 1–2 ประโยค และผลลัพธ์', '1–2 sentences and the results'))}${more(p.link)}</div>
  </article>`).join(''));

  // News: 2027-01-15 (or 2570-01-15) becomes "15 ม.ค. 2570" / "15 Jan 2027"; anything else is shown as typed
  const parse = (d) => {
    const [, y, m, date] = String(d || '').trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/) || [];
    const day = new Date(y > 2400 ? y - 543 : y, m - 1, date);
    return day.getDate() === Number(date) ? day : null; // no such day, or another format
  };
  console.assert(+parse('2570-1-15') === +new Date(2027, 0, 15) && +parse('2027-01-15') === +new Date(2027, 0, 15) && !parse('2027-02-31') && !parse('ม.ค. 2570') && !parse(''));
  const when = (d) => {
    const day = parse(d);
    if (!day) return text(d, 'วันที่', 'date');
    const month = (locale) => day.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
    return `<b>${day.getDate()}</b> ${text({ th: month('th-TH'), en: month('en-GB') })}`;
  };
  const news = kept(SITE.news, 'title');
  put('.news-list', news.map((n) => `<li>${wrap('div', when(n.date), 'when')}
    <article class="card">${photo(n.image)}<div><h3>${text(n.title, 'หัวข้อข่าว/กิจกรรม', 'headline')}</h3>${wrap('p', text(n.summary, 'สรุปสั้น ๆ', 'short summary'))}${more(n.link)}</div></article></li>`).join(''));

  // Contact
  const c = SITE.contact || {};
  const bare = (u) => esc(u.replace(/^https?:\/\/(www\.)?/, ''));
  const tel = (c.phone || '').match(/^[\d\s()+-]*/)[0].replace(/[^\d+]/g, ''); // without an extension such as "ต่อ 123"
  const map = c.map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('คณะวิศวกรรมศาสตร์ มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง')}`;
  const lineUrl = /^@/.test(c.line || '') ? `https://line.me/R/ti/p/${c.line}` : c.line;
  const button = (href, label, labelEn, cls) => `<a class="btn ${cls}" href="${esc(href)}" data-en="${labelEn}">${label}</a>`;
  put('.contact-actions:empty', (c.email ? button(`mailto:${c.email}`, 'ส่งอีเมลถึงศูนย์', 'Email the center', 'btn-primary') : '')
    + (tel ? button(`tel:${tel}`, 'โทรหาศูนย์', 'Call the center', c.email ? 'btn-ghost' : 'btn-primary') : '')
    + out(map, '<span data-en="Open the map">เปิดแผนที่</span>', `btn ${c.email || tel ? 'btn-ghost' : 'btn-primary'}`));
  put('.contact-list', [
    ['M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z', 'ที่ตั้ง', 'Location',
      [text(c.address, 'ที่อยู่', 'address'), text(c.room, 'อาคาร/ห้อง และรหัสไปรษณีย์', 'building, room, and postal code')].filter(Boolean).join('<br>')],
    ['M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z', 'โทรศัพท์', 'Phone',
      tel ? `<a href="tel:${tel}">${esc(c.phone)}</a>` : text(c.phone, 'เบอร์โทร', 'phone number')],
    ['M3 5h18v14H3ZM3 6l9 7 9-7', 'อีเมล', 'Email',
      c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : text('', 'อีเมลศูนย์', 'center email')],
    ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2', 'เวลาทำการ', 'Office hours', text(c.hours, 'วันและเวลาทำการ', 'office days and hours')],
    ['M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.8 1.9-1.8h1.7V2.6A20 20 0 0 0 15 2.4c-2.6 0-4.3 1.6-4.3 4.4v2.7H7.5V13h3.2v8Z', 'Facebook', 'Facebook',
      c.facebook ? out(c.facebook, bare(c.facebook)) : text('', 'ลิงก์เพจ', 'page link')],
    ['M12 3.5c5 0 9 3.2 9 7.2 0 3.3-4.3 6.7-9 10.3v-3.2c-5 0-9-3.1-9-7.1s4-7.2 9-7.2ZM8 9v3.5M12 9v3.5M16 9v3.5', 'LINE', 'LINE',
      c.line ? out(lineUrl, bare(c.line)) : text('', 'LINE ID หรือลิงก์', 'LINE ID or link')],
  ].filter((row) => row[3]).map(([icon, label, labelEn, html]) => `<div><dt>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icon}"/></svg><span data-en="${labelEn}">${label}</span></dt><dd>${html}</dd></div>`).join(''));

  // Background of the contact section: a train of gears that really mesh, drawn like the two behind the chip. All teeth have one size, so two axles
  // sit as far apart as their pitch circles (3.75 per tooth) add up to, neighbours turn opposite ways, and a turn takes as long as there are teeth
  const TRAIN = [ // teeth, the gear that drives it, where it sits seen from that one (degrees, clockwise from the right; none = same axle)
    [24], [18, 0, 205], [12, 0, 150], [24, 2, 170], [12, 1, 200], [12, 0, -50], [18, 0, 40], [12, 0],
  ];
  const RINGS = { 24: [62, 71], 18: [37, 47.5], 12: [12, 24] }; // plain circle, circle of ticks
  const outline = (teeth) => 'M' + Array.from({ length: teeth }, (_, i) => [[-8.625, -.3], [7.125, -.15], [7.125, .15], [-8.625, .3]].map(([out, side]) => {
    const r = 3.75 * teeth + out, a = (i + side) * 2 * Math.PI / teeth;
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }).join('L')).join('L') + 'Z';
  const wheels = [];
  for (const [teeth, by, at] of TRAIN) {
    const driver = wheels[by];
    if (!driver) wheels.push({ teeth, x: 0, y: 0, angle: 0, turn: 60, way: 1 });
    else if (at === undefined) wheels.push({ ...driver, teeth });
    else {
      const apart = 3.75 * (driver.teeth + teeth), rad = at * Math.PI / 180;
      wheels.push({
        teeth, x: driver.x + apart * Math.cos(rad), y: driver.y + apart * Math.sin(rad), turn: driver.turn * teeth / driver.teeth, way: -driver.way,
        angle: at + 180 - 180 / teeth + driver.teeth / teeth * (at - driver.angle), // a gap between its teeth meets the driver's tooth
      });
    }
  }
  put('.scene', `<div class="train">${wheels.map(({ teeth, x, y, angle, turn, way }) => {
    const [ring, ticks] = RINGS[teeth], half = 3.75 * teeth + 8; // whole ticks (6.2 long with their gap) starting inside a gap, so the circle closes without a double one
    return `<div class="wheel" style="--n:${teeth};--x:${x.toFixed(2)};--y:${y.toFixed(2)};transform:rotate(${(angle % 360).toFixed(3)}deg)">
      <svg class="cog" style="--half:${half};animation-duration:${turn}s;animation-direction:${way > 0 ? 'normal' : 'reverse'}" viewBox="${-half} ${-half} ${2 * half} ${2 * half}" focusable="false"><path d="${outline(teeth)}"/><circle r="${ring}"/><circle class="ticks" r="${ticks}" pathLength="${(6.2 * Math.round(2 * Math.PI * ticks / 6.2)).toFixed(1)}" stroke-dashoffset="3"/></svg></div>`;
  }).join('')}</div>`);

  // Footer
  const year = new Date().getFullYear();
  put('.footer-word', esc(short.toUpperCase()));
  document.querySelector('.footer-word').style.setProperty('--len', letters(short));
  put('.copyright', text({ th: `© ${year} ${short} คณะวิศวกรรมศาสตร์ มหาวิทยาลัยทักษิณ วิทยาเขตพัทลุง`, en: `© ${year} ${short}, Faculty of Engineering, Thaksin University, Phatthalung Campus` }));

  // Rows of cards: full rows where the count allows it (4 / 2, or 3), and a short last row is centered by the CSS
  const n = projects.length;
  const three = [3, 5, 6, 9];
  document.querySelector('.team')?.style.setProperty('--cols', three.includes(team.length) ? 3 : 4);
  document.querySelector('.gallery')?.style.setProperty('--cols', n < 3 || n === 4 ? 2 : 3);
  const projectsEl = document.getElementById('projects');
  projectsEl?.classList.toggle('pan', n >= 3);
  projectsEl?.style.setProperty('--n', n);

  // Published sections with nothing in them leave the page, and so do their menu links
  for (const [id, items] of [['team', team], ['projects', projects], ['news', news]]) {
    document.getElementById(id)?.toggleAttribute('hidden', !items.length);
    document.querySelectorAll(`nav a[href$="#${id}"]`).forEach((a) => { a.closest('li').hidden = !items.length; });
  }

  // Bar at the top: a mistake in data.js, or what the draft still needs
  const bar = document.querySelector('div.draft-bar');
  const missing = document.querySelectorAll('.todo').length + (SITE.logo ? 0 : 1);
  if (!window.SITE) bar.textContent = `ไฟล์ data.js มีจุดที่พิมพ์ผิด${window.dataError ? ` แถว ๆ บรรทัดที่ ${window.dataError}` : ''} มักเป็นเครื่องหมาย \` หรือ , ที่หายไป แก้แล้วกด Ctrl + F5`;
  else if (SITE.draft) bar.innerHTML = text({ th: `ฉบับร่าง: หน้านี้เหลืออีก ${missing} ช่องที่รอข้อมูลจริง (รวมโลโก้) กรอกได้ในไฟล์ data.js`, en: `Draft: ${missing} fields on this page still need real information (logo included). Fill them in data.js` });
  else bar.remove();

  // Logo: replaces the AI mark in the header, tools, footer, on the chip and in the browser tab. A wrong file name keeps the mark
  if (SITE.logo) {
    const logo = new Image();
    logo.alt = '';
    logo.onload = () => {
      document.querySelectorAll('.brand-mark, .layer-lid b').forEach((el) => { el.classList.add('logo'); el.replaceChildren(logo.cloneNode()); });
      document.querySelector('link[rel="icon"]').href = SITE.logo;
    };
    logo.src = SITE.logo;
  }
}

// Theme: the <head> script already applied the saved or system theme before first paint
const themeBtn = document.querySelector('.theme-btn');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const applyTheme = (theme) => {
  root.dataset.theme = theme;
  themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
  themeMeta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
};
applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  save('theme', next);
});

// Language: Thai is in the markup. English sits beside it in data-en (inner HTML)
// and data-en-<attr> (attributes). Only leaf text elements carry them, so swapping
// never touches the cards' listeners or the scroll-reveal classes.
const LANG_ATTRS = ['aria-label', 'title', 'content', 'lang'];
const applyLang = (lang) => {
  root.lang = lang;
  document.querySelectorAll('[data-en]').forEach((el) => {
    if (el.dataset.th === undefined) el.dataset.th = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.th;
  });
  for (const attr of LANG_ATTRS) {
    document.querySelectorAll(`[data-en-${attr}]`).forEach((el) => {
      if (!el.hasAttribute(`data-th-${attr}`)) el.setAttribute(`data-th-${attr}`, el.getAttribute(attr) ?? '');
      el.setAttribute(attr, el.getAttribute(`data-${lang}-${attr}`));
    });
  }
};
document.querySelector('.lang-btn').addEventListener('click', () => {
  const next = root.lang === 'en' ? 'th' : 'en';
  applyLang(next);
  save('lang', next);
});

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
// at the top of the page the draft bar pushes the header down, so fit the open menu to the space actually left
const fitMenu = () => {
  if (nav.classList.contains('open')) nav.style.maxHeight = `${innerHeight - toggle.closest('header').getBoundingClientRect().bottom}px`;
};
addEventListener('resize', fitMenu);
addEventListener('scroll', fitMenu, { passive: true });
const setOpen = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  fitMenu();
};
toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });

// Scroll reveal: content stays visible if JS is off or the user prefers reduced motion
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  const targets = '.section .container > :is(.eyebrow, h1, h2), .tools-title, .about-text > *, .cards > *,'
    + ' .flow:not(.gallery) > *, .stats > *, .news-list > li, .contact-actions, .contact-list > *';
  document.querySelectorAll(targets).forEach((el) => {
    const i = [...el.parentElement.children].indexOf(el);
    el.style.transitionDelay = `${Math.min(i, 5) * 90}ms`; // stagger siblings
    el.classList.add('reveal');
    // Drop the reveal styles once shown, so card hover transitions run without the delay
    const done = (e) => {
      // transitionend bubbles from children and fires for ::before too; wait for el's own fade
      if (e.target !== el || e.pseudoElement || e.propertyName !== 'opacity') return;
      el.removeEventListener('transitionend', done);
      el.classList.remove('reveal', 'in');
      el.style.transitionDelay = '';
    };
    el.addEventListener('transitionend', done);
    io.observe(el);
  });
}

// Numbers in the About section count up the first time they are seen
if (!reduceMotion) {
  const io = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    io.unobserve(target);
    const final = target.textContent; // may carry text around the number, such as "1,200+"
    const goal = Number(final.match(/[\d,]+/)[0].replace(/,/g, ''));
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1600);
      target.textContent = t < 1 ? final.replace(/[\d,]+/, Math.round(goal * (1 - (1 - t) ** 3)).toLocaleString('en-US')) : final;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  document.querySelectorAll('.stats strong').forEach((el) => { if (/\d/.test(el.textContent)) io.observe(el); });
}

// Stacked service panels: the CSS needs their height to keep long texts readable
const heights = new ResizeObserver((entries) => entries.forEach(({ target }) => target.style.setProperty('--h', `${target.offsetHeight}px`)));
document.querySelectorAll('.panel').forEach((el) => heights.observe(el));

// Endless animations rest while their section is off the screen
const markOffscreen = (entries) => entries.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting));
const rest = new IntersectionObserver((entries) => {
  markOffscreen(entries);
  // A busy browser may start some gears a few frames after the others: one start time for all of them keeps the teeth in mesh
  const turns = [...document.querySelectorAll('.contact:not(.offscreen) .wheel svg')].flatMap((gear) => gear.getAnimations());
  const start = document.timeline.currentTime - turns[0]?.currentTime;
  turns.forEach((turn) => { turn.startTime = start; });
}, { rootMargin: '80px' });
document.querySelectorAll('.hero-pin, .tapes, .section').forEach((el) => rest.observe(el));
const seen = new IntersectionObserver(markOffscreen); // no margin: the light passes over a heading once, so not before it is in view
document.querySelectorAll('.section :is(h1, h2)').forEach((el) => seen.observe(el));

// Sideways project gallery: a link reached with the Tab key may be off to the side, so scroll the page to its card
document.querySelector('.gallery')?.addEventListener('focusin', (e) => {
  const section = document.querySelector('.pan');
  const pin = section && getComputedStyle(section.firstElementChild);
  // Without the sideways layout (motion off, a short screen, no scroll timelines) the browser's own scrolling is right
  if (!section || pin.position !== 'sticky' || !e.target.matches(':focus-visible')) return;
  const cards = [...e.currentTarget.children];
  const progress = cards.indexOf(e.target.closest('.project')) / (cards.length - 1);
  requestAnimationFrame(() => { // after the browser's own scroll to the link
    const start = section.getBoundingClientRect().top + scrollY - parseFloat(pin.top); // the cards start moving under the header
    const end = start + parseFloat(pin.top) + section.offsetHeight - innerHeight;
    scrollTo({ top: start + progress * (end - start), behavior: 'instant' });
  });
});

// Motion button: beats the system setting either way. It floats while motion is off and sits in the footer otherwise (CSS)
{
  const btn = document.querySelector('.motion-btn');
  btn.innerHTML = reduceMotion ? '<span aria-hidden="true">▶</span> เปิดแอนิเมชัน' : '<span aria-hidden="true">❚❚</span> ปิดแอนิเมชัน';
  btn.dataset.en = reduceMotion ? '<span aria-hidden="true">▶</span> Play animations' : '<span aria-hidden="true">❚❚</span> Stop animations';
  btn.addEventListener('click', () => {
    save('motion', reduceMotion ? 'full' : 'off');
    location.replace(location.pathname); // without ?motion=full, which would win over the choice
  });
}

// Card spotlight follows the pointer
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
    if (reduceMotion) return;
    card.style.setProperty('--tx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`); // lean toward the pointer
    card.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
  });
});

// Hero chip turns and tilts toward the mouse; the CSS transition on --hz/--rx smooths it
const chip = document.querySelector('.chip');
if (chip && !reduceMotion) {
  const stage = chip.querySelector('.chip-stage');
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  chip.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return; // a touch drag is a scroll
    const r = chip.getBoundingClientRect();
    // offset* ignores transforms, so the turning stack can't feed back into its own center
    const half = stage.offsetWidth * .7071;
    const x = clamp((e.clientX - r.left - stage.offsetLeft - stage.offsetWidth / 2) / half);
    const y = clamp(((e.clientY - r.top) / r.height) * 2 - 1);
    chip.style.setProperty('--hz', `${x * 35}deg`);
    chip.style.setProperty('--rx', `${55 - y * 8}deg`);
  });
  chip.addEventListener('pointerleave', () => {
    chip.style.removeProperty('--hz');
    chip.style.removeProperty('--rx');
  });
}

// Hero scroll scene: the CSS plays it from the scroll position. Here, past OPEN_AT, each layer in turn is .on, together with its label and caption
const hero = document.querySelector('.hero');
const pin = document.querySelector('.hero-pin');
let heat = 1; // the sparks below rise up to three times faster as the chip opens
if (pin && !reduceMotion) {
  const OPEN_AT = 0.25; // the chip is fully open by then in the CSS
  const parts = ['lid', 'die', 'board', 'pins'].map((n) => hero.querySelectorAll(`.layer-${n}, .lab-${n}, .cap-${n}, .word-${n}`));
  const bar = document.querySelector('.draft-bar');
  let start = 0; // scroll position where the hero sticks, and for how long it stays; measured in fit()
  let length = 0; // 0 while the scene is off
  let current = -1;
  const step = () => {
    const p = length > 1 ? Math.min(1, Math.max(0, (scrollY - start) / length)) : 0;
    heat = 1 + 2 * Math.min(1, p / OPEN_AT);
    const next = p < OPEN_AT ? -1 : Math.min(3, Math.floor((p - OPEN_AT) / (1 - OPEN_AT) * 4));
    if (next === current) return;
    current = next;
    pin.classList.toggle('stepping', current >= 0);
    parts.forEach((els, i) => els.forEach((el) => el.classList.toggle('on', i === current)));
  };
  const fit = () => {
    setScrub(); // from the <head> script
    // the draft bar pushes the first view down, so the text keeps clear of the bottom edge by its height
    pin.style.setProperty('--bar-h', `${bar ? bar.offsetHeight : 0}px`);
    pin.style.setProperty('--pin-h', `${pin.offsetHeight}px`);
    // content taller than the screen scrolls to its end before it sticks, so nothing is ever cut off
    const top = Math.min(document.querySelector('.site-header').offsetHeight, innerHeight - pin.offsetHeight);
    hero.style.setProperty('--pin-top', `${top}px`);
    start = hero.getBoundingClientRect().top + scrollY - top;
    length = hero.offsetHeight - pin.offsetHeight;
    step();
  };
  addEventListener('scroll', step, { passive: true });
  addEventListener('resize', fit);
  const sizes = new ResizeObserver(fit); // language switch, late fonts
  sizes.observe(pin);
  if (bar) sizes.observe(bar);
}

// Hero: drifting neural network that links to the pointer, and sparks rising from the bottom
for (const canvas of document.querySelectorAll('.hero-canvas')) {
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement; // the hero's pinned screen
  const LINK = 140; // px: nodes closer than this get a line
  const LEVELS = 8; // lines and sparks are drawn in this many steps of brightness, each step in one go
  const levels = () => Array.from({ length: LEVELS }, () => new Path2D());
  const alpha = (rgb, level, max) => `rgba(${rgb}, ${(level + 0.5) / LEVELS * max})`;
  let w = 0;
  let h = 0;
  let nodes = [];
  let sparks = [];
  let mouse = null;
  let running = false;
  let looping = false;
  let last = 0;
  let color = {};
  const readColors = () => { // from CSS, so the network follows the theme
    const cs = getComputedStyle(document.documentElement);
    const v = (name) => cs.getPropertyValue(name).trim();
    color = { line: v('--a-rgb'), link: v('--b-rgb'), dot: v('--ember') };
  };
  readColors();

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const widthChanged = hero.clientWidth !== w;
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Keep nodes on height-only changes (mobile URL bar) so the network doesn't jump
    if (widthChanged) {
      const count = Math.min(90, Math.max(28, Math.round((w * h) / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
      sparks = Array.from({ length: Math.min(80, Math.round(w / 16)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        v: 0.3 + Math.random() * 1.2,
        r: 0.7 + Math.random() * 1.9,
        seed: Math.random() * 7,
      }));
    }
  };

  const draw = (t = 1) => { // t: time since the last drawing, in 60ths of a second, so every screen shows the same speed
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx * t;
      n.y += n.vy * t;
      if (n.x < 0) n.vx = Math.abs(n.vx); else if (n.x > w) n.vx = -Math.abs(n.vx);
      if (n.y < 0) n.vy = Math.abs(n.vy); else if (n.y > h) n.vy = -Math.abs(n.vy);
    }
    const lines = levels();
    const links = levels();
    const join = (paths, a, b, reach) => {
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const d = dx * dx + dy * dy;
      if (d >= reach * reach) return;
      const path = paths[Math.min(LEVELS - 1, Math.floor((1 - Math.sqrt(d) / reach) * LEVELS))];
      path.moveTo(a.x, a.y);
      path.lineTo(b.x, b.y);
    };
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) join(lines, nodes[i], nodes[j], LINK);
      if (mouse) join(links, nodes[i], mouse, LINK * 1.5);
    }
    const glow = levels();
    for (const s of sparks) {
      s.y -= s.v * heat * t;
      s.x += Math.sin(s.y / 40 + s.seed) * 0.5 * t;
      if (s.y < -5) { s.y = h + 5; s.x = Math.random() * w; }
      // flicker, and burn out toward the top
      const path = glow[Math.floor((0.6 + 0.4 * Math.sin(s.y / 14 + s.seed)) * Math.min(1, s.y / h + 0.15) * (LEVELS - 0.01))];
      path.moveTo(s.x + s.r, s.y);
      path.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    }
    const dots = new Path2D();
    for (const n of nodes) {
      dots.moveTo(n.x + 1.8, n.y);
      dots.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
    }
    ctx.lineWidth = 1;
    lines.forEach((path, i) => { ctx.strokeStyle = alpha(color.line, i, 0.45); ctx.stroke(path); });
    if (mouse) links.forEach((path, i) => { ctx.strokeStyle = alpha(color.link, i, 0.8); ctx.stroke(path); });
    glow.forEach((path, i) => { ctx.fillStyle = alpha(color.link, i, 1); ctx.fill(path); });
    ctx.fillStyle = color.dot;
    ctx.fill(dots);
  };

  // The pause between drawings leaves the browser free frames for scrolling: about 60 drawings a second at most, half as many on slow machines
  const loop = (now) => {
    looping = running;
    if (!looping) return;
    draw(Math.min(now - last, 50) * 0.06);
    last = now;
    setTimeout(requestAnimationFrame, 10, loop);
  };

  resize();
  draw(); // one static frame; reduced-motion users keep only this
  new ResizeObserver(() => { resize(); if (!running) draw(); }).observe(hero);
  new MutationObserver(() => { readColors(); if (!running) draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if (!reduceMotion) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
    hero.addEventListener('pointerleave', () => { mouse = null; });
    // Animate only while the hero is on screen
    new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running && !looping) { looping = true; last = performance.now(); requestAnimationFrame(loop); }
    }).observe(hero);
  }
}

// Last, so everything the script wrote is there to translate
if (saved('lang') === 'en') applyLang('en');
root.dataset.ready = 'true'; // everything above ran: update-share.bat saves nothing without it
