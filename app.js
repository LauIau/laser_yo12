// 1. Слайдер акций (автопрокрутка + клики по стрелкам и точкам)
const slides = document.querySelectorAll('.slider__slide');
const dots = document.querySelectorAll('.slider__dot');
const prevBtn = document.querySelector('.slider__arrow--prev');
const nextBtn = document.querySelector('.slider__arrow--next');
const slider = document.getElementById('promoSlider');

let currentSlide = 0;
let slideTimer;

function showSlide(index) {
currentSlide = (index + slides.length) % slides.length;
slides.forEach((s, i) => s.classList.toggle('is-active', i === currentSlide));
dots.forEach((d, i) => d.classList.toggle('is-active', i === currentSlide));
}

function startAutoSlide() {
slideTimer = setInterval(() => showSlide(currentSlide + 1), 7000);
}

function resetAutoSlide() {
clearInterval(slideTimer);
startAutoSlide();
}

prevBtn.addEventListener('click', () => { showSlide(currentSlide - 1); resetAutoSlide(); });
nextBtn.addEventListener('click', () => { showSlide(currentSlide + 1); resetAutoSlide(); });
dots.forEach(dot => {
dot.addEventListener('click', () => {
showSlide(Number(dot.dataset.slide));
resetAutoSlide();
});
});

slider.addEventListener('mouseenter', () => clearInterval(slideTimer));
slider.addEventListener('mouseleave', startAutoSlide);
startAutoSlide();

// 2. Всплытие текста в «Услугах» и только текста в «Отзывах» при скролле
const observer = new IntersectionObserver((entries, obs) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add('is-visible');
obs.unobserve(entry.target);
}
});
}, { threshold: 0.2 });

document.querySelectorAll('.reveal-on-scroll, .reveal-review').forEach(el => observer.observe(el));

// 3. Переключение категорий прайса (данные из исходных прайс-листов студии)
const priceData = {
laser: [
{ name: 'Голени', price: '2100 ₽' },
{ name: 'Бедра', price: '2500 ₽' },
{ name: 'Ноги полностью', price: '3800 ₽' },
{ name: 'Бикини классическое', price: '1200 ₽' },
{ name: 'Бикини глубокое', price: '2100 ₽' },
{ name: 'Подмышки', price: '600 ₽' },
{ name: 'Руки полностью', price: '2500 ₽' },
{ name: 'Лицо (комплекс)', price: '1500 ₽', desc: 'верхняя губа + подбородок + виски + шея' }
],
wax: [
{ name: 'Подмышки', price: '400 ₽' },
{ name: 'Руки до локтя', price: '600 ₽' },
{ name: 'Руки полностью', price: '900 ₽' },
{ name: 'Голени', price: '900 ₽' },
{ name: 'Ноги полностью', price: '1600 ₽' },
{ name: 'Бикини классическое', price: '900 ₽' },
{ name: 'Бикини глубокое', price: '1500 ₽' }
],
complex: [
{ name: 'Комплекс 1', price: '2200 ₽', desc: 'подмышки + гл. бикини' },
{ name: 'Комплекс 2', price: '2600 ₽', desc: 'гл. бикини + голени/бедра' },
{ name: 'Комплекс 3', price: '3000 ₽', desc: 'подмышки + гл. бикини + голени' },
{ name: 'Комплекс 4', price: '3600 ₽', desc: 'гл. бикини + ноги полностью' },
{ name: 'Комплекс 5', price: '4000 ₽', desc: 'подмышки + гл. бикини + ноги полностью' },
{ name: 'Комплекс 6', price: '4900 ₽', desc: 'подмышки + руки до локтя + гл. бикини + ноги полностью' },
{ name: 'Комплекс 7', price: '5500 ₽', desc: 'подмышки + руки полностью + гл. бикини + ноги полностью' }
],
brows: [
{ name: 'Ламинирование ресниц', price: '1500 ₽' },
{ name: 'Долговременная укладка бровей', price: '500 ₽' },
{ name: 'Коррекция бровей', price: '600 ₽' },
{ name: 'Окрашивание бровей (краска/хна)', price: '400 ₽' },
{ name: 'Оформление бровей', price: '900 ₽', desc: 'коррекция + окрашивание' }
]
};

const priceList = document.getElementById('priceList');
const tabs = document.querySelectorAll('.tab');

function renderPrice(category) {
priceList.innerHTML = priceData[category].map(item => `
<div class="price-row">
<div class="price-row__name">
${item.name}
${item.desc ? `<span class="price-row__desc">${item.desc}</span>` : ''}
</div>
<div class="price-row__cost">${item.price}</div>
<a href="https://dikidi.net/2157236" target="_blank" rel="noopener" class="price-row__btn">выбрать</a>
</div>
`).join('');
}

tabs.forEach(tab => {
tab.addEventListener('click', () => {
tabs.forEach(t => {
t.classList.remove('is-active');
t.setAttribute('aria-selected', 'false');
});
tab.classList.add('is-active');
tab.setAttribute('aria-selected', 'true');
renderPrice(tab.dataset.category);
});
});

renderPrice('laser');

//Кнопка «Вверх»
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
  scrollTopBtn.type = 'button';

  const getScrollY = () =>
    window.scrollY ||
    window.pageYOffset ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;

  const toggleScrollTop = () => {
    scrollTopBtn.classList.toggle('is-visible', getScrollY() > 300);
  };

  window.addEventListener('scroll', toggleScrollTop, { passive: true });
  document.addEventListener('scroll', toggleScrollTop, { passive: true });
  toggleScrollTop();

  scrollTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (!scrollTopBtn) return;

  scrollTopBtn.type = 'button';

  const getScrollY = () =>
    window.scrollY ||
    window.pageYOffset ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;

  const updateBtn = () => {
    scrollTopBtn.classList.toggle('is-visible', getScrollY() > 250);
  };

  window.addEventListener('scroll', updateBtn, { passive: true });
  document.addEventListener('scroll', updateBtn, { passive: true });
  updateBtn();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

