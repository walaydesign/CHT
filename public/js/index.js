var swiperFree = new Swiper(".free-swiper", {
  slidesPerView: 2.5,
  spaceBetween: 20,
});

var swiperRank = new Swiper(".rank-swiper", {
  slidesPerView: 2.5,
  spaceBetween: 20,
});

var swiperNew = new Swiper(".new-swiper", {
  slidesPerView: 2.5,
  spaceBetween: 20,
});

$(".btn-play").click(function () {
    let music = $(this).parents(".swiper_item_pic").find(".bg-music")[0];
    music.play();
});