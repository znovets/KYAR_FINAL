(() => {
  const validators = {
    name: value => {
      if (!value) return 'Ошибка, имя не введено.';
      return /^(?=.{2})\p{L}+(?:[\s'’-]+\p{L}+)*$/u.test(value) ? '' : 'Имя — только буквы, минимум две.';
    },
    email: value => {
      if (!value) return 'Ошибка, email не введен.';
      return /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[^\s@.]+\.)+[^\s@.]{2,}$/.test(value) ? '' : 'Проверьте email: имя@сайт.ru';
    },
    phone: value => {
      if (!value) return 'Ошибка, телефон не введен.';
      return /^[\d\s()+-]+$/.test(value) && getPhoneDigits(value).length === 10
        ? ''
        : 'Введите 10 цифр номера после +7.';
    }
  };

  const getPhoneDigits = value => value.replace(/\D/g, '').replace(/^[78](?=\d{10}$)/, '');

  const formatPhone = value => getPhoneDigits(value).replace(/^(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4');

  const setState = (input, error) => {
    const field = input.closest('.field');
    ['control', 'icon'].forEach(name => {
      const element = field.querySelector(`.field__${name}`);
      element.classList.toggle(`field__${name}--success`, error === '');
      element.classList.toggle(`field__${name}--error`, Boolean(error));
    });

    field.querySelector('.field__error').textContent = error || '';
    if (error === null) {
      input.removeAttribute('aria-invalid');
    } else {
      input.setAttribute('aria-invalid', String(Boolean(error)));
    }
  };

  const clearSample = input => {
    if (!('sample' in input.dataset)) return;
    delete input.dataset.sample;
    input.value = '';
    setState(input, null);
  };

  const validate = input => {
    const error = validators[input.name](input.value.trim());
    setState(input, error);
    return !error;
  };

  const forms = new Set([...document.querySelectorAll('.field')].map(field => field.closest('form')));

  forms.forEach(form => {
    const inputs = [...form.querySelectorAll('.field__input')];
    const message = form.querySelector('.form-message');

    inputs.forEach(input => {
      input.addEventListener('focus', () => clearSample(input));

      input.addEventListener('input', () => {
        message.textContent = '';
        validate(input);
      });

      if (input.name === 'phone') {
        input.addEventListener('blur', () => {
          if (!validators.phone(input.value.trim())) input.value = formatPhone(input.value);
        });
      }
    });

    window.addEventListener('pageshow', event => {
      if (event.persisted) return;
      inputs.filter(input => input.value !== input.defaultValue).forEach(input => {
        delete input.dataset.sample;
        if (input.value) {
          validate(input);
        } else {
          setState(input, null);
        }
      });
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (message.textContent && inputs.every(input => !input.value)) return;
      message.textContent = '';
      inputs.forEach(clearSample);

      const invalid = inputs.filter(input => !validate(input));
      if (invalid.length) {
        invalid[0].focus();
        return;
      }

      inputs.forEach(input => {
        input.value = '';
        setState(input, null);
      });
      message.textContent = 'Заявка успешно отправлена!';
    });
  });
})();
