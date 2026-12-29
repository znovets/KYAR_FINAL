(() => {
  const filter = document.querySelector('.catalog-filter');
  if (!filter) return;

  const { createDropdown, createTabs, linkCarSelects, scrollTo } = window.UrbanRacers;
  const catalog = filter.closest('.catalog');
  const pagination = catalog.querySelector('.catalog__pagination');
  const status = catalog.querySelector('.catalog__status');
  const cards = [...catalog.querySelectorAll('.product-card')];

  const remember = values => {
    window.history.replaceState({ ...window.history.state, ...values }, '');
  };

  const [minInput, maxInput] = filter.querySelectorAll('.catalog-filter__range-input');
  const [minValue, maxValue] = filter.querySelectorAll('.catalog-filter__price');
  const rangeFill = filter.querySelector('.catalog-filter__range-fill');
  const defaultLabels = [minValue.textContent, maxValue.textContent];

  const formatPrice = value => `₽${Number(value).toLocaleString('ru-RU')}`;

  const updatePriceRange = changedInput => {
    let min = Number(minInput.value);
    let max = Number(maxInput.value);
    const gap = Number(minInput.step);

    if (max - min < gap) {
      if (changedInput === minInput) {
        min = max - gap;
      } else {
        max = min + gap;
      }
    }

    minInput.value = min;
    maxInput.value = max;
    minInput.setAttribute('aria-valuetext', formatPrice(min));
    maxInput.setAttribute('aria-valuetext', formatPrice(max));
    [minValue.textContent, maxValue.textContent] = changedInput
      ? [formatPrice(min), formatPrice(max)]
      : defaultLabels;

    const minPercent = (min / Number(minInput.max)) * 100;
    const maxPercent = (max / Number(maxInput.max)) * 100;

    rangeFill.style.left = `${minPercent}%`;
    rangeFill.style.width = `${maxPercent - minPercent}%`;

    minInput.classList.toggle('catalog-filter__range-input--top', minPercent > 90);
  };

  minInput.addEventListener('input', () => updatePriceRange(minInput));
  maxInput.addEventListener('input', () => updatePriceRange(maxInput));
  updatePriceRange();

  const carButton = filter.querySelector('.catalog-filter__car');
  const carLogo = filter.querySelector('.catalog-filter__car-logo');
  const carName = filter.querySelector('.catalog-filter__car-name');
  const carOptions = [...filter.querySelectorAll('.catalog-filter__car-option')];
  let myCar = null;  

  const carDropdown = createDropdown({
    root: filter.querySelector('.catalog-filter__car-dropdown'),
    button: carButton,
    menu: filter.querySelector('.catalog-filter__car-menu'),
    openClass: 'catalog-filter__car-menu--open'
  });

  const showCar = option => {
    carLogo.src = option.dataset.logo;
    carLogo.alt = option.dataset.alt;
    carName.textContent = option.dataset.name;

    carOptions.forEach(item => {
      const isActive = item === option;
      item.classList.toggle('catalog-filter__car-option--active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
  };

  const chooseCar = option => {
    myCar = { brand: option.dataset.brand, model: option.dataset.model };
    showCar(option);
  };

  carOptions.forEach(option => {
    option.addEventListener('click', () => {
      chooseCar(option);
      remember({ myCar: carOptions.indexOf(option) });
      carDropdown.close();
    });
  });

  const carSelects = linkCarSelects(filter);

  const switchButtons = [...filter.querySelectorAll('.catalog-filter__switch-btn')];

  const switchTabs = createTabs(switchButtons, active => {
    switchButtons.forEach(button => {
      button.classList.toggle('catalog-filter__switch-btn--active', button === active);
    });
  });

  const chips = [...filter.querySelectorAll('.catalog-filter__chip')];
  const chipInputs = [...filter.querySelectorAll('.catalog-filter__chip-input')];

  const syncChips = () => {
    chips.forEach((chip, i) => {
      chip.classList.toggle('catalog-filter__chip--checked', chipInputs[i].checked);
    });
  };

  filter.addEventListener('change', syncChips);
  syncChips();

  const fitsPrice = card => {
    const price = Number(card.dataset.price);
    return price >= Number(minInput.value) && price <= Number(maxInput.value);
  };

  const fitsLowering = card => {
    const isTouched = chipInputs.some(input => input.checked !== input.defaultChecked);
    const checked = chipInputs.filter(input => input.checked);
    if (!isTouched || !checked.length) return true;
    return checked.some(input => Number(input.value) <= Number(card.dataset.lowering || 0));
  };

  const fitsCar = (card, car) => {
    const { brand, model } = card.dataset;
    if (!car?.brand || !brand) return true;
    return brand === car.brand && (!model || !car.model || model === car.model);
  };

  const showCards = isVisible => {
    const count = cards.filter(card => {
      const isShown = isVisible(card);
      card.classList.toggle('product-card--hidden', !isShown);
      return isShown;
    }).length;

    pagination.classList.toggle('catalog__pagination--hidden', count < cards.length);
    return count;
  };

  const applyFilter = () => {
    const car = carSelects.getValue();
    const count = showCards(card => (
      fitsPrice(card) && fitsLowering(card) && fitsCar(card, myCar) && fitsCar(card, car)
    ));

    status.textContent = count ? `Найдено товаров: ${count}` : 'Ничего не найдено. Измените условия фильтра.';
    status.classList.add('catalog__status--visible');
  };

  filter.addEventListener('submit', event => {
    event.preventDefault();
    applyFilter();
    remember({ isApplied: true });
    const { top } = status.getBoundingClientRect();
    if (top < 0 || top > window.innerHeight / 2) scrollTo(status);
  });

  filter.addEventListener('reset', () => {
    setTimeout(() => {
      myCar = null;
      showCar(carOptions[0]);
      carSelects.reset();
      switchTabs.activate(switchButtons[0]);
      updatePriceRange();
      syncChips();
      showCards(() => true);
      status.textContent = '';
      status.classList.remove('catalog__status--visible');
      window.history.replaceState({}, '');
    }, 0);
  });

  const query = Object.fromEntries(new URLSearchParams(window.location.search));
  if (query.brand && !window.history.state) {
    carSelects.setValue(query);
    if (carSelects.getValue().brand) applyFilter();
  }

  window.addEventListener('pageshow', event => {
    if (event.persisted) return; 
    const { myCar: carIndex, isApplied } = window.history.state ?? {};
    const isPriceTouched = [minInput, maxInput].some(input => input.value !== input.defaultValue);

    updatePriceRange(isPriceTouched ? maxInput : undefined);
    syncChips();
    if (carOptions[carIndex]) chooseCar(carOptions[carIndex]);
    if (isApplied) applyFilter();
  });
})();
