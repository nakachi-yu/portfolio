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

    $('.about').on('click', function () {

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

    });

    $('.work').click(function (e) {
        e.preventDefault();

        $('#profile-my,#profile-career,#profile-skills')
            .removeClass('show');

    });















});
