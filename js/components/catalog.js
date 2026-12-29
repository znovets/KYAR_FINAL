(() => {
  const { scrollTo } = window.UrbanRacers;

  document.querySelectorAll('.catalog').forEach(catalog => {
    const toggle = catalog.querySelector('.catalog__filter-toggle');
    const filter = catalog.querySelector('.catalog-filter');
    const products = catalog.querySelector('.catalog__products');
    const pages = catalog.querySelectorAll('.catalog__page');

    toggle.addEventListener('click', () => {
      const isOpen = filter.classList.toggle('catalog-filter--open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.textContent = isOpen ? 'Скрыть фильтр' : 'Показать фильтр';
    });

    const setPage = page => {
      pages.forEach(item => {
        item.classList.toggle('catalog__page--active', item === page);
        item.removeAttribute('aria-current');
      });
      page.setAttribute('aria-current', 'page');
    };

    pages.forEach(page => {
      page.addEventListener('click', () => {
        setPage(page);
        scrollTo(products);
      });
    });

    ['submit', 'reset'].forEach(type => filter.addEventListener(type, () => setPage(pages[0])));
  });
})();
