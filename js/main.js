

$(document).ready(function () {


    $('.tab-btn').on('mouseenter click', function(){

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
    // ABUTクリック
    // =============================================================

    $('.work').click(function () {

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
