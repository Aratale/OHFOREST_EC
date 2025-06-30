document.addEventListener('DOMContentLoaded', function() {
    // URLパラメータから商品IDを取得
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // 商品データ（osg_collection.jsと同じデータを使用）
    const items = [
        { id: 'sun-and-moon', category: 'necklaces', img: 'images/sun&moon2.png', name: 'Sun&Moon', price: '17,600 yen', discription: '永遠に笑顔が続きますように、という願いを込めたお守りのようなペンダント。太陽と月。昼と夜を照らすふたつの光が、ひとつのかたちになって、日々をやさしく包み込み、あなたの周りにもその笑顔を連鎖させます。', link: 'https://square.link/u/91XjyQA4', recommend: 'true' },
        { id: 'dragonfly', category: 'necklaces', img: 'images/osg_鷹.png', name: 'O’s Garden　鷹', price: '17,600 yen', discription: '『Ｏ’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。窓から力強く羽ばたく鷹の姿に、自由と希望を重ねて。', link: 'https://square.link/u/U9NTVz1D', recommend: 'false' },
        { id: 'yamori', category: 'necklaces', img: 'images/osg_ヤモリ.png', name: 'O’s Garden　ヤモリ', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。ひそやかに現れて、そっと見守る、夜の守りびとをあなたの傍に。', link: 'https://square.link/u/7O6ycm65', recommend: 'true' },
        { id: 'riss', category: 'necklaces', img: 'images/osg_リス.png', name: 'O’s Garden　リス', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。豊かな実りを小さなその手で抱きしめて。', link: 'https://square.link/u/uTHtYCCL', recommend: 'true' },
        { id: 'kamaki', category: 'necklaces', img: 'images/osg_kamakiri.png', name: 'O’s Garden　カマキリ', price: '7,800 yen', discription: '『Ｏ’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。静けさの中に確かな力強さを秘める象徴', link: 'https://square.link/u/7O6ycm65', recommend: 'false' },
        { id: 'happa-senpai', category: 'rings', img: 'images/hapa.png', name: 'ハパー先輩', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/happa-senpai-ring', recommend: 'true' },
        { id: 'nantoka-ring', category: 'rings', img: 'images/info1.png', name: 'Nantoka Ring', price: '7,800 yen', discription: '説明文', link: 'https://squareup.com/market/ohforest/products/nantoka-ring', recommend: 'false' },
    ];

    // 商品IDに基づいて商品を検索
    const product = items.find(item => item.id === productId);

    if (product) {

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