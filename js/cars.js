
(() => {
  const cars = {
    audi: {
      label: 'Audi',
      models: {
        a3: { label: 'A3', modifications: ['1.4 TFSI', '2.0 TFSI'] },
        a4: { label: 'A4', modifications: ['2.0 TFSI', '2.0 TDI'] },
        q5: { label: 'Q5', modifications: ['2.0 TFSI', '2.0 TDI'] }
      }
    },
    vw: {
      label: 'Volkswagen',
      models: {
        golf: { label: 'Golf', modifications: ['1.4 TSI', '2.0 TSI GTI', '2.0 TSI R'] },
        passat: { label: 'Passat', modifications: ['1.5 TSI', '2.0 TSI', '2.0 TDI'] },
        polo: { label: 'Polo', modifications: ['1.4 TSI', '2.0 TSI GTI'] },
        tiguan: { label: 'Tiguan', modifications: ['1.4 TSI', '2.0 TSI', '2.0 TDI'] }
      }
    },
    skoda: {
      label: 'Skoda',
      models: {
        octavia: { label: 'Octavia', modifications: ['1.4 TSI', '2.0 TSI RS'] },
        superb: { label: 'Superb', modifications: ['1.4 TSI', '2.0 TSI'] }
      }
    },
    bmw: {
      label: 'BMW',
      models: {
        series3: { label: '3 Series', modifications: ['320i', '330i', '320d'] },
        series5: { label: '5 Series', modifications: ['520i', '530i', '520d'] },
        x3: { label: 'X3', modifications: ['20i', '30i', '20d'] }
      }
    }
  };

  const fillSelect = (select, options) => {
    while (select.options.length > 1) select.remove(1);
    options.forEach(({ value, label }) => select.add(new Option(label, value)));
    select.selectedIndex = 0;
    select.disabled = options.length === 0;
  };

  const toOptions = items => Object.entries(items).map(([value, { label }]) => ({ value, label }));

  const linkCarSelects = root => {
    const [brand, model, modification] = ['brand', 'model', 'modification']
      .map(name => root.querySelector(`[name="${name}"]`));

    const updateModels = () => {
      fillSelect(model, toOptions(cars[brand.value]?.models ?? {}));
      updateModifications();
    };

    const updateModifications = () => {
      const { modifications = [] } = cars[brand.value]?.models[model.value] ?? {};
      fillSelect(modification, modifications.map(name => ({ value: name, label: name })));
    };

    const reset = () => {
      brand.selectedIndex = 0;
      updateModels();
    };

    const choose = (select, value) => {
      if ([...select.options].some(option => option.value === value)) select.value = value;
    };

    const setValue = values => {
      choose(brand, values.brand);
      updateModels();
      choose(model, values.model);
      updateModifications();
      choose(modification, values.modification);
    };

    const getValue = () => ({ brand: brand.value, model: model.value, modification: modification.value });

    fillSelect(brand, toOptions(cars));
    updateModels();
    brand.addEventListener('change', updateModels);
    model.addEventListener('change', updateModifications);

    root.addEventListener('change', () => {
      window.history.replaceState({ ...window.history.state, car: getValue() }, '');
    });
    window.addEventListener('pageshow', () => {
      if (window.history.state?.car) setValue(window.history.state.car);
    });

    return {
      reset,
      setValue,
      getValue
    };
  };

  window.UrbanRacers.linkCarSelects = linkCarSelects;
})();
