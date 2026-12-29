document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.special').forEach(special => {
    const tabs = special.querySelectorAll('.special__tab');
    const cards = special.querySelectorAll('.special__card');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;

        tabs.forEach(item => {
          const isActive = item === tab;
          item.classList.toggle('special__tab--active', isActive);
          item.setAttribute('aria-pressed', String(isActive));
        });

        cards.forEach(card => {
          const categories = (card.dataset.category || '').split(' ');
          card.style.display = categories.includes(filter) ? '' : 'none';
        });
      });
    });
  });
});
