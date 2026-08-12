$(document).ready(function(){
    /*섹션3*/
    /*텍스트 클릭시 이미지 변경*/
    $('.auto_txt_box .auto_list01').click(function(){
        $('.auto_img').hide();
        $('.auto_img01').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom01').fadeIn(200);
    });
    $('.auto_txt_box .auto_list02').click(function(){
        $('.auto_img').hide();
        $('.auto_img02').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom02').fadeIn(200);
    });
    $('.auto_txt_box .auto_list03').click(function(){
        $('.auto_img').hide();
        $('.auto_img03').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom03').fadeIn(200);
    });
    $('.auto_txt_box .auto_list04').click(function(){
        $('.auto_img').hide();
        $('.auto_img04').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom04').fadeIn(200);
    });
    $('.auto_txt_box .auto_list05').click(function(){
        $('.auto_img').hide();
        $('.auto_img05').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom05').fadeIn(200);
    });
    $('.auto_txt_box .auto_list06').click(function(){
        $('.auto_img').hide();
        $('.auto_img06').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom06').fadeIn(200);
    });
    $('.auto_txt_box .auto_list07').click(function(){
        $('.auto_img').hide();
        $('.auto_img07').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom07').fadeIn(200);
    });
    $('.auto_txt_box .auto_list08').click(function(){
        $('.auto_img').hide();
        $('.auto_img08').fadeIn(200);
        $('.auto_bottom div').hide();
        $('.auto_bottom08').fadeIn(200);
    });
    /*텍스트에 적용될 css 변경*/
    $('.auto_list').click(function(){
        $('.auto_list').removeClass('on');
        $(this).addClass('on');
    })
});