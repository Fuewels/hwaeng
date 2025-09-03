// window.addEventListener("load", function () {

var logoCarousel = new Swiper(".logo-carousel", {
  slidesPerView: 2,
  spaceBetween: 20,
  lazy: true,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    960: {
      slidesPerView: 6,
    },
  },
});
// });
