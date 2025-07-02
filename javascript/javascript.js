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
    const isOsgardenPage = window.location.pathname.includes('osgarden.html');
    const isHeroPage = isOhforestPage || isOsgardenPage;
    const body = document.body;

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
        if (mainVisual && isHeroPage) {
            const mainVisualBottom = mainVisual.getBoundingClientRect().bottom;
            const triggerPoint = window.innerHeight * 0.5; // 画面の50%の位置でトリガー（first viewの中央）
            if (mainVisualBottom < triggerPoint) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    // ohforest.htmlとosgarden.html以外のページではヘッダーを最初から表示
    if (!isHeroPage) {
        header.classList.add('scrolled');
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    // Information page tab functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const infoItems = document.querySelectorAll('.info-item');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const tabCategory = button.dataset.tab;

            // Show/hide info items based on category
            infoItems.forEach(item => {
                if (tabCategory === 'all' || item.dataset.category === tabCategory) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // ヘッダーロゴクリックでトップ or 遷移
    const headerLogo = document.querySelector('.header__logo');
    if (headerLogo) {
        headerLogo.addEventListener('click', function(e) {
            e.preventDefault();
            if (isHeroPage) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (isOsgardenPage || document.body.classList.contains('osgarden-page')) {
                window.location.href = 'osgarden.html';
            } else {
                window.location.href = 'ohforest.html';
            }
        });
        // imgにも同じ挙動
        const logoImg = headerLogo.querySelector('img');
        if (logoImg) {
            logoImg.style.cursor = 'pointer';
            logoImg.addEventListener('click', function(e) {
                e.preventDefault();
                if (isHeroPage) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (isOsgardenPage || document.body.classList.contains('osgarden-page')) {
                    window.location.href = 'osgarden.html';
                } else {
                    window.location.href = 'ohforest.html';
                }
            });
        }
    }

    // productsセクション画像クリックでページ遷移（.product-item全体に付与）
    const ohforestItem = document.getElementById('ohforest');
    if (ohforestItem) {
        ohforestItem.style.cursor = 'pointer';
        ohforestItem.addEventListener('click', function() {
            window.location.href = 'collection.html';
        });
    }
    const osgardenItem = document.getElementById('os_garden');
    if (osgardenItem) {
        osgardenItem.style.cursor = 'pointer';
        osgardenItem.addEventListener('click', function() {
            window.location.href = 'osg_collection.html';
        });
    }
}); 