document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.product__tab');
  const panels = document.querySelectorAll('.product__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const selectedTab = tab.dataset.tab;

      tabs.forEach(item => {
        item.classList.remove('product__tab--active');
      });

      panels.forEach(panel => {
        panel.classList.toggle(
          'product__panel--active',
          panel.dataset.panel === selectedTab
        );
      });

      tab.classList.add('product__tab--active');
    });
  });
});