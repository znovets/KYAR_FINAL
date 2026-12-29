(() => {
  const { createTabs } = window.UrbanRacers;

  document.querySelectorAll('.product').forEach(product => {
    const panels = product.querySelectorAll('.product__panel');

    createTabs(product.querySelectorAll('.product__tab'), tab => {
      panels.forEach(panel => {
        panel.classList.toggle('product__panel--active', panel.dataset.panel === tab.dataset.tab);
      });
    });

    product.querySelectorAll('.product__action-btn').forEach(button => {
      button.addEventListener('click', () => {
        const isActive = button.classList.toggle('product__action-btn--active');
        button.setAttribute('aria-pressed', String(isActive));
      });
    });
  });
})();
