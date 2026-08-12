$(document).ready(function(){
    AOS.init();

    function swiperSlide() {
        var swiper = new Swiper(".mySwiper", {
            slidesPerView : 3,
            centeredSlides: true,
            loop : true,
            loopAdditionalSlides : 1,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
    }
    swiperSlide();

    function clickEvent() {
        $('.tf_link').on('click',function(){
            $('.tf_link').removeClass('on');
            $(this).toggleClass('on');
        });
    
        $('.tf_btn_wrap > .tf_img01').on('click',function(){
            $('.tf_img_wrap > div').removeClass('on');
            $('.tf_img_wrap > .tf_img01').addClass('on');
        });
        $('.tf_btn_wrap > .tf_img02').on('click',function(){
            $('.tf_img_wrap > div').removeClass('on');
            $('.tf_img_wrap > .tf_img02').addClass('on');
        });
        $('.tf_btn_wrap > .tf_img03').on('click',function(){
            $('.tf_img_wrap > div').removeClass('on');
            $('.tf_img_wrap > .tf_img03').addClass('on');
        });
        $('.tf_btn_wrap > .tf_img04').on('click',function(){
            $('.tf_img_wrap > div').removeClass('on');
            $('.tf_img_wrap > .tf_img04').addClass('on');
        });
        $('.tf_btn_wrap > .tf_img05').on('click',function(){
            $('.tf_img_wrap > div').removeClass('on');
            $('.tf_img_wrap > .tf_img05').addClass('on');
        });
        $('.tf_btn_wrap > .tf_img06').on('click',function(){
            $('.tf_img_wrap > div').removeClass('on');
            $('.tf_img_wrap > .tf_img06').addClass('on');
        });
        $('.tf_btn_wrap > .tf_img07').on('click',function(){
            $('.tf_img_wrap > div').removeClass('on');
            $('.tf_img_wrap > .tf_img07').addClass('on');
        });
    }
    clickEvent();
});