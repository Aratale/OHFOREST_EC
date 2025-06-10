document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const closeButton = document.getElementById('close-button');
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('overlay');
    const menuItems = document.querySelectorAll('.side-menu__link');
    const mainContent = document.querySelector('main');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        closeButton.classList.toggle('active');
        sideMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        closeButton.classList.remove('active');
        sideMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    }

    hamburger.addEventListener('click', function(e) {
        e.preventDefault();
        toggleMenu();
    });

    closeButton.addEventListener('click', function(e) {
        e.preventDefault();
        closeMenu();
    });

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            e.preventDefault();
            closeMenu();
        }
    });

    // メニュー項目クリック時にメニューを閉じる
    menuItems.forEach(item => {
        item.addEventListener('click', closeMenu);
    });

    // ESCキーでメニューを閉じる
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sideMenu.classList.contains('active')) {
            closeMenu();
        }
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