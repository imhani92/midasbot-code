$(document).ready(function(){
    $('.gen_label').click(function(){
        $('.input_gender').removeClass('gender_ch');
        $('.input_gender',this).addClass('gender_ch');
    });
    
    $('.all_agree').click(function(){
        $(this).toggleClass('chk');
        $('.each_agree .agree_chk').toggleClass('on');
    });
    
    $('.each_agree').click(function(){
        $(this).toggleClass('chk');
    });
    
    /*모달 영역*/
    /*[필수] 이용약관 클릭시*/
    $('.each_agree:nth-child(2)').click(function(){
        $('.terms_modal1').addClass('show');
        $('.blur').addClass('show');
    });
    /*[필수] 개인정보 취급방침 클릭시*/
    $('.each_agree:nth-child(3)').click(function(){
        $('.terms_modal2').addClass('show');
        $('.blur').addClass('show');
    });
    /*닫기버튼, 확인버튼 클릭시*/
    $('.terms_close, .terms_ok').click(function(){
        $('.terms_modal').removeClass('show');
        $('.blur').removeClass('show');
    });
});