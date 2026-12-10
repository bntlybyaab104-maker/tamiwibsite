const langBtn = document.getElementById('langBtn');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
let currentLang = localStorage.getItem('portfolioLanguage') || 'en';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('portfolioLanguage', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.dataset[lang];
  });
  document.querySelectorAll('[data-en-html]').forEach(el => {
    el.innerHTML = el.dataset[lang + 'Html'];
  });

  langBtn.textContent = lang === 'en' ? 'العربية' : 'English';
  langBtn.setAttribute('aria-label', lang === 'en' ? 'Switch to Arabic' : 'Switch to English');
}

langBtn.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'ar' : 'en'));

menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
window.addEventListener('scroll', () => {
  document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
});
setLanguage(currentLang);

const codeRain = document.createElement('div');
codeRain.className = 'code-rain';
codeRain.setAttribute('aria-hidden', 'true');

const codeSamples = [
  'C++',
  'const',
  'let data = []',
  'SELECT * FROM',
  'class Tami',
  'function build()',
  'HTML',
  '<section>',
  '0x01 0x10',
  'return true;',
  'while (learning)',
  '.container',
  'SQL',
  'Java'
];

for (let index = 0; index < 18; index += 1) {
  const code = document.createElement('span');
  code.textContent = codeSamples[index % codeSamples.length];
  code.style.left = `${(index * 37 + 7) % 96}%`;
  code.style.setProperty('--duration', `${14 + (index % 7) * 2.4}s`);
  code.style.setProperty('--delay', `${-(index * 1.7)}s`);
  code.style.setProperty('--drift', `${((index % 5) - 2) * 18}px`);
  codeRain.appendChild(code);
}

document.body.appendChild(codeRain);

const skillImages = [
  { file: 'img/images (1).jpg', alt: 'Coding illustration for C++' },
  { file: 'img/OIP.webp', alt: 'Java and object-oriented programming illustration' },
  { file: 'img/download.jpg', alt: 'Web development illustration for HTML and CSS' },
  { file: 'img/images.jpg', alt: 'Database server illustration for SQL' },
  { file: 'img/th.webp', alt: 'JavaScript logo illustration' },
  { file: 'img/download.webp', alt: 'Data structures illustration' },
  { file: 'img/download (1).webp', alt: 'Information technology illustration' },
  { file: 'img/images (2).jpg', alt: 'Problem solving and UI illustration' }
];

const skillCards = document.querySelectorAll('.skill-card[href]');
skillCards.forEach((card, index) => {
  const image = skillImages[index % skillImages.length];
  const visual = document.createElement('div');
  visual.className = 'skill-visual';
  visual.innerHTML = `<img src="${image.file}" alt="${image.alt}" loading="eager">`;
  card.insertBefore(visual, card.firstChild);

  card.addEventListener('mousemove', event => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-5px) perspective(800px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

const skillDetail = document.querySelector('.skill-detail');
if (skillDetail) {
  const pageName = window.location.pathname.split('/').pop();
  const match = pageName.match(/mylearn(\d+)/);
  const skillIndex = match ? (Number(match[1]) - 1) : 0;
  const image = skillImages[skillIndex % skillImages.length];
  const visual = document.createElement('div');
  visual.className = 'skill-detail-visual';
  visual.innerHTML = `<img src="${image.file}" alt="${image.alt}" loading="eager">`;
  skillDetail.insertBefore(visual, skillDetail.firstChild);

  skillDetail.addEventListener('mousemove', event => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 4}deg)`;
  });

  skillDetail.addEventListener('mouseleave', () => {
    visual.style.transform = '';
  });
}
