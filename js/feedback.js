document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.feedback__form, .contacts__form');
  if (!forms.length) return;

  forms.forEach(form => {
    const nameInput = form.querySelector('[type="text"]');
    const emailInput = form.querySelector('[type="email"]');
    const phoneInput = form.querySelector('[type="tel"]');

    function setFieldStatus(input, isValid) {
      const field = input?.closest('.feedback__field');
      if (!field) return;

      field.classList.toggle('feedback__field--success', isValid);
      field.classList.toggle('feedback__field--error', !isValid);

      const wrapper = field.querySelector('.feedback__input-wrapper');
      const icon = field.querySelector('.feedback__status-icon');
      wrapper?.classList.toggle('feedback__input-wrapper--success', isValid);
      wrapper?.classList.toggle('feedback__input-wrapper--error', !isValid);
      icon?.classList.toggle('feedback__status-icon--success', isValid);
      icon?.classList.toggle('feedback__status-icon--error', !isValid);
    }

    function validateName() {
      if (!nameInput) return true;
      const isValid = nameInput.value.trim().length >= 2;
      setFieldStatus(nameInput, isValid);
      return isValid;
    }

    function validateEmail() {
      if (!emailInput) return true;
      const email = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      setFieldStatus(emailInput, isValid);
      return isValid;
    }

    function validatePhone() {
      if (!phoneInput) return true;
      const digits = phoneInput.value.replace(/\D/g, '');
      const isValid = digits.length >= 10;
      setFieldStatus(phoneInput, isValid);

      const errorEl = phoneInput.closest('.feedback__field')?.querySelector('.feedback__error-text');
      if (errorEl) {
        errorEl.textContent = isValid
          ? ''
          : digits.length === 0
            ? 'Ошибка, телефон не введен.'
            : 'Введите минимум 10 цифр телефона.';
      }

      return isValid;
    }

    nameInput?.addEventListener('input', validateName);
    emailInput?.addEventListener('input', validateEmail);
    phoneInput?.addEventListener('input', validatePhone);

    form.addEventListener('submit', event => {
      event.preventDefault();

      const nameValid = validateName();
      const emailValid = validateEmail();
      const phoneValid = validatePhone();

      if (!nameValid) {
        nameInput.focus();
      } else if (!emailValid) {
        emailInput.focus();
      } else if (!phoneValid) {
        phoneInput.focus();
      } else {
        alert('Заявка успешно отправлена!');
        form.reset();
      }
    });
  });
});
