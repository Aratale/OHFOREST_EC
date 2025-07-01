document.addEventListener('DOMContentLoaded', function() {
    // URLパラメータから商品IDを取得
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');


    const items = [
        { id: 'sun-and-moon', category: 'necklaces', img: 'images/sun&moon2.png', images: ['images/sun&moon.png', 'images/sun&moon2.png'], name: 'Sun&Moon', price: '17,600 yen', discription: '永遠に笑顔が続きますように、という願いを込めたお守りのようなペンダント。太陽と月。昼と夜を照らすふたつの光が、ひとつのかたちになって、日々をやさしく包み込み、あなたの周りにもその笑顔を連鎖させます。', link: 'https://square.link/u/91XjyQA4', recommend: 'true' },
        { id: 'taka', category: 'necklaces', img: 'images/osg_鷹.png', name: 'O’s Garden　鷹', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。窓から力強く羽ばたく鷹の姿に、自由と希望を重ねて。', link: 'https://square.link/u/U9NTVz1D', recommend: 'false' },
        { id: 'yamori', category: 'necklaces', img: 'images/osg_ヤモリ1.png', images: ['images/osg_ヤモリ.png', 'images/osg_ヤモリ1.png'], name: 'O’s Garden　ヤモリ', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。ひそやかに現れて、そっと見守る、夜の守りびとをあなたの傍に。', link: 'https://square.link/u/7O6ycm65', recommend: 'false' },
        { id: 'riss', category: 'necklaces', img: 'images/osg_リス1.png', images: ['images/osg_リス1.png', 'images/osg_リス.png'], name: 'O’s Garden　リス', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。豊かな実りを小さなその手で抱きしめて。', link: 'https://square.link/u/uTHtYCCL', recommend: 'true' },
        { id: 'kamaki', category: 'necklaces', img: 'images/osg_kamakiri.png', name: 'O’s Garden　カマキリ', price: '7,800 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。静けさの中に確かな力強さを秘める象徴', link: 'https://square.link/u/7O6ycm65', recommend: 'false' },
        { id: 'katatumuri', category: 'necklaces', img: 'images/osg_カタツムリ.png', name: 'O’s Garden　カタツムリ', price: '7,800 yen', discription: '『Ｏ’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。葉陰をくぐり、露をまといながら歩む、カタツムリの静かな旅路。', link: 'https://square.link/u/3INTipiq', recommend: 'false' },
        { id: 'kotori', category: 'necklaces', img: 'images/osg_小鳥.png', name: 'O’s Garden　小鳥', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。小さな羽に、大きな空をのせて。', link: 'https://square.link/u/EzTKOrLt', recommend: 'false' },
        { id: 'tento', category: 'necklaces', img: 'images/osg_テントウ.png', name: 'O’s Garden　テントウ', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。良い変化、新たな始まりの前兆として世界中で愛されるナナホシテントウムシ。ふと目が合う、幸運のしるしと四つ葉のクローバー。', link: 'https://square.link/u/uRPilbK7', recommend: 'false' },
        { id: 'tonbo', category: 'necklaces', img: 'images/osg_トンボ_sv1.png', images: ['images/osg_トンボ_sv1.png', 'images/dragonfly.png', 'images/osg_トンボ_gd1.png'], name: 'O’s Garden　トンボ', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。変化、成長の象徴として風を切り、ためらわずに進むトンボの姿はいつも希望へ向かって', link: 'https://square.link/u/VU8n5Yag', recommend: 'false' },
        { id: 'hachi', category: 'necklaces', img: 'images/osg_ハチ.png', images: [], name: 'O’s Garden　ハチ', price: '17,600 yen', discription: '『O’s Garden』の窓から様々な動物を覗いているというアイデアから生まれたシリーズ。花から花へ、息吹を繋ぐその羽音はあなたのもとへ', link: 'https://square.link/u/O21gKFO2', recommend: 'true' },
        { id: 'doragon', category: 'necklaces', img: 'images/osg_ドラゴン.png', images: ['images/osg_ドラゴン.png', 'images/osg_ドラゴン1.png'], name: 'Dragon Pendant Mini', price: '22,000 yen', discription: '上昇・繁栄・守りの象徴。龍は、古くから幸運を呼ぶ存在とされてきました。その姿を胸元に宿し、日々をしなやかに力強く歩むあなたへ。願いはひとつ、いい流れがあなたのもとへ巡りますように。', link: 'https://square.link/u/vWounrfo', recommend: 'true' },
        { id: 'tubame', category: 'earrings', img: 'images/osg_tubame.png', images: ['images/osg_tubame.png', 'images/osg_tubame1.png'], name: 'O’s Garden　ツバメ', price: '16,500 yen', discription: '空を自由に翔けるツバメ。どこまでも軽やかに、迷わず前へ。小さくとも、力強いその翼が、耳元でそっと羽ばたきます。', link: 'https://square.link/u/vWounrfo', recommend: 'false' },
        { id: 'yamorikafu', category: 'earrings', img: 'images/osg_ヤモリ_カフ1.png', images: ['images/osg_ヤモリ_カフ1.png', 'images/osg_ヤモリ_カフ.png'], name: 'O’s Garden　イヤーカフ　ヤモリ', price: '16,500 yen', discription: '静けさに宿る、小さな守り神。そっと現れて、何気ない日々を見守るヤモリ。耳元に、さりげない幸運を', link: 'https://square.link/u/45U3NWCj', recommend: 'false' },
        { id: 'tyoubig', category: 'pierced', img: 'images/osg_蝶々.png', images: ['images/osg_蝶々.png', 'images/osg_蝶々1.png'], name: 'ピアス　蝶々（大）', price: '16,500 yen', discription: '　', link: 'https://square.link/u/45U3NWCj', recommend: 'false' },
        { id: 'tyousml', category: 'pierced', img: 'images/osg_蝶々小.png', images: ['images/osg_蝶々小.png', 'images/osg_蝶々1.png'], name: 'ピアス　蝶々（小）', price: '16,500 yen', discription: '　', link: 'https://square.link/u/cpVhW2un', recommend: 'false' },
        { id: 'tonbopierced', category: 'pierced', img: 'images/osg_トンボピアス.png', name: 'ピアス　トンボ', price: '16,500 yen', discription: '　', link: 'https://square.link/u/9WPTx8sb', recommend: 'false' },
        { id: 'hachipierced', category: 'pierced', img: 'images/osg_ハチピアス.png', images: ['images/osg_ハチピアス', 'images/osg_ハチピアス1'] , name: 'ピアス　ハチ', price: '16,500 yen', discription: '　', link: 'https://square.link/u/CGcHOoHl', recommend: 'false' },
    ];


    const product = items.find(item => item.id === productId);

    if (product) {
        // 画像スライダーの初期化
        initializeImageSlider(product);

        document.getElementById('product-category').textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-price').textContent = product.price;
        document.getElementById('product-description').textContent = product.discription;
        document.getElementById('product-link').href = product.link;
        
        // ページタイトルを更新
        document.title = `O's Garden | ${product.name}`;
    } else {

        window.location.href = 'osg_collection.html';
    }

    // 画像スライダー機能
    function initializeImageSlider(product) {
        const productImage = document.getElementById('product-image');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const dotsContainer = document.getElementById('image-dots');
        
        // 複数画像がある場合はimages配列を使用、なければimgを単体で使用
        const images = product.images || [product.img];
        let currentImageIndex = 0;
        
        // 最初の画像を設定
        productImage.src = images[0];
        productImage.alt = product.name;
        
        // 画像が1枚だけの場合はスライダーを非表示
        if (images.length <= 1) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
            dotsContainer.style.display = 'none';
            return;
        }
        
        // 複数画像がある場合はスライダーを表示
        prevBtn.style.display = 'block';
        nextBtn.style.display = 'block';
        dotsContainer.style.display = 'flex';
        
        // ドットを生成
        images.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToImage(index));
            dotsContainer.appendChild(dot);
        });
        
        // 画像切り替え関数
        function goToImage(index) {
            currentImageIndex = index;
            productImage.src = images[currentImageIndex];
            
            // ドットの状態を更新
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentImageIndex);
            });
        }
        
        // 前の画像
        function prevImage() {
            const newIndex = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
            goToImage(newIndex);
        }
        
        // 次の画像
        function nextImage() {
            const newIndex = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
            goToImage(newIndex);
        }
        
        // イベントリスナーを追加
        prevBtn.addEventListener('click', prevImage);
        nextBtn.addEventListener('click', nextImage);
        
        // キーボード操作対応
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'ArrowRight') nextImage();
        });
        
        // スワイプ操作対応
        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;
        
        productImage.addEventListener('touchstart', function(e) {
            startX = e.changedTouches[0].screenX;
            startY = e.changedTouches[0].screenY;
        });
        
        productImage.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].screenX;
            endY = e.changedTouches[0].screenY;
            handleSwipe();
        });
        
        function handleSwipe() {
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            const minSwipeDistance = 50;
            
            // 水平方向のスワイプが垂直方向より大きい場合のみ処理
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    // 右スワイプ - 前の画像
                    prevImage();
                } else {
                    // 左スワイプ - 次の画像
                    nextImage();
                }
            }
        }
    }
});