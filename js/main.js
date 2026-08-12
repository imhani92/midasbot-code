$(document).ready(function(){
    /*슬라이드 플러그인*/
    /*사진 영역*/
    var galleryThumbs = new Swiper('.gallery-thumbs', {
        slidesPerView: 1,
        effect: 'fade',
        freeMode: true,
        watchSlidesVisibility: true,
        watchSlidesProgress: true,
        grabCursor: false,
        allowTouchMove: false, //마우스로 슬라이드 못하게
        pagination: {
          el: ".swiper-pagination",
          type: "fraction",
        },
    });
    /*텍스트 영역*/
    var galleryTop = new Swiper('.gallery-top', {
        effect: 'fade',
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        thumbs: {
            swiper: galleryThumbs
        },
        pagination: {
          el: ".swiper-pagination",
          type: "fraction",
        },
    });
    
    
    /*섹션2 스크롤 이벤트 영역*/
    $(window).scroll(function(){
        var TOP = $(window).scrollTop();
        console.log(TOP);
         if (TOP>750) {
            $('.sec02').addClass('show');
        }
     });
});