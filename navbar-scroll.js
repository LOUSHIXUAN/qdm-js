$(function () {

    var lastScrollTop = 0;
    var delta = 5;
    var navbar = $('.navbar-inner');
    var navbarHeight = navbar.outerHeight();

    $(window).on('scroll', function () {
        var st = $(this).scrollTop();

        if (Math.abs(lastScrollTop - st) <= delta) return;

        if (st > 100) {
    navbar.addClass('nav-show');
} else {
    navbar.removeClass('nav-show');
}

        lastScrollTop = st;
    });

});

