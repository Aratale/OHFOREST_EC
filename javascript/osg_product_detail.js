document.addEventListener('DOMContentLoaded', function() {
    // URLパラメータから商品IDを取得
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // 商品データ（osg_collection.jsと同じデータを使用）
    const items = [
        { id: 'sun-and-moon', category: 'necklaces', img: 'images/sun&moon2.png', name: 'サンアンドムーン', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/sun-and-moon-necklace', recommend: 'true' },
        { id: 'dragonfly', category: 'necklaces', img: 'images/dragonfly.png', name: 'ドラゴンフライ', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/dragonfly-necklace', recommend: 'false' },
        { id: 'yamori', category: 'earrings', img: 'images/yamori2.png', name: 'ヤモリーヌ', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/yamori-earrings', recommend: 'true' },
        { id: 'rose-chanma', category: 'rings', img: 'images/info2.png', name: 'ローズちゃま', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/rose-chanma-ring', recommend: 'false' },
        { id: 'happa-senpai', category: 'rings', img: 'images/hapa.png', name: 'ハパー先輩', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/happa-senpai-ring', recommend: 'true' },
        { id: 'nantoka-ring', category: 'rings', img: 'images/info1.png', name: 'Nantoka Ring', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/nantoka-ring', recommend: 'false' },
    ];

    // 商品IDに基づいて商品を検索
    const product = items.find(item => item.id === productId);

    if (product) {
        // 商品情報をページに表示
        document.getElementById('product-image').src = product.img;
        document.getElementById('product-image').alt = product.name;
        document.getElementById('product-category').textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-price').textContent = product.price;
        document.getElementById('product-description').textContent = product.discription;
        document.getElementById('product-link').href = product.link;
        
        // ページタイトルを更新
        document.title = `O's Garden | ${product.name}`;
    } else {
        // 商品が見つからない場合はコレクションページにリダイレクト
        window.location.href = 'osg_collection.html';
    }
}); 