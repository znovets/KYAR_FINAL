(() => {
  const { createTabs } = window.UrbanRacers;

  document.querySelectorAll('.actual').forEach(actual => {
    const cards = actual.querySelectorAll('.actual__card');

    createTabs(actual.querySelectorAll('.actual__tab'), tab => {
      const { filter } = tab.dataset;

      cards.forEach(card => {
        const isVisible = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('actual__card--hidden', !isVisible);
      });
    });
  });
})();
