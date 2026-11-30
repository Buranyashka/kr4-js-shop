(function () {
  const form = document.getElementById('contacts-form');
  if (!form) return;

  const successMsg = document.getElementById('contacts-success');

  // Функция вывода ошибки
  function showError(input, message) {
    const field = input.closest('.order-form__field');
    if (!field) return;

    // Удаляем старую ошибку
    const existingError = field.querySelector('.error-text');
    if (existingError) existingError.remove();

    // Создаем новую
    const error = document.createElement('span');
    error.classList.add('error-text');
    error.style.color = 'var(--color-danger)';
    error.style.fontSize = '14px';
    error.style.marginTop = '4px';
    error.style.display = 'block';
    error.textContent = message;

    field.appendChild(error);
    input.style.borderColor = 'var(--color-danger)';
  }

  // Очистка ошибок
  function clearErrors() {
    form.querySelectorAll('.error-text').forEach(el => el.remove());
    form.querySelectorAll('.order-form__input, .order-form__textarea').forEach(el => {
      el.style.borderColor = '';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Отменяем перезагрузку страницы
    clearErrors();

    let isValid = true;

    const nameInput = form.elements.name;
    const emailInput = form.elements.email;
    const messageInput = form.elements.message;

    // Валидация имени
    if (nameInput.value.trim().length < 2) {
      showError(nameInput, 'Введите имя (минимум 2 символа)');
      isValid = false;
    }

    // Валидация e-mail
    const emailValue = emailInput.value.trim();
    if (!emailValue.includes('@') || !emailValue.includes('.')) {
      showError(emailInput, 'Введите корректный e-mail');
      isValid = false;
    }

    // Валидация сообщения
    if (messageInput.value.trim().length < 10) {
      showError(messageInput, 'Сообщение должно содержать хотя бы 10 символов');
      isValid = false;
    }

    // Если всё в порядке
    if (isValid) {
      form.hidden = true; // Скрываем форму
      if (successMsg) successMsg.hidden = false; // Показываем сообщение
      
      // Очищаем поля (на случай, если форму потом снова откроют)
      form.reset();
    }
  });
})();