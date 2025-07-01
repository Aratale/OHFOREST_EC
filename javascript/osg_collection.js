document.addEventListener('DOMContentLoaded', function() {
    // グローバル変数として定義して他のファイルからアクセス可能にする
    window.items = [
        //ここに、Collectionに掲載したい商品を入力してください。　以下のように入力してください。
        //{ id: '商品ID', category: '分類', img: '画像ファイルの名前', name: '商品名', price: '価格', discription: '説明文', link: 'SquareのURL', recommend: 'T/F' },
        //categoryには、rings, necklaces, earrings, pierced earringsのいずれかを入力してください。
        //recommendには、trueかfalseを入力してください。　trueの商品は、osgarden.htmlにおすすめの商品として表示されます。　おすすめの商品として表示されるのは、上から三つまでです。
        { id: 'sun-and-moon', category: 'necklaces', img: 'images/sun&moon2.png', images: ['images/sun&moon.png', 'images/sun&moon2.png'], name: 'Sun&Moon', price: '17,600 yen', discription: '　', link: 'https://square.link/u/91XjyQA4', recommend: 'true' },
        { id: 'taka', category: 'necklaces', img: 'images/osg_鷹.png', name: 'O’s Garden　鷹', price: '17,600 yen', discription: '　', link: 'https://square.link/u/U9NTVz1D', recommend: 'false' },
        { id: 'yamori', category: 'necklaces', img: 'images/osg_ヤモリ1.png', images: ['images/osg_ヤモリ1.png', 'images/osg_ヤモリ.png'], name: 'O’s Garden　ヤモリ', price: '17,600 yen', discription: '　', link: 'https://square.link/u/7O6ycm65', recommend: 'false' },
        { id: 'riss', category: 'necklaces', img: 'images/osg_リス1.png', images: ['images/osg_リス1.png', 'images/osg_リス.png'], name: 'O’s Garden　リス', price: '17,600 yen', discription: '　', link: 'https://square.link/u/uTHtYCCL', recommend: 'true' },
        { id: 'kamaki', category: 'necklaces', img: 'images/osg_kamakiri.png', name: 'O’s Garden　カマキリ', price: '7,800 yen', discription: '　', link: 'https://square.link/u/7O6ycm65', recommend: 'false' },
        { id: 'katatumuri', category: 'necklaces', img: 'images/osg_カタツムリ.png', name: 'O’s Garden　カタツムリ', price: '7,800 yen', discription: '　', link: 'https://square.link/u/3INTipiq', recommend: 'false' },
        { id: 'kotori', category: 'necklaces', img: 'images/osg_小鳥.png', name: 'O’s Garden　小鳥', price: '17,600 yen', discription: '　', link: 'https://square.link/u/EzTKOrLt', recommend: 'false' },
        { id: 'tento', category: 'necklaces', img: 'images/osg_テントウ.png', name: 'O’s Garden　テントウ', price: '17,600 yen', discription: '　', link: 'https://square.link/u/uRPilbK7', recommend: 'false' },
        { id: 'tonbo', category: 'necklaces', img: 'images/osg_トンボ_sv1.png', images: ['images/osg_トンボ_sv1.png', 'images/dragonfly.png', 'images/osg_トンボ_gd1.png'], name: 'O’s Garden　トンボ', price: '17,600 yen', discription: '　', link: 'https://square.link/u/VU8n5Yag', recommend: 'false' },
        { id: 'hachi', category: 'necklaces', img: 'images/osg_ハチ.png', images: [], name: 'O’s Garden　ハチ', price: '17,600 yen', discription: '　', link: 'https://square.link/u/O21gKFO2', recommend: 'true' },
        { id: 'doragon', category: 'necklaces', img: 'images/osg_ドラゴン.png', images: ['images/osg_ドラゴン.png', 'images/osg_ドラゴン1.png'], name: 'Dragon Pendant Mini', price: '22,000 yen', discription: '　', link: 'https://square.link/u/vWounrfo', recommend: 'true' },
        { id: 'tubame', category: 'earrings', img: 'images/osg_tubame.png', images: ['images/osg_tubame.png', 'images/osg_tubame1.png'], name: 'O’s Garden　ツバメ', price: '16,500 yen', discription: ' ', link: 'https://square.link/u/vWounrfo', recommend: 'false' },
        { id: 'yamorikafu', category: 'earrings', img: 'images/osg_ヤモリ_カフ1.png', images: ['images/osg_ヤモリ_カフ1.png', 'images/osg_ヤモリ_カフ.png'], name: 'O’s Garden　イヤーカフ　ヤモリ', price: '16,500 yen', discription: ' ', link: 'https://square.link/u/45U3NWCj', recommend: 'false' },
        { id: 'tyoubig', category: 'pierced earrings', img: 'images/osg_蝶々.png', images: ['images/osg_蝶々.png', 'images/osg_蝶々1.png'], name: 'ピアス　蝶々（大）', price: '16,500 yen', discription: ' ', link: 'https://square.link/u/45U3NWCj', recommend: 'false' },
        { id: 'tyousml', category: 'pierced earrings', img: 'images/osg_蝶々小.png', images: ['images/osg_蝶々小.png', 'images/osg_蝶々1.png'], name: 'ピアス　蝶々（小）', price: '16,500 yen', discription: ' ', link: 'https://square.link/u/cpVhW2un', recommend: 'false' },
        { id: 'tonbopierced', category: 'pierced earrings', img: 'images/osg_トンボピアス.png', name: 'ピアス　トンボ', price: '16,500 yen', discription: ' ', link: 'https://square.link/u/9WPTx8sb', recommend: 'false' },
        { id: 'hachipierced', category: 'pierced earrings', img: 'images/osg_ハチピアス.png', images: ['images/osg_ハチピアス', 'images/osg_ハチピアス1'] , name: 'ピアス　ハチ', price: '16,500 yen', discription: ' ', link: 'https://square.link/u/CGcHOoHl', recommend: 'false' },
    ];

    // ページネーション設定
    const itemsPerPage = 6;
    let currentPage = 1;
    let currentCategory = 'all';

    // URLパラメータからカテゴリを取得
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilter = urlParams.get('category');

    // フィルターテキストのイベントリスナーを設定
    const filterTexts = document.querySelectorAll('.filter-text');
    filterTexts.forEach(text => {
        text.addEventListener('click', function() {
            // アクティブクラスを更新
            filterTexts.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 選択されたカテゴリを取得
            const selectedCategory = this.getAttribute('data-category');
            
            // ページを1にリセット
            currentPage = 1;
            currentCategory = selectedCategory;
            
            // 商品をフィルタリングして表示
            filterAndDisplayItems(selectedCategory);
        });
    });

    // 商品をフィルタリングして表示する関数
    function filterAndDisplayItems(category) {
        let filteredItems = items;
        
        if (category !== 'all') {
            filteredItems = items.filter(item => item.category === category);
        }

        // ページネーション計算
        const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const itemsToShow = filteredItems.slice(startIndex, endIndex);


        displayItems(itemsToShow);
        

        if (filteredItems.length > 6) {
            displayPagination(totalPages);
        } else {
            hidePagination();
        }
    }

    // 商品リストを表示する関数
    function displayItems(itemsToShow) {
        const collectionList = document.getElementById('osg-collection-list');
        if (collectionList) {
            collectionList.innerHTML = '';
            itemsToShow.forEach(function(item, idx) {
                const li = document.createElement('li');
                li.className = 'recommend__item';
                li.innerHTML = `
                    <a href="osg_product_detail.html?id=${item.id}" class="recommend__link">
                        <div class="recommend__image-container">
                            <img src="${item.img}" alt="${item.name || ''}" class="recommend__image">
                            <div class="item-overlay"></div>
                        </div>
                        <div class="recommend__content">
                            <h3 class="recommend__name">${item.name || ''}</h3>
                            <p class="recommend__price">${item.price || ''}</p>
                            <p class="recommend__description">${item.discription || ''}</p>
                        </div>
                    </a>
                `;
                collectionList.appendChild(li);
            });
        }
    }

    // ページネーションを表示する関数
    function displayPagination(totalPages) {
        const pagination = document.getElementById('osg-pagination');
        if (pagination) {
            pagination.innerHTML = '';
            
            // ページ番号ボタンのみ表示
            for (let i = 1; i <= totalPages; i++) {
                const pageButton = document.createElement('button');
                pageButton.textContent = i;
                if (i === currentPage) {
                    pageButton.disabled = true;
                }
                pageButton.addEventListener('click', () => {
                    currentPage = i;
                    filterAndDisplayItems(currentCategory);
                });
                pagination.appendChild(pageButton);
            }
        }
    }

    // ページネーションを非表示にする関数
    function hidePagination() {
        const pagination = document.getElementById('osg-pagination');
        if (pagination) {
            pagination.innerHTML = '';
        }
    }

    // 初期表示（URLパラメータに基づいてカテゴリを選択）
    let initialCategory = 'all';
    if (categoryFilter) {
        // URLパラメータのカテゴリ名をosg_collection.htmlのフィルター名に変換
        const categoryMapping = {
            'rings': 'rings',
            'necklaces': 'necklaces',
            'earrings': 'earrings',
            'pierces': 'pierced earrings'
        };
        
        if (categoryMapping[categoryFilter]) {
            initialCategory = categoryMapping[categoryFilter];
            currentCategory = initialCategory;
            
            // 対応するフィルターテキストをアクティブにする
            const targetFilter = document.querySelector(`[data-category="${initialCategory}"]`);
            if (targetFilter) {
                filterTexts.forEach(t => t.classList.remove('active'));
                targetFilter.classList.add('active');
            }
        }
    }

    // 初期表示
    filterAndDisplayItems(initialCategory);
}); 