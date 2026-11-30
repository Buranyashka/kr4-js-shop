(function () {
  // 1. Состояние каталога
  const catalogState = {
    query: '',
    category: 'all',
    minPrice: 0,
    maxPrice: Infinity,
    sort: 'default'
  };

  // 2. Поиск элементов
  const container = document.getElementById('products-container');
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');
  const countEl = document.getElementById('catalog-count');
  const emptyEl = document.getElementById('catalog-empty');
  
  const filtersForm = document.getElementById('catalog-filters-form');
  const filterCategory = document.getElementById('filter-category');
  const filterPriceMin = document.getElementById('filter-price-min');
  const filterPriceMax = document.getElementById('filter-price-max');

  if (!container) return;

  // 3. Функция создания карточки (БЕЗ innerHTML)
  function createProductCard(product) {
    const card = document.createElement('article');
    card.classList.add('product-card');
    if (product.featured) card.classList.add('product-card--featured');

    // Картинка
    const media = document.createElement('div');
    media.classList.add('product-card__media');
    const aImg = document.createElement('a');
    aImg.href = `product.html?id=${product.id}`;
    aImg.classList.add('product-card__image-link');
    const img = document.createElement('img');
    img.classList.add('product-card__img');
    img.src = product.image || 'images/placeholder.jpg';
    img.alt = product.imageAlt || product.name;
    img.loading = 'lazy';
    
    aImg.appendChild(img);
    media.appendChild(aImg);

    // Заголовок
    const title = document.createElement('h3');
    title.classList.add('product-card__title');
    const titleLink = document.createElement('a');
    titleLink.classList.add('product-card__link');
    titleLink.href = `product.html?id=${product.id}`;
    titleLink.textContent = product.name;
    title.appendChild(titleLink);

    // Описание и цена
    const desc = document.createElement('p');
    desc.classList.add('product-card__description');
    desc.textContent = product.shortDescription;

    const price = document.createElement('p');
    price.classList.add('product-card__price');
    price.textContent = `Цена: ${product.price} руб.`;

    // Кнопки
    const actions = document.createElement('div');
    actions.classList.add('product-card__actions');
    
    // Кнопка "Заказать"
    const btnOrder = document.createElement('a');
    btnOrder.classList.add('button', 'button--primary', 'product-card__button');
    btnOrder.href = `order.html?id=${product.id}`;
    btnOrder.textContent = 'Заказать';

    // Кнопка "В корзину"
    const btnCart = document.createElement('button');
    btnCart.classList.add('button', 'button--secondary', 'product-card__button');
    btnCart.type = 'button';
    btnCart.textContent = 'В корзину';
    btnCart.dataset.action = 'add-to-cart';
    btnCart.dataset.productId = product.id;

    actions.append(btnOrder, btnCart);

    // Сборка
    card.append(media, title, desc, price, actions);
    return card;
  }

  // 4. Функция рендера
  function renderCatalog() {
    container.textContent = ''; // Очистка без innerHTML

    // Фильтрация
    let filtered = productsData.filter(p => {
      const matchQuery = p.name.toLowerCase().includes(catalogState.query.toLowerCase());
      const matchCategory = catalogState.category === 'all' || p.category === catalogState.category;
      const matchPrice = p.price >= catalogState.minPrice && p.price <= catalogState.maxPrice;
      return matchQuery && matchCategory && matchPrice;
    });

    // Сортировка
    if (catalogState.sort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (catalogState.sort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (catalogState.sort === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Вывод
    if (filtered.length === 0) {
      emptyEl.hidden = false;
      countEl.textContent = 'Найдено 0 товаров';
    } else {
      emptyEl.hidden = true;
      countEl.textContent = `Найдено товаров: ${filtered.length}`;
      
      const fragment = document.createDocumentFragment();
      filtered.forEach(p => {
        fragment.appendChild(createProductCard(p));
      });
      container.appendChild(fragment);
    }
  }

  // 5. Слушатели событий
  searchInput.addEventListener('input', (e) => {
    catalogState.query = e.target.value;
    renderCatalog();
  });

  sortSelect.addEventListener('change', (e) => {
    catalogState.sort = e.target.value;
    renderCatalog();
  });

  filtersForm.addEventListener('submit', (e) => {
    e.preventDefault();
    catalogState.category = filterCategory.checked ? 'Бонсай' : 'all';
    catalogState.minPrice = filterPriceMin.value ? Number(filterPriceMin.value) : 0;
    catalogState.maxPrice = filterPriceMax.value ? Number(filterPriceMax.value) : Infinity;
    renderCatalog();
    const closeBtn = document.getElementById('close-filters-btn');
    if (closeBtn) closeBtn.click();
  });

  filtersForm.addEventListener('reset', () => {
    setTimeout(() => {
      catalogState.category = 'all';
      catalogState.minPrice = 0;
      catalogState.maxPrice = Infinity;
      renderCatalog();
    }, 0);
  });

  // Делегирование событий для добавления в корзину
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="add-to-cart"]');
    if (!btn) return;
    
    const productId = Number(btn.dataset.productId);
    if (window.addToCart) {
      window.addToCart(productId);
      
      // Визуальный отклик
      const originalText = btn.textContent;
      btn.textContent = 'Добавлено!';
      btn.classList.remove('button--secondary');
      btn.classList.add('button--primary');
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('button--primary');
        btn.classList.add('button--secondary');
      }, 1500);
    }
  });

  // Первичный рендер
  renderCatalog();
})();