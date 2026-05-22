import fs from 'fs';
import PDFDocument from 'pdfkit';

const PAGE_W = 595.28;
const PAGE_H = 841.89;

const SIDEBAR_W   = 195;
const SIDEBAR_PAD = 22;
const MAIN_X      = SIDEBAR_W + 26;
const MAIN_W      = PAGE_W - SIDEBAR_W - 52;

// Palette (portfolio colours)
const C = {
  navy:       '#052e87',
  navyDark:   '#031d5e',
  navyLine:   '#1a3a8f',
  accent:     '#e86d3a',
  beige:      '#f5efe6',
  dark:       '#2d2a24',
  muted:      '#5f5646',
  white:      '#ffffff',
  sideText:   '#dce8ff',
  sideMuted:  '#8da8e8',
  skillBg:    '#0a2e7a',
};

const doc = new PDFDocument({
  margin: 0,
  size: 'A4',
  info: { Title: 'Ruben Corral – CV', Author: 'Ruben Corral' },
});
doc.pipe(fs.createWriteStream('./public/Ruben_Corral_CV.pdf'));

// ─── BACKGROUNDS ────────────────────────────────────────────────
doc.rect(0,          0, SIDEBAR_W, PAGE_H).fill(C.navy);
doc.rect(SIDEBAR_W,  0, PAGE_W - SIDEBAR_W, PAGE_H).fill(C.beige);

// Accent stripe at top of main area
doc.rect(SIDEBAR_W, 0, PAGE_W - SIDEBAR_W, 5).fill(C.accent);

// Thin separator line between columns
doc.rect(SIDEBAR_W - 1, 0, 2, PAGE_H).fill(C.navyDark);

// ─── SIDEBAR ────────────────────────────────────────────────────
let sY = 36;
const sW = SIDEBAR_W - SIDEBAR_PAD * 2;

// Avatar placeholder circle
const avatarR = 36;
const avatarX = SIDEBAR_W / 2;
doc.circle(avatarX, sY + avatarR, avatarR).fill(C.navyDark);
doc.circle(avatarX, sY + avatarR, avatarR - 2).lineWidth(2).stroke(C.accent);
// Initials
doc.font('Helvetica-Bold').fontSize(20).fillColor(C.accent)
   .text('RC', avatarX - 14, sY + avatarR - 13, { width: 28, align: 'center' });
sY += avatarR * 2 + 18;

// Name
doc.font('Helvetica-Bold').fontSize(18).fillColor(C.white)
   .text('Ruben', SIDEBAR_PAD, sY, { width: sW, align: 'center' });
sY += 23;
doc.font('Helvetica-Bold').fontSize(18).fillColor(C.accent)
   .text('Corral', SIDEBAR_PAD, sY, { width: sW, align: 'center' });
sY += 26;

// Role
doc.font('Helvetica').fontSize(7.5).fillColor(C.sideMuted)
   .text('FULL STACK DEVELOPER', SIDEBAR_PAD, sY, {
     width: sW, align: 'center', characterSpacing: 1.8,
   });
sY += 24;

// ── Separator ──
const sep = () => {
  doc.rect(SIDEBAR_PAD, sY, sW, 1).fill(C.navyLine);
  sY += 14;
};
sep();

// ── Contact ──
const sectionLabel = (label) => {
  doc.font('Helvetica-Bold').fontSize(7).fillColor(C.accent)
     .text(label, SIDEBAR_PAD, sY, { characterSpacing: 2, width: sW });
  sY += 14;
};

sectionLabel('CONTACTO');

const contacts = [
  ['Email',    'rubencorralromero2018@gmail.com'],
  ['Ubicación','Granada, Andalucía, España'],
  ['GitHub',   'github.com/Rubencalii'],
  ['LinkedIn', 'linkedin.com/in/rubencorral'],
];
contacts.forEach(([label, text]) => {
  doc.rect(SIDEBAR_PAD, sY + 2.5, 4, 4).fill(C.accent);
  doc.font('Helvetica-Bold').fontSize(6.5).fillColor(C.sideMuted)
     .text(label.toUpperCase(), SIDEBAR_PAD + 8, sY, { width: sW - 8, characterSpacing: 0.8 });
  sY += 10;
  doc.font('Helvetica').fontSize(7.5).fillColor(C.sideText)
     .text(text, SIDEBAR_PAD + 8, sY, { width: sW - 8, lineGap: 1 });
  sY += 15;
});
sY += 4;
sep();

// ── Skills ──
sectionLabel('HABILIDADES');

const skills = [
  ['PHP / Symfony',        0.72],
  ['Java / Spring',        0.62],
  ['JavaScript',           0.68],
  ['React',                0.63],
  ['HTML5 / CSS3',         0.70],
  ['Tailwind CSS',         0.60],
  ['MySQL / PostgreSQL / MariaDB', 0.65],
  ['Docker',               0.58],
  ['Git / Linux',          0.70],
  ['Vue 3',                0.54],
  ['Three.js / WebGL',     0.50],
];
const barH = 3.5;
const barW = sW;
skills.forEach(([name, level]) => {
  doc.font('Helvetica').fontSize(8).fillColor(C.sideText)
     .text(name, SIDEBAR_PAD, sY, { width: sW });
  sY += 11;
  doc.rect(SIDEBAR_PAD, sY, barW, barH).fill(C.skillBg);
  doc.rect(SIDEBAR_PAD, sY, barW * level, barH).fill(C.accent);
  sY += barH + 9;
});
sY += 2;
sep();

// ── Tools ──
sectionLabel('HERRAMIENTAS');
const tools = ['Git', 'Docker', 'Composer', 'NPM / Vite', 'Postman', 'REST APIs', 'Linux'];
tools.forEach(t => {
  doc.rect(SIDEBAR_PAD, sY + 3.5, 3, 3).fill(C.accent);
  doc.font('Helvetica').fontSize(8).fillColor(C.sideText)
     .text(t, SIDEBAR_PAD + 8, sY, { width: sW - 8 });
  sY += 13;
});
sY += 4;
sep();

// ── Idiomas ──
sectionLabel('IDIOMAS');
const langs = [['Español', 'Nativo'], ['Inglés', 'B2 Intermedio-Alto']];
langs.forEach(([lang, level]) => {
  doc.font('Helvetica-Bold').fontSize(8).fillColor(C.sideText).text(lang, SIDEBAR_PAD, sY);
  doc.font('Helvetica').fontSize(7.5).fillColor(C.sideMuted)
     .text(level, SIDEBAR_PAD, sY + 11, { width: sW });
  sY += 26;
});

// ─── MAIN CONTENT ───────────────────────────────────────────────
let mY = 18;

const mainSection = (title) => {
  if (mY > 18) mY += 6;
  doc.font('Helvetica-Bold').fontSize(10).fillColor(C.navy)
     .text(title, MAIN_X, mY, { characterSpacing: 1.2, width: MAIN_W });
  mY += 14;
  doc.rect(MAIN_X, mY, 32, 2).fill(C.accent);
  mY += 10;
};

const bodyText = (text, opts = {}) => {
  doc.font('Helvetica').fontSize(9).fillColor(C.dark)
     .text(text, MAIN_X, mY, { width: MAIN_W, lineGap: 2, align: 'justify', ...opts });
  mY = doc.y + 4;
};

// ── Perfil ──
mainSection('PERFIL PROFESIONAL');
bodyText(
  'Desarrollador Full Stack con formación en DAW y SMR, apasionado por construir aplicaciones ' +
  'web robustas y escalables de principio a fin. Especializado en backend PHP/Symfony y Java/Spring, ' +
  'y frontend con React, JavaScript y CSS moderno. Familiarizado con entornos 3D web (Three.js) y ' +
  'orientado a la calidad del código y las buenas prácticas.'
);

// ── Proyectos ──
mainSection('PROYECTOS DESTACADOS');

const projects = [
  {
    name: 'TFG — Sistema de Gestión Completo',
    tags: 'PHP · Laravel · MySQL · MVC',
    desc: 'Aplicación web completa desarrollada como Proyecto de Fin de Grado. Arquitectura MVC con ' +
          'Laravel, autenticación, gestión de roles, panel de administración y pruebas unitarias.',
    url: 'github.com/Rubencalii',
  },
  {
    name: 'SaaS Pádel — Gestión y Reservas',
    tags: 'PHP · Laravel · MySQL · Multi-tenant',
    desc: 'Plataforma SaaS para la gestión completa de clubes de pádel. Sistema multi-tenant, reserva ' +
          'online de pistas, gestión de socios, pagos y dashboard analítico en tiempo real.',
    url: 'github.com/Rubencalii',
  },
  {
    name: 'Portfolio 3D Interactivo',
    tags: 'Vue 3 · Three.js · TypeScript · GSAP · Vite',
    desc: 'Portfolio personal con escena WebGL inmersiva, animaciones scroll-driven con GSAP, ' +
          'sistema i18n (ES/EN), preloader y transiciones de página fluidas.',
    url: 'github.com/Rubencalii',
  },
  {
    name: 'Pokédex App',
    tags: 'JavaScript Vanilla · PokeAPI · CSS',
    desc: 'SPA cliente conectada a PokeAPI. Búsqueda y filtrado en tiempo real, vistas de detalle ' +
          'e interfaz completamente responsiva.',
    url: 'github.com/Rubencalii',
  },
];

projects.forEach((p, i) => {
  // Accent dot + name
  doc.rect(MAIN_X, mY + 4, 5, 5).fill(C.accent);
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(C.dark)
     .text(p.name, MAIN_X + 10, mY, { width: MAIN_W - 10 });
  mY = doc.y + 2;

  doc.font('Helvetica-Oblique').fontSize(7.5).fillColor(C.muted)
     .text(p.tags, MAIN_X + 10, mY, { width: MAIN_W - 10 });
  mY = doc.y + 3;

  doc.font('Helvetica').fontSize(8.5).fillColor(C.dark)
     .text(p.desc, MAIN_X + 10, mY, {
       width: MAIN_W - 10, lineGap: 1.5, align: 'justify',
     });
  mY = doc.y + (i < projects.length - 1 ? 10 : 4);
});

// ── Formación ──
mainSection('FORMACIÓN');

const education = [
  {
    degree: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
    school: 'IES · Granada',
    year: '2024 – 2026',
    note: 'Especialización en PHP, TypeScript, Vue, bases de datos y desarrollo backend/frontend.'
  },
  {
    degree: 'Técnico en Sistemas Microinformáticos y Redes (SMR)',
    school: 'IES · Granada',
    year: '2022 – 2024',
    note: 'Fundamentos de redes, administración de sistemas Linux/Windows y hardware.'
  },
];

education.forEach((e) => {
  const yearX = MAIN_X + MAIN_W - 52;
  doc.font('Helvetica-Bold').fontSize(9).fillColor(C.dark)
     .text(e.degree, MAIN_X, mY, { width: MAIN_W - 58 });
  doc.font('Helvetica').fontSize(7.5).fillColor(C.accent)
     .text(e.year, yearX, mY, { width: 52, align: 'right' });
  mY = doc.y + 2;

  doc.font('Helvetica').fontSize(8).fillColor(C.muted)
     .text(e.school, MAIN_X, mY, { width: MAIN_W });
  mY = doc.y + 3;

  doc.font('Helvetica').fontSize(8).fillColor(C.dark)
     .text(e.note, MAIN_X, mY, { width: MAIN_W, lineGap: 1.2, align: 'justify' });
  mY = doc.y + 14;
});

// ── Soft skills ──
mainSection('COMPETENCIAS');
const softSkills = [
  'Arquitectura limpia y código mantenible',
  'Trabajo en equipo y metodologías ágiles (Scrum)',
  'Resolución de problemas complejos',
  'Aprendizaje autónomo y continuo',
  'Atención al detalle y orientación al usuario',
];
softSkills.forEach(s => {
  doc.rect(MAIN_X, mY + 4, 4, 4).fill(C.accent);
  doc.font('Helvetica').fontSize(8.5).fillColor(C.dark)
     .text(s, MAIN_X + 10, mY, { width: MAIN_W - 10 });
  mY = doc.y + 4;
});

// ─── FOOTER ─────────────────────────────────────────────────────
doc.rect(SIDEBAR_W, PAGE_H - 28, PAGE_W - SIDEBAR_W, 28).fill(C.dark);
doc.font('Helvetica').fontSize(7).fillColor('#8a8070')
   .text(
     'rubencorralromero2018@gmail.com  ·  github.com/Rubencalii  ·  Granada, España',
     MAIN_X, PAGE_H - 17,
     { width: MAIN_W, align: 'center' }
   );

doc.end();
console.log('✓ CV generado en ./public/Ruben_Corral_CV.pdf');
