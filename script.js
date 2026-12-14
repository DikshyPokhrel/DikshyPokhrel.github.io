const roles = [
  'AI & Full-Stack Systems',
  'ML Research & Vision Transformers',
  'FastAPI & React Applications',
  'Linux Kernel Benchmarks'
];

const typingEl = document.getElementById('typing-target');
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function tickTyping() {
  if (!typingEl) return;
  const current = roles[roleIdx];

  if (deleting) {
    charIdx--;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(tickTyping, 350);
      return;
    }
    setTimeout(tickTyping, 38);
  } else {
    charIdx++;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tickTyping, 1800);
      return;
    }
    setTimeout(tickTyping, 65);
  }
}

setTimeout(tickTyping, 1600);

// Project inventory filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const cats = card.dataset.category || '';
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// EN / JP Language Toggle
const btnEn = document.getElementById('btn-en');
const btnJp = document.getElementById('btn-jp');

function setLanguage(lang) {
  if (btnEn && btnJp) {
    btnEn.classList.toggle('active', lang === 'en');
    btnJp.classList.toggle('active', lang === 'jp');
  }
  document.querySelectorAll('[data-en][data-jp]').forEach((el) => {
    el.textContent = el.dataset[lang];
  });
}

if (btnEn && btnJp) {
  btnEn.addEventListener('click', () => setLanguage('en'));
  btnJp.addEventListener('click', () => setLanguage('jp'));
}
