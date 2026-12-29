(() => {
  const { createTabs } = window.UrbanRacers;

  document.querySelectorAll('.special').forEach(special => {
    const cards = special.querySelectorAll('.product-card');

    createTabs(special.querySelectorAll('.special__tab'), tab => {
      cards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        card.classList.toggle('product-card--hidden', !categories.includes(tab.dataset.filter));
      });
    });
  });
})();
