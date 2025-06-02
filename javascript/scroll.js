let lastScrollTop = 0;

function handleScroll() {
    const st = window.pageYOffset || document.documentElement.scrollTop;
    const heroVisual = document.querySelector('.hero-visual');
    const heroLogo = document.querySelector('.hero-visual .hero__logo');
    const link = document.querySelector('.link');
    const mainVisualImage = document.querySelector('.main-visual__image');

    // 上方向へのスクロール検出
    if (st < lastScrollTop) {
        // 上方向スクロール時に固定クラスを追加
        heroVisual.classList.add('fixed');
        heroLogo.classList.add('fixed');
        link.classList.add('fixed');
        mainVisualImage.classList.add('fixed');
    } else {
        // 下方向スクロール時に固定クラスを削除
        heroVisual.classList.remove('fixed');
        heroLogo.classList.remove('fixed');
        link.classList.remove('fixed');
        mainVisualImage.classList.remove('fixed');
    }
    
    lastScrollTop = st <= 0 ? 0 : st;
}

// スクロールイベントリスナーを追加
window.addEventListener('scroll', handleScroll); 