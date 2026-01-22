$(function () {

    var lastScrollTop = 0;
    var delta = 5;
    var navbar = $('.navbar-inner');
    var navbarHeight = navbar.outerHeight();

    $(window).on('scroll', function () {
        var st = $(this).scrollTop();

        if (Math.abs(lastScrollTop - st) <= delta) return;

        if (st > lastScrollTop && st > navbarHeight) {
            // 向下滑 → 顯示導覽列
            navbar.addClass('nav-show');
        } else {
            // 向上滑 → 隱藏導覽列
            if (st <= 10) {
                navbar.removeClass('nav-show');
            }
        }

        lastScrollTop = st;
    });

});
