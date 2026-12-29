(() => {
  document.querySelectorAll('.hero').forEach(hero => {
    const slides = hero.querySelector('.hero__slides');
    const items = [...hero.querySelectorAll('.hero__slide')];
    const bullets = [...hero.querySelectorAll('.hero__bullet')];

    const activateSlide = index => {
      slides.style.setProperty('--slide-index', index);

      items.forEach((slide, i) => {
        slide.classList.toggle('hero__slide--active', i === index);
        slide.classList.toggle('hero__slide--passed', i < index);
        slide.setAttribute('aria-hidden', String(i !== index));
      });

      bullets.forEach((bullet, i) => {
        bullet.classList.toggle('hero__bullet--active', i === index);
        if (i === index) {
          bullet.setAttribute('aria-current', 'true');
        } else {
          bullet.removeAttribute('aria-current');
        }
      });
    };

    bullets.forEach((bullet, index) => {
      bullet.addEventListener('click', () => activateSlide(index));
    });

    activateSlide(0);
  });
})();
