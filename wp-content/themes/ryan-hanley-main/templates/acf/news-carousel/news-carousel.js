// window.addEventListener("load", function () {
console.log("swiper?");
var newsCarousel = new Swiper(".news-carousel__swiper", {
  slidesPerView: 1,
  spaceBetween: 10,
  lazy: true,
  navigation: {
    nextEl: ".news-carousel__swiper__next",
    prevEl: ".news-carousel__swiper__prev",
  },
  breakpoints: {
    540: {
      slidesPerView: 2,
    },
    960: {
      slidesPerView: 3,
    },
  },
});
// });
