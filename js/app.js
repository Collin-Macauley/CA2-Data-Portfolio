// light - dark toggle
const theme = document.getElementById('theme');
const page = document.documentElement;

theme.checked = matchMedia('(prefers-color-scheme: light)').matches;
page.dataset.bsTheme = theme.checked ? 'light' : 'dark';

theme.addEventListener('change', () => {
  page.dataset.bsTheme = theme.checked ? 'light' : 'dark';
});


// video carousel
const slides = document.querySelectorAll('.video-slide');
const count = document.querySelector('.slide-count');
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const prev = (current - 1 + slides.length) % slides.length;
  const next = (current + 1) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.remove('is-active', 'is-prev', 'is-next');
    slide.querySelector('video').pause();
    slide.inert = i !== current;
  });

  slides[current].classList.add('is-active');
  slides[prev].classList.add('is-prev');
  slides[next].classList.add('is-next');
  count.textContent = `Video ${current + 1} of ${slides.length}`;
}

document.getElementById('prev-video').addEventListener('click', () => showSlide(current - 1));
document.getElementById('next-video').addEventListener('click', () => showSlide(current + 1));

showSlide(0);


// Burger menu +  close on click
const menu = document.getElementById('menu');

document.querySelectorAll('.site-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});


// fills in proj modal based on info set in html/ the one we click
const projectModal = document.getElementById('project-modal');

projectModal.addEventListener('show.bs.modal', event => {
  const button = event.relatedTarget;
  const card = button.closest('.project');
  const details = card.querySelector('template').content.cloneNode(true);

  projectModal.querySelector('.modal-title').textContent = card.querySelector('h3').textContent;
  projectModal.querySelector('.modal-body').replaceChildren(details);
  projectModal.querySelector('.modal-github').href = button.dataset.github;
});
