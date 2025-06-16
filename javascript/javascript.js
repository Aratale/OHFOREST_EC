document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const closeButton = document.getElementById('close-button');
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('overlay');
    const menuItems = document.querySelectorAll('.side-menu__link');
    const mainContent = document.querySelector('main');
    const header = document.querySelector('.header');
    const mainVisual = document.querySelector('.main-visual__image');
    const isOhforestPage = window.location.pathname.includes('ohforest.html');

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

    // スクロール処理
    function handleScroll() {
        if (mainVisual && isOhforestPage) {
            const mainVisualBottom = mainVisual.getBoundingClientRect().bottom;
            const triggerPoint = window.innerHeight * 0.13; // 画面の13%の位置でトリガー
            if (mainVisualBottom < triggerPoint) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    // ohforest.html以外のページではヘッダーを最初から表示
    if (!isOhforestPage) {
        header.classList.add('scrolled');
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
}); 