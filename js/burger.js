
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.header').forEach(header => {
    const burger = header.querySelector('.header__burger');
    const icon = header.querySelector('.header__burger-icon');
    const panel = header.querySelector('.header__panel');
    if (!burger || !panel) return;

    const setOpen = isOpen => {
      panel.classList.toggle('header__panel--open', isOpen);
      icon.classList.toggle('header__burger-icon--close', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    };
    const isOpen = () => burger.getAttribute('aria-expanded') === 'true';

    burger.addEventListener('click', () => setOpen(!isOpen()));

    panel.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        burger.focus();
      }
    });

    document.addEventListener('click', event => {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });


    window.matchMedia('(min-width: 1024px)').addEventListener('change', event => {
      if (event.matches) setOpen(false);
    });
  });
});
