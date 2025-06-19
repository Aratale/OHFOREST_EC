// 情報データの定義
const informationData = [
    //ここに、Informationに掲載したい情報を入力してください。　以下のように入力してください。
    /* {
        category: "分類",
        img: "画像ファイルの名前",
        date: "掲載日",
        brand: "ブランド名",
        title: "タイトル",
        headline: "見出し",
        discription: "説明文"
    },
    categoryには、event, campaign, mediaのいずれかを入力してください。　headlineは未入力でも問題ありません。
    上にある記事から順に掲載されます。最新の記事は一番上に入力してください。 */
    
    {
        category: "event",
        img: "images/info3.png",
        date: "2025.5.17",
        brand: "OHFOREST/O's Garden",
        title: "イベント出展情報",
        headline: "2025.6.4 WED - 6.10 TUE<br>@阪神百貨店",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。" 
    },
    
    {
        category: "campaign",
        img: "images/info2.png",
        date: "2025.5.13",
        brand: "O's Garden",
        title: "新作情報",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。"
    },

    {
        category: "event",
        img: "images/info3.png",
        date: "2025.5.17",
        brand: "OHFOREST/O's Garden",
        title: "イベント出展情報",
        headline: "2025.6.4 WED - 6.10 TUE<br>@阪神百貨店",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。" 
    },

    {
        category: "campaign",
        img: "images/info1.png",
        date: "2025.5.17",
        brand: "O's Garden",
        title: "新作情報",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。"
    },
    
    {
        category: "event",
        img: "images/info3.png",
        date: "2025.5.17",
        brand: "OHFOREST/O's Garden",
        title: "イベント出展情報",
        headline: "2025.6.4 WED - 6.10 TUE<br>@阪神百貨店",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。" 
    },

    {
        category: "event",
        img: "images/info3.png",
        date: "2025.5.17",
        brand: "OHFOREST/O's Garden",
        title: "イベント出展情報",
        headline: "2025.6.4 WED - 6.10 TUE<br>@阪神百貨店",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。" 
    },

    {
        category: "media",
        img: "images/info1.png",
        date: "2025.5.17",
        brand: "OHFOREST",
        title: "メディア出演情報",
        headline: "2025.6.4 18:30 ～<br>テレビ朝日系「おはぴょん」",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。" 
    },

    {
        category: "media",
        img: "images/info3.png",
        date: "2025.5.17",
        brand: "OHFOREST/O's Garden",
        title: "メディア出演情報",
        headline: "2025.6.4 18:30 ～<br>テレビ朝日系「おはぴょん」",
        discription: "ローズちゃまシリーズ新作を販売いたします。<br>6月25日18時よりECサイトにて販売いたします。<br>イベント出店時の店舗でもお買い求めいただけます。" 
    }
];
window.informationData = informationData;

// スクロール制御のためのクラス名
const SCROLL_LOCK_CLASS = 'popup-scroll-lock';

// ポップアップ要素の作成
function createPopupElements() {
    const overlay = document.createElement('div');
    overlay.className = 'info-popup-overlay';
    
    const popup = document.createElement('div');
    popup.className = 'info-popup';
    
    const closeButton = document.createElement('button');
    closeButton.className = 'info-popup-close';
    closeButton.setAttribute('aria-label', '閉じる');
    
    popup.appendChild(closeButton);
    overlay.appendChild(popup);
    document.body.appendChild(overlay);
    
    return { overlay, popup, closeButton };
}

// ポップアップを表示する関数
function showPopup(info) {
    const { overlay, popup, closeButton } = createPopupElements();
    const content = `
        <div class="popup-image">
            <img src="${info.img}" alt="${info.brand} ${info.title}">
        </div>
        <div class="popup-content">
            <p class="info-date">${info.date}</p>
            <h2 class="info-brand">${info.brand}</h2>
            <h3 class="info-title">${info.title}</h3>
            ${info.headline ? `<p class="info-headline">${info.headline}</p>` : ''}
            <p class="info-description">${info.discription}</p>
        </div>
    `;
    popup.insertAdjacentHTML('afterbegin', content);
    // スクロール位置を保存
    const scrollY = window.scrollY;
    // ポップアップを表示し、スクロールを無効化
    document.body.classList.add(SCROLL_LOCK_CLASS);
    document.body.style.top = `-${scrollY}px`;
    // アニメーションのためactiveクラスを遅延付与
    overlay.style.display = 'flex';
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
    // クリックイベントの設定
    const closePopup = () => {
        document.body.classList.remove(SCROLL_LOCK_CLASS);
        document.body.style.top = '';
        window.scrollTo(0, scrollY);
        overlay.remove();
    };
    closeButton.addEventListener('click', closePopup);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closePopup();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePopup();
    });
}

// ページネーション用の変数
let currentInfoPage = 1;
const infoPerPage = 6;

// ページネーションを生成する関数
function renderInfoPagination(totalItems) {
    const paginationEl = document.getElementById('info-pagination');
    if (!paginationEl) return;
    const totalPages = Math.ceil(totalItems / infoPerPage);
    paginationEl.innerHTML = '';
    if (totalPages <= 1) return;
    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.textContent = i;
        if (i === currentInfoPage) {
            button.disabled = true;
            button.classList.add('selected');
        }
        button.addEventListener('click', function() {
            currentInfoPage = i;
            displayInformation(lastCategory);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        paginationEl.appendChild(button);
    }
}

// カテゴリー保持用
let lastCategory = 'all';

// 情報を表示する関数
function displayInformation(category = 'all') {
    lastCategory = category;
    const infoGrid = document.querySelector('.info-grid');
    if (!infoGrid) return;

    // グリッドをクリア
    infoGrid.innerHTML = '';

    // フィルタリングされた情報を取得
    const filteredInfo = category === 'all' 
        ? informationData 
        : informationData.filter(info => info.category === category);

    // ページネーション処理
    const start = (currentInfoPage - 1) * infoPerPage;
    const end = Math.min(start + infoPerPage, filteredInfo.length);
    const pageInfo = filteredInfo.slice(start, end);

    // 情報アイテムを生成
    pageInfo.forEach(info => {
        const article = document.createElement('article');
        article.className = 'info-item';
        // 通常表示ではimg, date, brand, title, headlineのみ表示
        const content = `
            <img src="${info.img}" alt="${info.brand ? info.brand : ''} ${info.title ? info.title : ''}">
            <div class="info-content">
                <p class="info-date">${info.date ? info.date : ''}</p>
                <h3 class="info-brand">${info.brand ? info.brand : ''}</h3>
                <p class="info-title">${info.title ? info.title : ''}</p>
                ${info.headline ? `<p class="info-headline">${info.headline}</p>` : ''}
            </div>
        `;
        article.innerHTML = content;
        // クリックイベントの追加
        article.addEventListener('click', () => {
            showPopup(info);
        });
        infoGrid.appendChild(article);
    });
    renderInfoPagination(filteredInfo.length);
}

// ページネーション用の要素をHTMLに追加
window.addEventListener('DOMContentLoaded', () => {
    // ページネーション用divがなければ追加
    if (!document.getElementById('info-pagination')) {
        const infoGrid = document.querySelector('.info-grid');
        if (infoGrid) {
            const paginationDiv = document.createElement('div');
            paginationDiv.id = 'info-pagination';
            paginationDiv.className = 'pagination';
            infoGrid.parentNode.appendChild(paginationDiv);
        }
    }
    // タブ切り替えの設定
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // アクティブクラスの切り替え
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            // ページをリセット
            currentInfoPage = 1;
            // 情報の表示を更新
            const category = button.dataset.tab;
            displayInformation(category);
        });
    });
    // 初期表示
    displayInformation();

    // --- 追加: クエリパラメータでinfo=xxがあればポップアップ自動表示 ---
    const params = new URLSearchParams(window.location.search);
    if (params.has('info')) {
        const idx = parseInt(params.get('info'), 10);
        if (!isNaN(idx) && window.informationData && window.informationData[idx]) {
            // リファラがohforest.htmlなら遅延（なければ即表示）
            const ref = document.referrer || '';
            if (ref.includes('ohforest.html')) {
                setTimeout(() => {
                    showPopup(window.informationData[idx]);
                }, 500); // 0.5秒遅延
            } else {
                showPopup(window.informationData[idx]);
            }
        }
    }
}); 