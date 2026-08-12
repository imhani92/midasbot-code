$(document).ready(function(){
    $('.manual_name').on('click',function(){
        $(this).toggleClass('on');
        $('+ .inner_manual', this).stop().slideToggle(300);
    });
});