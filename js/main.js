const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(btn => {
            btn.classList.remove("active");
        });

        contents.forEach(content => {
            content.classList.remove("active");
        });

        tab.classList.add("active");

        document
            .getElementById(tab.dataset.tab)
            .classList.add("active");

    });

});


$(document).ready(function () {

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
