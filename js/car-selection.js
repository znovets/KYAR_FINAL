document.addEventListener('DOMContentLoaded', () => {
  const selection = document.querySelector('.selection');
  if (!selection) return;

  const brandSelect = selection.querySelector('[name="brand"]');
  const modelSelect = selection.querySelector('[name="model"]');
  const modificationSelect = selection.querySelector('[name="modification"]');

  const cars = {
    audi: {
      a3: { label: 'A3', modifications: ['1.4 TFSI', '2.0 TFSI'] },
      a4: { label: 'A4', modifications: ['2.0 TFSI', '2.0 TDI'] },
      q5: { label: 'Q5', modifications: ['2.0 TFSI', '2.0 TDI'] }
    },
    vw: {
      golf: { label: 'Golf', modifications: ['1.4 TSI', '2.0 TSI GTI', '2.0 TSI R'] },
      passat: { label: 'Passat', modifications: ['1.5 TSI', '2.0 TSI', '2.0 TDI'] },
      tiguan: { label: 'Tiguan', modifications: ['1.4 TSI', '2.0 TSI', '2.0 TDI'] }
    },
    bmw: {
      series3: { label: '3 Series', modifications: ['320i', '330i', '320d'] },
      series5: { label: '5 Series', modifications: ['520i', '530i', '520d'] },
      x3: { label: 'X3', modifications: ['20i', '30i', '20d'] }
    }
  };

  function resetSelect(select) {
    select.selectedIndex = 0;
    while (select.options.length > 1) {
      select.remove(1);
    }
    select.disabled = true;
  }

  function addOptions(select, options) {
    options.forEach(option => {
      select.add(new Option(option.label, option.value));
    });
    select.disabled = options.length === 0;
  }

  brandSelect.addEventListener('change', () => {
    resetSelect(modelSelect);
    resetSelect(modificationSelect);

    const models = cars[brandSelect.value] || {};
    addOptions(
      modelSelect,
      Object.entries(models).map(([value, model]) => ({
        value,
        label: model.label
      }))
    );
  });

  modelSelect.addEventListener('change', () => {
    resetSelect(modificationSelect);

    const model = cars[brandSelect.value]?.[modelSelect.value];
    if (!model) return;

    addOptions(
      modificationSelect,
      model.modifications.map(modification => ({
        value: modification,
        label: modification
      }))
    );
  });

  modelSelect.disabled = true;
  modificationSelect.disabled = true;
});
