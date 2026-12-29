document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.actual__tab');
  const cards = document.querySelectorAll('.actual__card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach(item => {
        item.classList.remove('actual__tab--active');
      });

      tab.classList.add('actual__tab--active');

      cards.forEach(card => {
        const category = card.dataset.category;

        card.style.display =
          filter === 'all' || category === filter ? '' : 'none';
      });
    });
  });
});