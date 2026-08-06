$(document).ready(function () {

    // =============================================================
    // ローディングのアニメーション
    // =============================================================

   

    if ($(window).width() <= 787) {

          

        const headerHeight = ($('header').height()-10)+'px';

        setTimeout(function () {
 console.log(headerHeight);

            $('#loading').animate({

                width: '100%',
                height: headerHeight,
                top: '0%',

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

    } else {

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

    }

    // --------------------
    // タイトル白帯（左から右のマスク）
    // --------------------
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
    // タイトル白帯（下か上のマスク）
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

            // --------------------
            // ヘッダーのローディングアニメーション
            // --------------------

            $('#work').css('display', 'none');

            // TOP,ABOUT,WORK
            setTimeout(function () {

                $('header li span').addClass('show');

            }, 3500);

            // 文字表示
            setTimeout(function () {

                $('header a').addClass('show');

            }, 3900);

            // 白帯を下線にする
            setTimeout(function () {

                $('header li span').addClass('hide');

            }, 4500);

            // ABOUTの選択中を表示
            setTimeout(function () {

                showAbout();

            }, 3200);

        });

    }, 300);


    // =============================================================
    // SP経歴ボタンアニメーション
    // =============================================================
    $('#acordion-header-Career').click(function () {
        // 経歴アニメーション
        Careeranimate();
    });

    // =============================================================
    // HEADER内のナビボタン　クリックアニメーション（上部に移動）
    // =============================================================

    $('header li').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 300); // 300ミリ秒かけて移動
    });


    // =============================================================
    // ABOUTのスキル項目クリックアニメーション
    // =============================================================

    $('.tab-btn').on('mouseenter click', function () {

        const index = $(this).index() - 1;

        $('.tab-bg').css(
            'transform',
            `translateX(${index * 100}%)`
        );

        $('.tab-btn').removeClass('active');
        $('.tab-content').removeClass('active');

        $(this).addClass('active');
        // idで探している
        $('#' + $(this).data('tab')).addClass('active');

    });


    // =============================================================
    // workのペットシッターのボタンクリックアニメーション
    // =============================================================
    $(function () {

        // 初期表示の設定

        $('.work-moc button').on('click', function () {
            // クリックされたタブのdata-tab属性の値を取得
            let target = $(this).data('tab');

            // ボタンのactiveクラスを切り替え
            $('.work-moc ul li button').removeClass('active');

            // タブのactiveクラスを切り替え
            $('.pc-screen > img,.sp-screen > img').removeClass('active');
            $(this).addClass('active');

            // コンテンツの表示/非表示を切り替え
            $('.pc-screen > img,.sp-screen > img').removeClass('active');
            // data-contentで探している
            $(`[data-content="${target}"]`).addClass('active');
        });
    });


    // =============================================================
    // TOPのアニメーション
    // =============================================================

    // --------------------
    // TOPクリックアニメーション
    // --------------------
    if ($(window).width() <= 787) {

        $('.top').click(function () {
            // ==========================
            // ローディング初期化
            // ==========================
            $('#work').css('display', 'none');

            $('#loading').css({
                display: 'flex',
                width: '100%',
                right: '0',
                height: '100%',
            });

            // タイトル
            $('.loading-title-text').css('opacity', '0');
            $('.loading-title-mask').css({
                width: '0%',
                right: '0'
            });

            // サブタイトル
            $('.loading-sub-text').css('opacity', '0');
            $('.loading-sub-mask').css({
                width: '0%',
                right: '0'
            });

            // 白帯を元に戻す
            $('.loading-title-hide').removeClass('active end');
            $('.loading-sub-hide').removeClass('active end');

            // ==========================
            // ローディングの関数　
            // ==========================
            loadingSP();
        });

    } else {

        $('.top').click(function () {
            // ==========================
            // ローディング初期化
            // ==========================
            $('#work').css('display', 'none');

            $('#loading').css({
                display: 'flex',
                width: '100%',
                right: '0',
            });

            // タイトル
            $('.loading-title-text').css('opacity', '0');
            $('.loading-title-mask').css({
                width: '0%',
                right: '0'
            });

            // サブタイトル
            $('.loading-sub-text').css('opacity', '0');
            $('.loading-sub-mask').css({
                width: '0%',
                right: '0'
            });

            // 白帯を元に戻す
            $('.loading-title-hide').removeClass('active end');
            $('.loading-sub-hide').removeClass('active end');


            // ==========================
            // ローディングの関数　
            // ==========================
            loadingPC();

        });
    }

    // =============================================================
    // ローディングの関数　※外部サイトでのローディングが使えないのでクリック時だけ使用
    // =============================================================

    // PC
    function loadingPC() {

        // --------------------
        // タイトル白帯（左から右のマスク）
        // --------------------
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
        // タイトル白帯（下か上のマスク）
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


                // --------------------
                // ヘッダーのローディングアニメーション
                // --------------------

                // TOP,ABOUT,WORK
                setTimeout(function () {

                    $('header li span').addClass('show');

                }, 3500);

                // 文字表示
                setTimeout(function () {

                    $('header a').addClass('show');

                }, 3900);

                // 白帯を下線にする
                setTimeout(function () {

                    $('header li span').addClass('hide');

                }, 4500);

                // ABOUTの選択中を表示
                setTimeout(function () {

                    showAbout();

                }, 3200);

            });

        }, 300);
    }

    // SP
    function loadingSP() {

        // --------------------
        // タイトル白帯（左から右のマスク）
        // --------------------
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
        // タイトル白帯（下か上のマスク）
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

                        width: '100%',
                        height: '10%',
                        top: '0%',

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


                // --------------------
                // ヘッダーのローディングアニメーション
                // --------------------

                // TOP,ABOUT,WORK
                setTimeout(function () {

                    $('header li span').addClass('show');

                }, 3500);

                // 文字表示
                setTimeout(function () {

                    $('header a').addClass('show');

                }, 3900);

                // 白帯を下線にする
                setTimeout(function () {

                    $('header li span').addClass('hide');

                }, 4500);

                // ABOUTの選択中を表示
                setTimeout(function () {

                    showAbout();

                }, 3200);

            });

        }, 300);
    }

    // =============================================================
    // ABUTのアニメーション
    // =============================================================
    if ($(window).width() <= 787) {

        $('.about').on('click', function () {

            // WORK表示処理
            $('header li').removeClass('active');
            $('.about').addClass('active');

            // Workを逆再生
            $('#work-concept,#work-project,#work-ingenuity,#work-technology')
                .removeClass('show');

            // // アニメーション完了後に切替
            setTimeout(function () {

                $('#work').hide();
                $('#profile').show();

                // 最初から表示
                $('#profile-my').addClass('show');

                // 毎回リセット
                $('#profile-career,#profile-skills').removeClass('show');

                // スクロール位置を先頭に
                $(window).scrollTop($('#profile').offset().top - 100);



            }, 200);

        });
        $(window).on('scroll', function () {
            console.log($(window).width());
            scrollAbout();
        });

    } else {
        // --------------------
        // ABUTクリックアニメーション
        // --------------------
        $('.about').on('click', function () {
            showAbout();
        });
    }


    // --------------------
    // ABOUTクリック関数設定
    // --------------------

    // クリック関数
    function showAbout() {

        // WORK表示処理
        $('header li').removeClass('active');
        $('.about').addClass('active');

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

        // 経歴アニメーション
        setTimeout(function () {
        Careeranimate();
        });
    }


    // 経歴アニメーション関数
    function Careeranimate() {
        $('.timeline').removeClass('active');
        $('.timeline li').removeClass('show');

        setTimeout(function () {

            $('.timeline').addClass('active');
            $('#profile-span span').css({
                width: '100%',
                transition: 'width 2s ease-in-out'
            });

            $('.timeline li').each(function (index) {

                let item = $(this);

                setTimeout(function () {

                    item.addClass('show');

                }, index * 400);

            });

        }, 700);
    }



    // スクロール関数
    function scrollAbout() {
        $('#profile-career,#profile-skills').each(function () {

            const target = $(this).offset().top;
            const scroll = $(window).scrollTop();
            const windowHeight = $(window).height();

            if (scroll > target - windowHeight + 150) {
                $(this).addClass('show');
            }

        });
    }

    // --------------------
    // これからの学習クリック・ホバーアニメーション
    // --------------------
    $("#Learning-btn").on("mouseenter click", function () {

        // 一度リセット    
        $("#Learning .skill-list li").removeClass('show');

        // 順番に表示
        $("#Learning .skill-list li").each(function (index) {

            const item = $(this);

            setTimeout(function () {

                item.addClass("show");

            }, index * 200);

        });

    });

    document.querySelectorAll('*').forEach(el => {
        if (el.offsetWidth > document.documentElement.clientWidth) {
            console.log(el);
        }
    });

    // =============================================================
    // workのアニメーション
    // =============================================================
    if ($(window).width() <= 787) {

        $('.work').on('click', function () {

            // about表示処理
            $('header li').removeClass('active');
            $('.work').addClass('active');

            // aboutを逆再生
            $('#profile-my,#profile-career,#profile-skills')
                .removeClass('show');

            // アニメーション完了後に切替
            setTimeout(function () {

                $('#profile').hide();
                $('#work').show();
                $('#work-concept').addClass('show');

                // 毎回リセット
                $('#work-project,#work-ingenuity,#work-technology').removeClass('show');

                // スクロール位置を先頭に
                $(window).scrollTop($('#profile').offset().top);

            }, 200);

        });
        $(window).on('scroll', function () {
            
            scrollWork();
        });

    } else {
        // --------------------
        // WORKクリックアニメーション
        // --------------------
        $('.work').click(function () {
            showWork();
        });
    }


    // --------------------
    // WORKクリック関数設定
    // --------------------

    // クリック関数
    function showWork() {

        // about表示処理
        $('header li').removeClass('active');
        $('.work').addClass('active');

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
    }

    // スクロール関数
    function scrollWork() {

        $('#work-project,#work-ingenuity,#work-technology').each(function () {

            const target = $(this).offset().top;
            const scroll = $(window).scrollTop();
            const windowHeight = $(window).height();

            if (scroll > target - windowHeight + 150) {
                $(this).addClass('show');
            }

        });
    }

    // =============================================================
    // タブレットとスマホのアニメーション
    // =============================================================


    // アコーディオン
    $(function () {

        if ($(window).width() <= 480) {

            $('.acordion-header').click(function () {

                $(this).next('.acordion-content').stop().slideToggle(500);
                $(this).find(".hamburger").toggleClass("active");

            });

        }
    });





    document.body.scrollHeight
    document.body.clientHeight
    document.querySelector('main').scrollHeight


    console.log(document.body.scrollHeight);
    console.log(document.body.clientHeight);
    console.log(document.querySelector('main').scrollHeight
    );







});
