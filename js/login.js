$(document).ready(function(){
    $('.ch_txt').click(function(){
        $('.checkbox').toggleClass('show');
    });
    
    $('.find_PW_p').click(function(){
        $('.PW_modal_wrap').addClass('show');
        $('.blur').addClass('show');
    });
    
    $('.PW_close').click(function(){
        $('.PW_modal_wrap').removeClass('show');
        $('.blur').removeClass('show');
        $('.step1').removeClass('hide');
    });
    
    $('.btn_certify').click(function(){
        $('.step1').addClass('hide');
    });
});