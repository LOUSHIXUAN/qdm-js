$(function () {

    var showOffset = 200;   // 滑超過 200px 才顯示
    var navbar = $('.navbar-inner');

    // 預設先隱藏
    navbar.removeClass('nav-show');

    $(window).on('scroll', function () {
        var scrollTop = $(this).scrollTop();

        if (scrollTop >= showOffset) {
            navbar.addClass('nav-show');
        } else {
            navbar.removeClass('nav-show');
        }
    });

});
