$(document).ready(function(){
    /*플러그인*/
    AOS.init({
        once: true,
    }); 
    
    /*pc메뉴에 마우스 오버시*/
    $('.manu_wrap').hover(function(){
        $('.inner_menu_wrap, .inner_bg').addClass('show');
    },function(){
        $('.inner_menu_wrap, .inner_bg').removeClass('show');
    });
    
    /*pc헤더 아이콘 클릭시*/
    $('.btn_search, .btn_m_search').click(function(){
        $('.search_box, .white').addClass('show');
        $('.btn_search, .btn_m_search').addClass('change');
    });
    
    /*pc 검색창 영역 close 클릭시*/
    $('.btn_close').click(function(){
        $('.search_box, .white').removeClass('show');
        $('.btn_search, .btn_m_search').removeClass('change');
    });
    
    /*모바일 메뉴 클릭시*/
    $('.m_menu').click(function(){
        $(this).toggleClass('show');
        $('.m_inner', this).slideToggle(200);
        
        var NEXT = $(this).next('li');
        if ($(this).hasClass('show')) {
            $(NEXT).addClass('hide');
        } else {
            $(NEXT).removeClass('hide');
        }
    });
    
    /*모바일 메뉴 버튼 클릭시*/
    $('.btn_m_menu').click(function(){
        $('.m_menu_wrap, .black').addClass('show');
        $('body, html').css({
            overflow: "hidden"
        });
    });
    
    $('.m_menu_close').click(function(){
        $('.m_menu_wrap, .black').removeClass('show');
        $('body, html').css({
            overflow: "auto"
        });
    });
    
    /*퀵 버튼 영역*/
    $(window).scroll(function(){
        var TOP = $(window).scrollTop();
        
         if (TOP>250) {
            $('.quick').fadeIn(300);
         } else {
             $('.quick').fadeOut(300);
         }
     });
    
    $('.quick').click(function(){
        $('body, html').animate({
            scrollTop:0
        },"slow");
    });
    
    /*페이지네이션 영역*/
    $('.page_num').click(function(){
        $('.page_num').removeClass('on');
        $(this).addClass('on');
    });
});