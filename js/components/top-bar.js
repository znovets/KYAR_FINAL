
(() => {
  const { createDropdown, storage } = window.UrbanRacers;
  const STORAGE_KEY = 'urban-racers-city';

  document.querySelectorAll('.top-bar').forEach(topBar => {
    const name = topBar.querySelector('.top-bar__city-name');
    const options = [...topBar.querySelectorAll('.top-bar__city-option')];

    const dropdown = createDropdown({
      root: topBar.querySelector('.top-bar__city'),
      button: topBar.querySelector('.top-bar__city-btn'),
      menu: topBar.querySelector('.top-bar__city-menu'),
      openClass: 'top-bar__city-menu--open'
    });

    const selectCity = city => {
      name.textContent = city;
      options.forEach(option => {
        const isActive = option.textContent.trim() === city;
        option.classList.toggle('top-bar__city-option--active', isActive);
        option.setAttribute('aria-pressed', String(isActive));
      });
    };

    options.forEach(option => {
      option.addEventListener('click', () => {
        const city = option.textContent.trim();
        selectCity(city);
        storage.set(STORAGE_KEY, city);
        dropdown.close();
      });
    });

    const savedCity = storage.get(STORAGE_KEY, '');
    if (options.some(option => option.textContent.trim() === savedCity)) selectCity(savedCity);
  });
})();
