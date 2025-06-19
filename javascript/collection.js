document.addEventListener('DOMContentLoaded', function() {
    const items = [
        //ここに、Collectionに掲載したい商品を入力してください。　以下のように入力してください。
        //{ img: '画像ファイルの名前', name: '商品名', price: '参考価格' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：2万2千円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：1億円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：2万2千円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：1億円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
        { img: 'images/info1.png', name: 'Nantoka Ring', price: '参考価格：30万円' },
    ];
    const itemsPerPage = 9;
    let currentPage = 1;

    function renderPage(page) {
        const grid = document.getElementById('collection-grid');
        grid.innerHTML = '';
        const start = (page - 1) * itemsPerPage;
        const end = Math.min(start + itemsPerPage, items.length);
        for (let i = start; i < end; i++) {
            const item = items[i];
            const div = document.createElement('div');
            div.className = 'collection-item';
            let html = `<img src="${item.img}" alt="${item.name || ''}">`;
            if (item.name && item.price) {
                html += `<h3 class=\"ring-name\">${item.name}</h3>`;
                html += `<p class=\"ring-price\">${item.price}</p>`;
            }
            div.innerHTML = html;
            grid.appendChild(div);
        }
        renderPagination();
    }

    function renderPagination() {
        const paginationEl = document.getElementById('pagination');
        const totalPages = Math.ceil(items.length / itemsPerPage);
        paginationEl.innerHTML = '';
        if (totalPages <= 1) {
            return;
        }
        for (let i = 1; i <= totalPages; i++) {
            const button = document.createElement('button');
            button.textContent = i;
            if (i === currentPage) {
                button.disabled = true;
            }
            button.addEventListener('click', function() {
                currentPage = i;
                renderPage(currentPage);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            paginationEl.appendChild(button);
        }
    }

    renderPage(currentPage);
}); 