document.addEventListener('DOMContentLoaded', function() {
    // グローバル変数として定義して他のファイルからアクセス可能にする
    window.items = [
        //ここに、Collectionに掲載したい商品を入力してください。　以下のように入力してください。
        //{ id: '商品ID', category: '分類', img: '画像ファイルの名前', name: '商品名', price: '価格', discription: '説明文', link: 'SquareのURL', recommend: 'T/F' },
        //categoryには、rings, necklaces, earrings, pierced earringsのいずれかを入力してください。
        //recommendには、trueかfalseを入力してください。　trueの商品は、osgarden.htmlにおすすめの商品として表示されます。　おすすめの商品として表示されるのは、上から三つまでです。
        { id: 'sun-and-moon', category: 'necklaces', img: 'images/sun&moon2.png', name: 'Sun&Moon', price: '17,600 yen', discription: '', link: 'https://square.link/u/91XjyQA4', recommend: 'true' },
        { id: 'dragonfly', category: 'necklaces', img: 'images/osg_鷹.png', name: 'O’s Garden　鷹', price: '17,600 yen', discription: '', link: 'https://square.link/u/U9NTVz1D', recommend: 'false' },
        { id: 'yamori', category: 'necklaces', img: 'images/osg_ヤモリ.png', name: 'O’s Garden　ヤモリ', price: '17,600 yen', discription: '', link: 'https://square.link/u/7O6ycm65', recommend: 'true' },
        { id: 'riss', category: 'necklaces', img: 'images/osg_リス.png', name: 'O’s Garden　リス', price: '17,600 yen', discription: '', link: 'https://square.link/u/uTHtYCCL', recommend: 'true' },
        { id: 'kamaki', category: 'necklaces', img: 'images/osg_kamakiri.png', name: 'O’s Garden　カマキリ', price: '7,800 yen', discription: '', link: 'https://square.link/u/7O6ycm65', recommend: 'false' },
        { id: 'rose-chanma', category: 'rings', img: 'images/info2.png', name: 'ローズちゃま', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/rose-chanma-ring', recommend: 'false' },
        { id: 'happa-senpai', category: 'rings', img: 'images/hapa.png', name: 'ハパー先輩', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/happa-senpai-ring', recommend: 'true' },
        { id: 'nantoka-ring', category: 'rings', img: 'images/info1.png', name: 'Nantoka Ring', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/nantoka-ring', recommend: 'false' },
        { id: 'sun-and-moon', category: 'necklaces', img: 'images/sun&moon2.png', name: 'サンアンドムーン', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/sun-and-moon-necklace', recommend: 'true' },
        { id: 'dragonfly', category: 'necklaces', img: 'images/dragonfly.png', name: 'ドラゴンフライ', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/dragonfly-necklace', recommend: 'false' },
        { id: 'yamori', category: 'earrings', img: 'images/yamori2.png', name: 'ヤモリーヌ', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/yamori-earrings', recommend: 'true' },
        { id: 'rose-chanma', category: 'rings', img: 'images/info2.png', name: 'ローズちゃま', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/rose-chanma-ring', recommend: 'false' },
        { id: 'happa-senpai', category: 'rings', img: 'images/hapa.png', name: 'ハパー先輩', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/happa-senpai-ring', recommend: 'true' },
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

        // 商品リストを表示
        displayItems(itemsToShow);
        
        // ページネーションを表示（7個以上ある場合のみ）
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