(function () {
  const allProducts = productsData;

  const select = document.getElementById('order-product');
  const priceInput = document.getElementById('order-price');
  if (!select || !priceInput) return;

  // Элементы превью
  const previewBox = document.getElementById('order-preview');
  const previewImg = document.getElementById('order-preview-img');
  const previewName = document.getElementById('order-preview-name');
  const previewDesc = document.getElementById('order-preview-desc');
  const previewPrice = document.getElementById('order-preview-price');
  const previewLink = document.getElementById('order-preview-link');

  const params = new URLSearchParams(location.search);
  const urlId = params.get('id');
  const urlProductName = params.get('product');

  // 1. Заполняем выпадающий список (только название, без цены)
  allProducts.forEach(p => {
    const option = document.createElement('option');
    option.value = p.id;
    option.textContent = p.name;
    select.appendChild(option);
  });

  // 2. Обновление цены и карточки товара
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

  // 3. Автовыбор товара из URL
  if (urlId) {
    select.value = urlId;
  } else if (urlProductName) {
    const found = allProducts.find(p => p.name === urlProductName);
    if (found) select.value = found.id;
  }

  updateProductInfo();
  select.addEventListener('change', updateProductInfo);
})();