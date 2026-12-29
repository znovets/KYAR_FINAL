
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.catalog__filter-toggle').forEach(toggle => {
    const filter = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!filter) return;

    toggle.addEventListener('click', () => {
      const isOpen = filter.classList.toggle('catalog-filter--open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.textContent = isOpen ? 'Скрыть фильтр' : 'Показать фильтр';
    });
  });
});
