$(document).ready(function () {
    $(".phone").mask('+7 (999)-999-99-99');
});

$(document).ready(function () {

    $('.increment').on('click', incrementsVal);
    $('.decrement').on('click', decrementVal);

    function incrementsVal() {
        var parent_val = $(this).parents('.add-catalog-for-shop');
        var input_val = $(parent_val).find('input[type=text]').val();
        input_val++;
        $(parent_val).find('input[type=text]').val(input_val)
    }

    function decrementVal() {
        var parent_val = $(this).parents('.add-catalog-for-shop');
        var input_val = $(parent_val).find('input[type=text]').val();
        input_val--;
        if (input_val <= 1) {
            $(parent_val).find('input[type=text]').val('1')
        } else {
            $(parent_val).find('input[type=text]').val(input_val)

        }
    }

});


$(document).ready(function () {
    var time = 0;
    $('.open-menu').on('click', function () {
        $(this).toggleClass('close-menu');
        if (window.innerHeight < 380) {
        }
        if ($(this).hasClass('close-menu')) {
            $('.menu-cnt').addClass('transition-menu');
            $('.menu-header-mobile').css({'width': '100%', transition: '0.3s'});
            $('body').addClass('body_fix');
            var menu_li = $(".sidenav>ul>li");
            $(menu_li).each(function () {
                time++;
                $(this).css({'transition-delay': '0.' + time + 's'});
                $(this).addClass('anim-menu');
                $('.menu-cnt').addClass('transition-menu');
            })
        } else {
            $('.menu-cnt').addClass('menu-width');
            $('body').removeClass('body_fix');
            $('.menu-cnt').removeClass('transition-menu');
            time = 0;
            var menu_lis = $(".sidenav ul li");
            $(menu_lis).each(function () {
                if ($(this).hasClass('anim-menu')) {
                    $(this).removeClass('anim-menu');
                    $(this).css({'opacity': '1', transition: '0.2s'})
                }
            })
        }

    });
    $('.for-mobile-bg').on('click', function () {
        if ($('.open-menu').hasClass('close-menu')) {
            $('.open-menu').removeClass('close-menu')
        }
        $('.menu-cnt').removeClass('transition-menu');
        $('.menu-cnt').css({width: '0%!important'});
        $('body').removeClass('body_fix');
        time = 0;
        var menu_li = $(".sidenav ul li");
        $(menu_li).each(function () {
            if ($(this).hasClass('anim-menu')) {
                $(this).removeClass('anim-menu');
                $(this).css({'opacity': '0', transition: '0.2s'})
            }
        })
    })
});

$(document).ready(function () {
    $('.search-block').on('click', function (e) {
        $(this).toggleClass('open-search');
        openSearchMenu(this, 'search-box');
        e.stopPropagation();
    });
    $('.search-box').on('click', function (e) {
        e.stopPropagation();
    });

    function openSearchMenu($this, search_box) {
        let search_block = $($this).find('.' + search_box);
        $(search_block).slideToggle(400);
    }

    $(document).on('click', function () {
        $('.search-box').slideUp();
        $('.search-block').removeClass('open-search')
    });
    $('.close-input-search').on('click', function () {
        $('.search-box').slideUp();
        $('.search-block').removeClass('open-search')
    })
});


$('.open_modal').on('click', function () {
    var attr = $(this).attr('data-val');
    var modal = $('#' + attr);
    let isCopyText = $(this).attr('data-is-copy-text');
    if (isCopyText) {
        $('.add-text-btn')[0].innerText = $(this)[0].innerText;
    }
    modal.removeClass('out');
    modal.fadeIn();
});

$('.close').on('click', function () {
    var prt = $(this).parents('.modal');
    prt.addClass('out')
    setTimeout(function () {
        prt.fadeOut();
    }, 100);

});
$('.close_this').on('click', function () {
    var prt = $(this).parents('.modal');
    prt.addClass('out');
    setTimeout(function () {
        prt.fadeOut();
    }, 100)

});
$(window).on('click', function (event) {
    $('.modal').each(function () {
        var gtattr = $(this).attr('id');
        var new_mod = $('#' + gtattr);
        var md_cnt = $(new_mod).find('.modal-content');

        if (event.target === $(md_cnt)[0]) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)
        }
        if (event.target === this) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)

        }
    })
});

$('.open-catalog').on('click', function (e) {
    $(this).toggleClass('open-catalog__act-bg');
    $('.catalog-the-menu').toggleClass('catalog-menu__active');
    e.stopPropagation()
});

$(window).on('click', function (e) {
    let menuBLock = $('.catalog-the-menu');
    if (e.target !== menuBLock) {
        menuBLock.removeClass('catalog-menu__active')
    }
});
$('.catalog-the-menu').on('click', function (e) {
    e.stopPropagation()
});

$('.search-coil-pro-click').on('click', function () {
    $(this).parent().toggleClass('search-coil-active');
});
$('.catalog-the-menu>ul>li>a').on('click', function () {
    $(this).parent().toggleClass('menu-drop-active');
});

$('.catalog-sort-name strong').on('click', function (e) {
    $(this).parent().toggleClass('click-open-leng');
    e.stopPropagation()

});

$('.catalog-sort-drop ul li a').on('click', function () {
    var text_in = $('.catalog-sort-name strong').html();
    let selected_text = $(this).html();
    $('.catalog-sort-name strong').html(selected_text);
    $(this).html(text_in)
    $('.catalog-sort-name').removeClass('click-open-leng');

});

$(window).on('click', function (e) {
    let menuSort = $('.catalog-sort-name');
    if (e.target !== menuSort) {
        menuSort.removeClass('click-open-leng')
    }
});
$('.catalog-sort-drop ul li a').on('click', function (e) {
    e.stopPropagation()
});

$('.close-filter-in-mob').on('click', function (e) {
    $('.catalog-filter').toggleClass('catalog-filter-active');
    e.stopPropagation()
});
$('.catalog-filter-close').on('click', function () {
    $('.catalog-filter').removeClass('catalog-filter-active')
});

$(window).on('click', function (e) {
    let menuCat = $('.catalog-filter');
    if (e.target !== menuCat) {
        menuCat.removeClass('catalog-filter-active')
    }
});

$('.catalog-filter').on('click', function (e) {
    e.stopPropagation()
});

$('.need-consultation-inp label input').on('click', function () {
    $(this).parent().toggleClass('grich-active')
});

$('.open-purchase').on('click', function () {
    $(this).parent().parent().toggleClass('purchase-history-box-active')
});

$('.for-all-charac').on('click', function () {
    $('.unlike-other-presses').removeClass('unlike-other-act');
    $('.ops-for-all-charac').addClass('ops-for-all-act');
});

$('.for-unlike-other').on('click', function () {
    $('.ops-for-all-charac').removeClass('ops-for-all-act');
    $('.unlike-other-presses').addClass('unlike-other-act');
});




$('.menu a').click(function () {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '')
        && location.hostname == this.hostname) {
        var $target = $(this.hash);
        $target = $target.length && $target
            || $('[name=' + this.hash.slice(1) + ']');
        if ($target.length) {
            var targetOffset = $target.offset().top - 10;
            $('html,body')
                .animate({scrollTop: targetOffset}, 2000);
            return false;
        }
    }
});


$(function () {
    var Accordion = function (el, multiple) {
        this.el = el || {};
        this.multiple = multiple || false;

        // Variables privadas
        var links = this.el.find('.link');
        // Evento


        links.on('click', {el: this.el, multiple: this.multiple}, this.dropdown)
    };

    Accordion.prototype.dropdown = function (e) {
        var $el = e.data.el;
        $this = $(this),
            $next = $this.next();

        $next.slideToggle();


        if (!$this.hasClass('open')) {
            $this.addClass('open')
        } else {
            $this.removeClass('open')
        }
    };

    var accordion = new Accordion($('#accordion'), false);
});


$(document).ready(function () {

    var swiper = new Swiper(".reliable-slide", {
        slidesPerView: 1,
        spaceBetween: 30,
        slidesPerGroup: 1,
        loop: true,
        effect: "fade",
        loopFillGroupWithBlank: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },

    });
    var swiper_cargo = new Swiper(".cargo-categories-slider", {
        slidesPerView: 4,
        slidesPerGroup: 1,
        loop: true,
        breakpoints: {
            '1200': {
                slidesPerView: 4,
                slidesPerGroup: 1,
            },
            '992': {
                slidesPerView: 3,
                slidesPerGroup: 1,
            },
            '768': {
                slidesPerView: 2,
                slidesPerGroup: 1,
            },
            '320': {
                slidesPerView: 1,
                slidesPerGroup: 1,
            },

        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },

    });

    var swiper_buyer = new Swiper(".buyer-recommendations-slider", {
        slidesPerView: 2,
        slidesPerGroup: 1,
        loop: true,
        breakpoints: {
            '1200': {
                slidesPerView: 2,
                slidesPerGroup: 1,
            },
            '767': {
                slidesPerView: 2,
                slidesPerGroup: 1,
            },
            '320': {
                slidesPerView: 1,
                slidesPerGroup: 1,
            },
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });


    var swiper_video = new Swiper(".video-reviews-slider", {
        slidesPerView: 1,
        spaceBetween: 30,
        slidesPerGroup: 1,

        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });


    var swiperSphinx = new Swiper(".sphinx-small-slid", {
        spaceBetween: 10,
        slidesPerView: 6,
        freeMode: true,
        watchSlidesProgress: true,

        breakpoints: {
            '1290': {
                slidesPerView: 6,
                slidesPerGroup: 1,
            },
            '1170': {
                slidesPerView: 4,
                slidesPerGroup: 1,
            },
            '768': {
                slidesPerView: 4,
                slidesPerGroup: 1,
            },
            '320': {
                slidesPerView: 3,
                slidesPerGroup: 1,
            },

        },

    });
    var swiperSphinx2 = new Swiper(".sphinx-photo-slid", {
        spaceBetween: 10,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        thumbs: {
            swiper: swiperSphinx,
        },

    });

});
var swiper_cargo = new Swiper(".recommended-products-slider", {
    slidesPerView: 5,
    slidesPerGroup: 1,
    loop: true,
    breakpoints: {
        '1290': {
            slidesPerView: 5,
            slidesPerGroup: 1,
        },
        '992': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '768': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '574': {
            slidesPerView: 2,
            slidesPerGroup: 1,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
        },

    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

});

$(document).ready(function () {
    $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
        disableOn: 200,
        type: 'iframe',
        mainClass: 'mfp-fade',
        removalDelay: 160,
        preloader: false,
        fixedContentPos: false
    });
});


let sliders = document.getElementsByClassName('nonlinear');

for (let i = 0; i < sliders.length; i++) {

    let slid = sliders[i];
    noUiSlider.create(slid, {
        connect: true,
        behaviour: 'tap',
        start: [document.getElementById(slid.getAttribute('data-id') + '-lower-value').value, document.getElementById(slid.getAttribute('data-id') + '-upper-value').value],
        range: {
            'min': [parseInt(slid.getAttribute('data-min'))],
            'max': [parseInt(slid.getAttribute('data-max'))]
        },
    });

    // document.getElementById(slid.getAttribute('data-id') + '-lower-value').value = 0;
    // document.getElementById(slid.getAttribute('data-id') + '-upper-value').value = slid.getAttribute('data-max');
    document.getElementById(slid.getAttribute('data-id') + '-lower-value').addEventListener('change', function () {
        sliders[this.getAttribute('data-index')].noUiSlider.set([this.value, null]);
        // check();
    });
    document.getElementById(slid.getAttribute('data-id') + '-upper-value').addEventListener('change', function () {
        sliders[this.getAttribute('data-index')].noUiSlider.set([null, this.value]);
        // check();

    });

    slid.noUiSlider.on('slide', function (values, handle, unencoded, isTap, positions) {
        var nodes = [
            document.getElementById(this.target.getAttribute('data-id') + '-lower-value'), // 0
            document.getElementById(this.target.getAttribute('data-id') + '-upper-value'),  // 1
        ];

        nodes[handle].value = parseInt(values[handle]);

    });
    slid.noUiSlider.on('end', function (values, handle, unencoded, isTap, positions) {
        let data = $('form').serializeArray();
        // filter(data)
        // check()
    });
}


class StarRating {
    constructor(parentClassName, childStarValueClassName) {
        this.starParent = document.getElementsByClassName(parentClassName)[0];
        if (childStarValueClassName) {
            this.starValue = document.querySelector('.' + parentClassName + ' .' + childStarValueClassName);
            if (this.starValue) {
                this.starValue.innerHTML = '0'
            }
        }
    }

    changeStar(value) {
        const childStars = this.starParent.children[0].children;
        for (let i = 0; i <= childStars.length - 1; i++) {
            childStars[i].classList.remove('stars-acts')
        }
        for (let i = 0; i <= value; i++) {
            childStars[i].classList.add('stars-acts')
        }
        if (this.starValue) {
            this.starValue.innerHTML = (value + 1).toString()
        }
    }
}

const starDetails = new StarRating('P-card-starts-js', 'P-star-value');
const starsModal = new StarRating('P-modal-stars', 'P-star-value');

