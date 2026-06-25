
console.log('yomikomi')


$(document).ready(function () {
    console.log('yomikomi443')



    console.log('yomikomi444')

    $('.loading-title-mask').animate({

        width: '100%'

    }, 600, function () {

        $('.loading-title-text').css('opacity', '1');

        $('.loading-title-mask').animate({

            right: '100%',
            width: '0%'

        }, 600);

    });

    // --------------------
    // サブタイトル帯
    // --------------------

    setTimeout(function () {

        $('.loading-sub-mask').animate({

            width: '100%'

        }, 600, function () {

            $('.loading-sub-text').css('opacity', '1');

            $('.loading-sub-mask').animate({

                right: '100%',
                width: '0%'

            }, 600);

            setTimeout(function () {
                $('#loading').animate({

                    right: '100%',
                    width: '20%',

                }, 600, function () {

                    $('.loading-title-hide').addClass('active');

                    $('#loading').animate({

                        background: 'transparent'
                    }, 800, function () {

                        $('.loading-title-text').css('opacity', '0');
                        $('.loading-sub-text').css('opacity', '0');

                        $('.loading-title-hide').addClass('end');
                        $('.loading-sub-hide').addClass('end');

                        setTimeout(function () {

                            $('#loading').css('display', 'none');

                        }, 800);

                    });
                });

            }, 1500);




            // ローディング終了後に実行

            // TOP
            setTimeout(function () {

                $('header li').eq(0).find('span')
                    .addClass('show');

            }, 3500);

            // ABOUT
            setTimeout(function () {

                $('header li').eq(1).find('span')
                    .addClass('show');

            }, 3500);

            // WORKS
            setTimeout(function () {

                $('header li').eq(2).find('span')
                    .addClass('show');

            }, 3500);

            // 文字表示
            setTimeout(function () {

                $('header a').addClass('show');

            }, 3900);

            // 白帯を下線にする

            setTimeout(function () {

                $('header li span').addClass('hide');

            }, 4500);



        });

    }, 300);
























    



    $('.tab-btn').on('mouseenter click', function () {

        const index = $(this).index() - 1;

        $('.tab-bg').css(
            'transform',
            `translateX(${index * 100}%)`
        );

        $('.tab-btn').removeClass('active');
        $('.tab-content').removeClass('active');

        $(this).addClass('active');
        $('#' + $(this).data('tab')).addClass('active');

    });

    // =============================================================
    // ABUTクリック
    // =============================================================

    $('.about').on('click', function () {


        $('header li').removeClass('active');
        $(this).addClass('active');

        // WORK表示処理


        // Workを逆再生
        $('#work-concept,#work-project,#work-ingenuity,#work-technology')
            .removeClass('show');

        // アニメーション完了後に切替
        setTimeout(function () {

            $('#work').hide();
            $('#profile').show();

            // aboutを順番に表示
            $('#profile-my,#profile-career,#profile-skills')
                .removeClass('show');

            setTimeout(function () {
                $('#profile-my').addClass('show');
            }, 100);

            setTimeout(function () {
                $('#profile-career').addClass('show');
            }, 300);

            setTimeout(function () {
                $('#profile-skills').addClass('show');
            }, 500);

        }, 200);


        $('.timeline').removeClass('active');
        $('.timeline li').removeClass('show');

        setTimeout(function () {

            $('.timeline').addClass('active');

            $('.timeline li').each(function (index) {

                let item = $(this);

                setTimeout(function () {

                    item.addClass('show');

                }, index * 400);

            });

        }, 700);


    });

    // =============================================================
    // workクリック
    // =============================================================

    $('.work').click(function () {

        $('header li').removeClass('active');
        $(this).addClass('active');

        // aboutを逆再生
        $('#profile-my,#profile-career,#profile-skills')
            .removeClass('show');

        // アニメーション完了後に切替
        setTimeout(function () {

            $('#profile').hide();
            $('#work').show();

            // workを順番に表示
            $('#work-concept,#work-project,#work-ingenuity,#work-technology')
                .removeClass('show');

            setTimeout(function () {
                $('#work-concept').addClass('show');
            }, 100);

            setTimeout(function () {
                $('#work-project').addClass('show');
            }, 300);

            setTimeout(function () {
                $('#work-ingenuity').addClass('show');
            }, 500);

            setTimeout(function () {
                $('#work-technology').addClass('show');

            }, 700);

        }, 200);

    });




});
