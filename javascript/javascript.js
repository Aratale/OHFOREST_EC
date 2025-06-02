document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('overlay');

    // ハンバーガーメニューのクリックイベント
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        sideMenu.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    // オーバーレイのクリックイベント
    overlay.addEventListener('click', function() {
        hamburger.classList.remove('active');
        sideMenu.classList.remove('active');
        overlay.classList.remove('active');
    });

    const header = document.querySelector('.header');
    const firstViewLogo = document.querySelector('.hero__logo');
    let firstViewLogoBottom = 0;

    function updateLogoPosition() {
        const logoRect = firstViewLogo.getBoundingClientRect();
        firstViewLogoBottom = logoRect.bottom;
    }

    function handleScroll() {
        updateLogoPosition();
        if (firstViewLogoBottom < 0) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    updateLogoPosition();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', updateLogoPosition);
}); 