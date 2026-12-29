(() => {
  const { storage } = window.UrbanRacers;
  const STORAGE_KEY = 'urban-racers-cart';
  const cards = [...document.querySelectorAll('.product-card')];
  const saved = storage.get(STORAGE_KEY, []);
  const cart = new Set(Array.isArray(saved) ? saved : []);

  const render = () => {
    cards.forEach(card => {
      const button = card.querySelector('.product-card__cart');
      const isInCart = cart.has(card.dataset.product);
      button.classList.toggle('product-card__cart--active', isInCart);
      button.setAttribute('aria-pressed', String(isInCart));
    });
  };

  cards.forEach(card => {
    card.querySelector('.product-card__cart').addEventListener('click', () => {
      const { product } = card.dataset;
      if (!cart.delete(product)) cart.add(product);
      storage.set(STORAGE_KEY, [...cart]);
      render();
    });
  });

  render();
})();
