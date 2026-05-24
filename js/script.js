/* =========================================================
   script.js — Oryna Tahirova
   1) Перемикач теми (звертається до DOM, змінює клас <body>)
   2) Слайд-шоу з перегортанням по колу
   ========================================================= */

/* ---------------------------------------------------------
   1. ПЕРЕМИКАЧ ТЕМИ
   Кнопки викликають setTheme(), яка змінює клас на <body>.
   Вибір зберігається в localStorage, щоб не скидався.
   --------------------------------------------------------- */
function setTheme(themeName) {
  var body = document.body;

  // прибираємо обидві теми, додаємо обрану — це і є зміна атрибута DOM
  body.classList.remove('theme-light', 'theme-dark');
  body.classList.add('theme-' + themeName);

  // запам'ятовуємо вибір
  try {
    localStorage.setItem('site-theme', themeName);
  } catch (e) {
    /* якщо localStorage недоступний — просто ігноруємо */
  }

  // підсвічуємо активну кнопку
  var buttons = document.querySelectorAll('.theme-switch button');
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute('data-theme') === themeName) {
      buttons[i].classList.add('active');
    } else {
      buttons[i].classList.remove('active');
    }
  }
}

// При завантаженні сторінки відновлюємо збережену тему (або світлу за замовчуванням)
function initTheme() {
  var saved = 'light';
  try {
    saved = localStorage.getItem('site-theme') || 'light';
  } catch (e) {
    saved = 'light';
  }
  setTheme(saved);
}

/* ---------------------------------------------------------
   2. СЛАЙД-ШОУ (перегортання по колу)
   --------------------------------------------------------- */
var slideIndex = 0;
var slides = [];
var dots = [];

function showSlide(n) {
  if (slides.length === 0) return;

  // перегортання по колу:
  if (n >= slides.length) { slideIndex = 0; }       // після останнього -> перший
  else if (n < 0) { slideIndex = slides.length - 1; } // перед першим -> останній
  else { slideIndex = n; }

  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove('is-active');
    if (dots[i]) dots[i].classList.remove('active');
  }
  slides[slideIndex].classList.add('is-active');
  if (dots[slideIndex]) dots[slideIndex].classList.add('active');

  // лічильник «3 / 9»
  var counter = document.getElementById('slide-counter');
  if (counter) {
    counter.textContent = (slideIndex + 1) + ' / ' + slides.length;
  }
}

function changeSlide(step) {
  showSlide(slideIndex + step);
}

function goToSlide(n) {
  showSlide(n);
}

function initSlideshow() {
  slides = document.querySelectorAll('.slideshow .slide');
  dots = document.querySelectorAll('.slide-dots button');
  if (slides.length > 0) {
    showSlide(0);

    // автоперегортання кожні 5 секунд (по колу)
    setInterval(function () {
      changeSlide(1);
    }, 5000);
  }
}

/* ---------------------------------------------------------
   Запуск після завантаження сторінки
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initSlideshow();
});
