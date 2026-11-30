(function () {
  // Получаем ID товара из URL
  const params = new URLSearchParams(location.search);
  const id = Number(params.get('id'));

  // Если ID нет — редирект в каталог
  if (!id) {
    location.replace('catalog.html');
    return;
  }

  // Ищем товар в массиве
  const p = productsData.find(x => x.id === id);

  // Если товар не найден — редирект в каталог
  if (!p) {
    location.replace('catalog.html');
    return;
  }

  // Меняем title страницы и OG-тег
  document.title = `${p.name} — Bonsai Shop`;
  document.querySelector('meta[property="og:title"]')
    ?.setAttribute('content', `${p.name} — Bonsai Shop`);

  // Заполняем текстовые элементы
  setText('breadcrumb-name', p.name);
  setText('product-title', p.name);
  setText('product-price', `${p.price} руб.`);
  setText('product-description', Array.isArray(p.description) ? p.description.join(' ') : p.description);
  setText('spec-category', p.category);
  setText('spec-sku', p.sku);
  setText('spec-price', `${p.price} руб.`);
  setText('spec-stock', p.stock);

  // Картинка
  const img = document.getElementById('product-image');
  if (img) {
    if (p.image) {
      img.src = p.image;
      img.alt = p.imageAlt || p.name;
    } else {
      img.src = 'images/placeholder.jpg';
      img.alt = p.name;
    }
  }

  // Бейдж "Хит"
  const badge = document.getElementById('product-badge');
  if (badge) {
    if (p.badge) {
      badge.textContent = p.badge;
    } else {
      badge.style.display = 'none';
    }
  }

  // Ссылка на оформление заявки
  const orderLink = document.getElementById('order-link');
  if (orderLink) {
    orderLink.href = `order.html?id=${p.id}`;
  }

  // ===== Кнопка "В корзину" =====
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      if (typeof window.addToCart === 'function') {
        window.addToCart(p.id);
        
        // Визуальный отклик
        const originalText = addToCartBtn.textContent;
        addToCartBtn.textContent = 'Добавлено!';
        addToCartBtn.classList.remove('button--secondary');
        addToCartBtn.classList.add('button--primary');
        
        setTimeout(() => {
          addToCartBtn.textContent = originalText;
          addToCartBtn.classList.remove('button--primary');
          addToCartBtn.classList.add('button--secondary');
        }, 1500);
      } else {
        console.warn('Функция addToCart не найдена. Проверьте подключение cart.js');
      }
    });
  }

  // Утилита для безопасного вывода текста
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? '';
  }
})();