(() => {
  const { createDropdown } = window.UrbanRacers;

  document.querySelectorAll('.header').forEach(header => {
    const burger = header.querySelector('.header__burger');
    const icon = header.querySelector('.header__burger-icon');
    const panel = header.querySelector('.header__panel');

    const menu = createDropdown({
      root: header.querySelector('.header__content'),
      button: burger,
      menu: panel,
      openClass: 'header__panel--open',
      onToggle: isOpen => {
        icon.classList.toggle('header__burger-icon--close', isOpen);
        burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
      }
    });

    panel.querySelectorAll('.header__menu-link, .header__btn').forEach(link => {
      link.addEventListener('click', () => menu.close({ returnFocus: false }));
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', event => {
      if (event.matches) menu.close({ returnFocus: false });
    });
  });
})();
