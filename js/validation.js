(function () {
  const form = document.getElementById('order-page-form');
  if (!form) return;

  const successMsg = document.getElementById('order-page-success');

  // Функция вывода ошибки
  function showError(input, message) {
    // Ищем родительский блок поля
    const field = input.closest('.order-form__field');
    if (!field) return;

    // Удаляем старую ошибку, если есть
    const existingError = field.querySelector('.error-text');
    if (existingError) existingError.remove();

    // Создаем новый элемент ошибки
    const error = document.createElement('span');
    error.classList.add('error-text');
    error.style.color = 'var(--color-danger)';
    error.style.fontSize = '14px';
    error.style.marginTop = '4px';
    error.style.display = 'block';
    error.textContent = message; // Безопасный вывод

    field.appendChild(error);
    input.style.borderColor = 'var(--color-danger)';
  }

  // Функция очистки ошибок
  function clearErrors() {
    form.querySelectorAll('.error-text').forEach(el => el.remove());
    form.querySelectorAll('.order-form__input').forEach(el => {
      el.style.borderColor = '';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Отменяем стандартную отправку
    clearErrors();

    let isValid = true;

    const nameInput = form.elements.name;
    const emailInput = form.elements.email;
    const phoneInput = form.elements.phone;
    const agreementInput = form.elements.agreement;

    // Валидация Имени
    if (nameInput.value.trim().length < 2) {
      showError(nameInput, 'Введите имя (минимум 2 символа)');
      isValid = false;
    }

    // Валидация Email (простая проверка)
    const emailValue = emailInput.value.trim();
    if (!emailValue.includes('@') || !emailValue.includes('.')) {
      showError(emailInput, 'Введите корректный e-mail');
      isValid = false;
    }

    // Валидация Телефона (если заполнен)
    const phoneValue = phoneInput.value.trim();
    if (phoneValue.length > 0 && phoneValue.length < 10) {
      showError(phoneInput, 'Введите корректный номер телефона');
      isValid = false;
    }

    // Валидация Чекбокса
    if (!agreementInput.checked) {
      showError(agreementInput, 'Необходимо согласие на обработку данных');
      isValid = false;
    }

    // Если всё ок
    if (isValid) {
      form.hidden = true;
      if (successMsg) successMsg.hidden = false;
      console.log('Форма успешно прошла валидацию и отправлена');
    }
  });
})();