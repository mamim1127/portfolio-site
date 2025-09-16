// JavaScript Document

// ヘッダー
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// ハンバーガーメニュー
const ham = document.querySelector('#js-hamburger');
const nav = document.querySelector('#js-nav');
ham.addEventListener('click', () => {
  nav.classList.toggle('is-open');
  ham.classList.toggle('is-open');
});

// スライダー(swiper.js)
const swiper = new Swiper('.swiper-explanation .swiper', {
  slidesPerView: 1.2,
  spaceBetween: 24,
  grabCursor: true,
  speed: 500,
  breakpoints: {
    768: {
      slidesPerView: 'auto',
        pagination: {
          el: '.swiper-explanation__controls .swiper-pagination-progressbar',
          type: 'progressbar',
        },
    },
  },
  pagination: {
    el: '.swiper-explanation__controls--sp .swiper-pagination-bullets',
    type: 'bullets',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-explanation__controls .swiper-button-next',
    prevEl: '.swiper-explanation__controls .swiper-button-prev',
  },
});

