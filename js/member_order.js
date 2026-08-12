$(document).ready(function(){
    $('.charge_list_box').click(function(){
        $('.charge_list').slideToggle(300);
        $(this).toggleClass('show');
    });
    
    $('.agree_wrap').click(function(){
        $('.chk_box').toggleClass('show');
    });
});