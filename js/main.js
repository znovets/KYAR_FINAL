window.UrbanRacers = (() => {

  const createDropdown = ({ root, button, menu, openClass, onToggle = () => {} }) => {
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';

    const setOpen = open => {
      menu.classList.toggle(openClass, open);
      button.setAttribute('aria-expanded', String(open));
      onToggle(open);
    };

    button.addEventListener('click', () => setOpen(!isOpen()));

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        button.focus();
      }
    });

    root.addEventListener('focusout', event => {
      if (isOpen() && event.relatedTarget && !root.contains(event.relatedTarget)) setOpen(false);
    });

    document.addEventListener('click', event => {
      if (isOpen() && !root.contains(event.target)) setOpen(false);
    });

  
    const close = ({ returnFocus = true } = {}) => {
      setOpen(false);
      if (returnFocus) button.focus();
    };

    return { close };
  };

 
  const createTabs = (buttons, onChange) => {
    const activate = active => {
      buttons.forEach(button => {
        const isActive = button === active;
        button.classList.toggle('tabs__btn--active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });
      onChange(active);
    };

    buttons.forEach(button => button.addEventListener('click', () => activate(button)));

    return { activate };
  };


  const storage = {
    get(key, fallback) {
      try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
       
      }
    }
  };

 
  const scrollTo = element => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({ behavior: isReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return { createDropdown, createTabs, storage, scrollTo };
})();
