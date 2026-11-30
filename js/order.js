(function () {
  const allProducts = productsData;

  const select = document.getElementById('order-product');
  const priceInput = document.getElementById('order-price');
  if (!select || !priceInput) return;

  // Превью одного товара
  const previewBox = document.getElementById('order-preview');
  const previewImg = document.getElementById('order-preview-img');
  const previewName = document.getElementById('order-preview-name');
  const previewDesc = document.getElementById('order-preview-desc');
  const previewPrice = document.getElementById('order-preview-price');
  const previewLink = document.getElementById('order-preview-link');

  // Сводка корзины
  const cartSummary = document.getElementById('order-cart-summary');
  const cartList = document.getElementById('order-cart-list');
  const cartTotal = document.getElementById('order-cart-total');
  const productField = document.getElementById('order-product-field');
  const priceField = document.getElementById('order-price-field');

  const params = new URLSearchParams(location.search);
  const urlId = params.get('id');
  const urlProductName = params.get('product');

  // Заполняем выпадающий список
  allProducts.forEach(p => {
    const option = document.createElement('option');
    option.value = p.id;
    option.textContent = p.name;
    select.appendChild(option);
  });

  // Читаем корзину
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem('bonsai_cart')) || [];
    } catch (e) {
      return [];
    }
  }

  const cart = getCart();

  // === Режим корзины: показываем состав заказа, прячем select и price ===
  if (cart.length > 0) {
    if (cartSummary) cartSummary.hidden = false;
    if (productField) productField.hidden = true;
    if (priceField) priceField.hidden = true;
    if (previewBox) previewBox.hidden = true;

    let total = 0;
    const fragment = document.createDocumentFragment();

    cart.forEach(item => {
      const product = allProducts.find(p => p.id === item.id);
      if (!product) return;

      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      const li = document.createElement('li');
      li.classList.add('order-cart-summary__item');

      const nameSpan = document.createElement('span');
      nameSpan.textContent = `${product.name} × ${item.quantity}`;

      const priceSpan = document.createElement('span');
      priceSpan.textContent = `${itemTotal} руб.`;

      li.append(nameSpan, priceSpan);
      fragment.appendChild(li);
    });

    if (cartList) {
      cartList.textContent = '';
      cartList.appendChild(fragment);
    }

    if (cartTotal) cartTotal.textContent = `${total} руб.`;

    return; // Дальше режим одиночного товара не нужен
  }

  // === Режим одного товара (корзина пуста) ===
  if (productField) productField.hidden = false;
  if (priceField) priceField.hidden = false;
  if (cartSummary) cartSummary.hidden = true;

  const updateProductInfo = () => {
    const selectedId = Number(select.value);
    const product = allProducts.find(p => p.id === selectedId);

    if (product) {
      priceInput.value = `${product.price} руб.`;

      if (previewBox) {
        previewBox.hidden = false;
        if (previewImg) {
          previewImg.src = product.image || 'images/placeholder.jpg';
          previewImg.alt = product.imageAlt || product.name;
        }
        if (previewName) previewName.textContent = product.name;
        if (previewDesc) previewDesc.textContent = product.shortDescription || '';
        if (previewPrice) previewPrice.textContent = `${product.price} руб.`;
        if (previewLink) previewLink.href = `product.html?id=${product.id}`;
      }
    } else {
      priceInput.value = '—';
      if (previewBox) previewBox.hidden = true;
    }
  };

  // Автовыбор из URL
  if (urlId) {
    select.value = urlId;
  } else if (urlProductName) {
    const found = allProducts.find(p => p.name === urlProductName);
    if (found) select.value = found.id;
  }

  updateProductInfo();
  select.addEventListener('change', updateProductInfo);
})();