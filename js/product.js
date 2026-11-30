(function () {
  const params = new URLSearchParams(location.search);
  const id = Number(params.get('id'));

  if (!id) {
    location.replace('catalog.html');
    return;
  }

  const p = productsData.find(x => x.id === id);

  if (!p) {
    location.replace('catalog.html');
    return;
  }

  document.title = `${p.name} — Bonsai Shop`;
  document.querySelector('meta[property="og:title"]')
    ?.setAttribute('content', `${p.name} — Bonsai Shop`);

  setText('breadcrumb-name', p.name);
  setText('product-title', p.name);
  setText('product-price', `${p.price} руб.`);
  setText('product-description', Array.isArray(p.description) ? p.description.join(' ') : p.description);
  setText('spec-category', p.category);
  setText('spec-sku', p.sku);
  setText('spec-price', `${p.price} руб.`);
  setText('spec-stock', p.stock);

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

  const badge = document.getElementById('product-badge');
  if (badge) {
    if (p.badge) badge.textContent = p.badge;
    else badge.style.display = 'none';
  }

  const orderLink = document.getElementById('order-link');
  if (orderLink) {
    orderLink.href = `order.html?id=${p.id}`;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? '';
  }
})();