function setTheme(themeName) {
  var body = document.body;

  body.classList.remove('theme-light', 'theme-dark');
  body.classList.add('theme-' + themeName);

  try {
    localStorage.setItem('site-theme', themeName);
  } catch (e) {
  }

  var buttons = document.querySelectorAll('.theme-switch button');
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute('data-theme') === themeName) {
      buttons[i].classList.add('active');
    } else {
      buttons[i].classList.remove('active');
    }
  }
}

function initTheme() {
  var saved = 'light';
  try {
    saved = localStorage.getItem('site-theme') || 'light';
  } catch (e) {
    saved = 'light';
  }
  setTheme(saved);
}

var slideIndex = 0;
var slides = [];
var dots = [];

function showSlide(n) {
  if (slides.length === 0) return;

  if (n >= slides.length) { slideIndex = 0; }
  else if (n < 0) { slideIndex = slides.length - 1; }
  else { slideIndex = n; }

  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove('is-active');
    if (dots[i]) dots[i].classList.remove('active');
  }
  slides[slideIndex].classList.add('is-active');
  if (dots[slideIndex]) dots[slideIndex].classList.add('active');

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

    setInterval(function () {
      changeSlide(1);
    }, 5000);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initSlideshow();
});
