(function ($) {
    "use strict";

// Animsition Loading（带兜底，避免资源慢加载时卡住首屏）
(function () {
    var hidden = false;
    function handlePreloader() {
        if (hidden) return;
        hidden = true;
        var preloader = $('.animsition-preloader');
        if (preloader.length) {
            preloader.delay(150).fadeOut(400);
        }
    }
    $(window).on('load', handlePreloader);
    $(handlePreloader);
    setTimeout(handlePreloader, 1200);
})();

// Header Sticky & Back-to-top
function updateScrollUI() {
    var scrollTop = $(window).scrollTop();
    var stickytop = $('#header.sticky-top .bg-transparent');
    var stickytopslide = $('#header.sticky-top-slide');

    if (scrollTop > 1) {
        stickytop.addClass('sticky-on-top');
    } else {
        stickytop.removeClass('sticky-on-top');
    }

    if (scrollTop > 120) {
        stickytopslide.find('.primary-menu').addClass('sticky-on');
    } else {
        stickytopslide.find('.primary-menu').removeClass('sticky-on');
    }

    if (scrollTop > 400) {
        $('#back-to-top').fadeIn(200);
    } else {
        $('#back-to-top').fadeOut(200);
    }
}
$(window).on('scroll', updateScrollUI);
$(updateScrollUI);

// Smooth Scroll（修复未传 e 参数、支持无动画偏好、防止空/外部 href 报错）
var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
$('.smooth-scroll').on('click', function (e) {
    var sectionTo = $(this).attr('href');
    if (!sectionTo || sectionTo.charAt(0) !== '#' || sectionTo.length < 2) return;
    var $target = $(sectionTo);
    if (!$target.length) return;

    e.preventDefault();
    var offset = $('body').hasClass('side-header') ? 0 : 68;
    var top = Math.max(0, $target.offset().top - offset);

    if (prefersReducedMotion) {
        window.scrollTo(0, top);
    } else {
        $('html, body').stop().animate({ scrollTop: top }, 900, 'easeInOutExpo');
    }
});

// Mobile Menu（与 Bootstrap collapse 状态保持同步）
$('#header-nav').on('show.bs.collapse', function () {
    $('.navbar-toggler').addClass('show').attr('aria-expanded', 'true');
}).on('hide.bs.collapse', function () {
    $('.navbar-toggler').removeClass('show').attr('aria-expanded', 'false');
});
$('.navbar-nav a').on('click', function () {
    if ($('#header-nav').hasClass('show')) {
        $('#header-nav').collapse('hide');
    }
});

// Parallax Background（移动端及减少动态效果时跳过，避免卡顿）
if (!prefersReducedMotion && $(window).width() > 991 && $.fn.parallaxie) {
    $('.parallax').each(function () {
        $(this).parallaxie({
            speed: 0.4
        });
    });
}

// Back to Top
$('#back-to-top').on('click', function (e) {
    e.preventDefault();
    if (prefersReducedMotion) {
        window.scrollTo(0, 0);
    } else {
        $('html, body').stop().animate({ scrollTop: 0 }, 700, 'easeInOutExpo');
    }
});

})(jQuery);
