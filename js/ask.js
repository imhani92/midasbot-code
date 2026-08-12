$(document).ready(function(){
    $('.ask_list').click(function(){
        $(this).toggleClass('show');
        $('.ask_reply',this).slideToggle(300);
    });
});