const progressBar = document.querySelector('#progressBar');
const navLinks = [...document.querySelectorAll('.nav a')];
const trackedSections = [...document.querySelectorAll('[data-track]')];
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

const updateScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  let current = '';
  trackedSections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.section === current));
};

window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const tabButtons = [...document.querySelectorAll('[data-work-tab]')];
const tabPanels = [...document.querySelectorAll('[data-work-panel]')];
tabButtons.forEach(button => button.addEventListener('click', () => {
  const target = button.dataset.workTab;
  tabButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
  });
  tabPanels.forEach(panel => {
    const selected = panel.dataset.workPanel === target;
    panel.hidden = !selected;
    panel.classList.toggle('active', selected);
    if (selected) panel.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  });
}));
