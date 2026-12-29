document.addEventListener('DOMContentLoaded', () => {

    const filterForm = document.querySelector('#catalog-filter');

    if (!filterForm) return;

    const cards = document.querySelectorAll('.product-card');
    const minInput = document.querySelector('#price-min');
    const maxInput = document.querySelector('#price-max');

    const minValue = document.querySelector('#min-price-value');
    const maxValue = document.querySelector('#max-price-value');

    const rangeFill = document.querySelector('#price-range-fill');

    const formatPrice = value => {
        return '₽' + Number(value).toLocaleString('ru-RU');
    };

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

        if (changedInput) {
            minValue.textContent = formatPrice(min);
            maxValue.textContent = formatPrice(max);
        }

        const minPercent = (min / Number(minInput.max)) * 100;
        const maxPercent = (max / Number(maxInput.max)) * 100;

        rangeFill.style.left = minPercent + '%';
        rangeFill.style.width = (maxPercent - minPercent) + '%';

        minInput.style.zIndex = minPercent > 90 ? '5' : '3';
        maxInput.style.zIndex = minPercent > 90 ? '3' : '4';
    };

    minInput.addEventListener('input', () => {
        updatePriceRange(minInput);
    });

    maxInput.addEventListener('input', () => {
        updatePriceRange(maxInput);
    });

    updatePriceRange();


    const carDropdown = document.querySelector('.catalog-filter__car-dropdown');
    const carButton = document.querySelector('.catalog-filter__car');
    const carMenu = document.querySelector('.catalog-filter__car-menu');

    const carOptions = document.querySelectorAll('.catalog-filter__car-option');

    if (carButton && carMenu) {

        carButton.addEventListener('click', () => {

            const isOpen = carMenu.classList.toggle('catalog-filter__car-menu--open');

            carButton.setAttribute('aria-expanded', String(isOpen));

        });

        carOptions.forEach(option => {

            option.addEventListener('click', () => {

                const logo = carButton.querySelector('.catalog-filter__car-logo');
                const name = carButton.querySelector('.catalog-filter__car-name');

                logo.src = option.dataset.logo;
                logo.alt = option.dataset.alt;

                name.textContent = option.dataset.name;

                carOptions.forEach(item => {
                    item.classList.remove('catalog-filter__car-option--active');
                });

                option.classList.add('catalog-filter__car-option--active');

                carMenu.classList.remove('catalog-filter__car-menu--open');

                carButton.setAttribute('aria-expanded', 'false');

            });

        });

        document.addEventListener('click', event => {

            if (!carDropdown.contains(event.target)) {

                carMenu.classList.remove('catalog-filter__car-menu--open');

                carButton.setAttribute('aria-expanded', 'false');

            }

        });



        document.addEventListener('keydown', event => {

            if (event.key === 'Escape') {

                carMenu.classList.remove('catalog-filter__car-menu--open');

                carButton.setAttribute('aria-expanded', 'false');

            }

        });

    }



    const switchButtons = filterForm.querySelectorAll('.catalog-filter__switch-btn');

    switchButtons.forEach(button => {

        button.addEventListener('click', () => {

            switchButtons.forEach(item => {
                item.classList.remove('catalog-filter__switch-btn--active');
                item.setAttribute('aria-pressed', 'false');
            });

            button.classList.add('catalog-filter__switch-btn--active');
            button.setAttribute('aria-pressed', 'true');

        });

    });



    const chips = filterForm.querySelectorAll('.catalog-filter__chip');

    const syncChips = () => {
        chips.forEach(chip => {
            const input = chip.querySelector('.catalog-filter__chip-input');
            chip.classList.toggle('catalog-filter__chip--checked', input.checked);
        });
    };

    chips.forEach(chip => {
        chip.querySelector('.catalog-filter__chip-input').addEventListener('change', syncChips);
    });

    syncChips();



    filterForm.addEventListener('submit', event => {

        event.preventDefault();

        const minPrice = Number(minInput.value);
        const maxPrice = Number(maxInput.value);

        cards.forEach(card => {

            const price = Number(card.dataset.price);

            const priceMatch = price >= minPrice && price <= maxPrice;

            card.style.display = priceMatch ? 'flex' : 'none';

        });

    });



    filterForm.addEventListener('reset', () => {

        setTimeout(() => {

            updatePriceRange();
            syncChips();

            cards.forEach(card => {
                card.style.display = 'flex';
            });

            carOptions.forEach(option => {
                option.classList.remove('catalog-filter__car-option--active');
            });

            const defaultCar = document.querySelector(
                '.catalog-filter__car-option[data-name="Мой Golf R VIII"]'
            );

            if (defaultCar) {
                defaultCar.click();
            }

        }, 0);

    });


    const pages = document.querySelectorAll('.catalog__page');

    pages.forEach(page => {

        page.addEventListener('click', () => {

            pages.forEach(item => {
                item.classList.remove('catalog__page--active');
                item.removeAttribute('aria-current');
            });

            page.classList.add('catalog__page--active');
            page.setAttribute('aria-current', 'page');

        });

    });

});