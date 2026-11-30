(function () {
  const allProducts = productsData;

  const select = document.getElementById('order-product');
  const priceInput = document.getElementById('order-price');
  if (!select || !priceInput) return;

  const params = new URLSearchParams(location.search);
  const urlId = params.get('id');
  const urlProductName = params.get('product');

  // 1. Заполняем выпадающий список
  allProducts.forEach(p => {
    const option = document.createElement('option');
    option.value = p.id;
    option.textContent = `${p.name} — ${p.price} ₽`;
    select.appendChild(option);
  });

  // 2. Обновление цены
  const updatePrice = () => {
    const selectedId = Number(select.value);
    const product = allProducts.find(p => p.id === selectedId);

    if (product) {
      priceInput.value = `${product.price} руб.`;
    } else {
      priceInput.value = '—';
    }
  };

  // 3. Автовыбор товара из URL
  if (urlId) {
    select.value = urlId;
  } else if (urlProductName) {
    const found = allProducts.find(p => p.name === urlProductName);
    if (found) select.value = found.id;
  }

  updatePrice();
  select.addEventListener('change', updatePrice);
})();