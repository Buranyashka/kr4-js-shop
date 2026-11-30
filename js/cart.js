(function () {
  const CART_KEY = 'bonsai_cart';

  // Получить корзину из localStorage
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  // Сохранить корзину
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
    if (document.getElementById('cart-container')) {
      renderCartPage();
    }
  }

  // Всплывающее уведомление
  function showToast(message) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cart-toast';
      toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--color-success, #168a2f);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 2000;
        font-weight: bold;
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    
    setTimeout(() => {
      toast.style.opacity = '0';
    }, 2000);
  }

  // Обновить счетчик в шапке
  function updateCartBadge() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    let badge = document.getElementById('cart-badge');
    
    // Если бейджа нет, создаем его внутри ссылки на корзину
    if (!badge) {
      const cartLink = document.querySelector('a[href="cart.html"]');
      if (cartLink) {
        badge = document.createElement('span');
        badge.id = 'cart-badge';
        badge.style.cssText = 'background: var(--color-danger); color: white; border-radius: 50%; padding: 2px 6px; font-size: 12px; margin-left: 4px; vertical-align: top;';
        cartLink.appendChild(badge);
      }
    }
    
    if (badge) {
      if (totalCount > 0) {
        badge.textContent = totalCount;
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    }
  }

  // Глобальная функция добавления
  window.addToCart = function (productId) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id: productId, quantity: 1 });
    }
    
    saveCart(cart);
    showToast('Товар добавлен в корзину!');
  };

  // Функция удаления
  function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
  }

  // Рендер страницы корзины
  function renderCartPage() {
    const container = document.getElementById('cart-container');
    const totalEl = document.getElementById('cart-total');
    const emptyEl = document.getElementById('cart-empty');
    const contentEl = document.getElementById('cart-content');
    if (!container) return;

    const cart = getCart();
    
    if (cart.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
      if (contentEl) contentEl.hidden = true;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    if (contentEl) contentEl.hidden = false;

    container.textContent = ''; // Очистка
    const fragment = document.createDocumentFragment();

    cart.forEach(item => {
      const product = productsData.find(p => p.id === item.id);
      if (!product) return;

      const itemTotal = product.price * item.quantity;

      const card = document.createElement('div');
      card.classList.add('cart-item');

      const img = document.createElement('img');
      img.src = product.image || 'images/placeholder.jpg';
      img.alt = product.name;
      img.classList.add('cart-item__img');

      const info = document.createElement('div');
      info.classList.add('cart-item__info');
      
      const title = document.createElement('h3');
      title.classList.add('cart-item__title');
      title.textContent = product.name;

      const priceInfo = document.createElement('p');
      priceInfo.classList.add('cart-item__price');
      priceInfo.textContent = `${product.price} руб. × ${item.quantity} шт. = ${itemTotal} руб.`;

      info.append(title, priceInfo);

      const removeBtn = document.createElement('button');
      removeBtn.classList.add('button', 'button--secondary');
      removeBtn.textContent = 'Удалить';
      removeBtn.type = 'button';
      removeBtn.addEventListener('click', () => removeFromCart(product.id));

      card.append(img, info, removeBtn);
      fragment.appendChild(card);
    });

    container.appendChild(fragment);

    // Считаем итог через reduce
    const finalTotal = cart.reduce((sum, item) => {
      const product = productsData.find(p => p.id === item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    if (totalEl) totalEl.textContent = `${finalTotal} руб.`;
  }

  // Запуск при загрузке страницы
  document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    if (document.getElementById('cart-container')) {
      renderCartPage();
    }
  });
})();