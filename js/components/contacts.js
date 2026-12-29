(() => {
  document.querySelectorAll('.contacts').forEach(contacts => {
    const button = contacts.querySelector('.contacts__btn--write');
    const input = contacts.querySelector('.contacts__form .field__input');
    button.addEventListener('click', () => input.focus());
  });
})();
