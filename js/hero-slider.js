document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const slides = hero.querySelector('.hero__slides');
  const items = [...hero.querySelectorAll('.hero__slide')];
  const bullets = [...hero.querySelectorAll('.hero__bullet')];

  let currentIndex = Math.max(
    0,
    items.findIndex(slide => slide.classList.contains('hero__slide--active'))
  );

  function getInactiveWidth() {
    const inactive = items.find(slide => !slide.classList.contains('hero__slide--active'));
    return inactive ? inactive.getBoundingClientRect().width : 502;
  }

  function activateSlide(index) {
    if (index < 0 || index >= items.length) return;

    items.forEach((slide, i) => {
      slide.classList.toggle('hero__slide--active', i === index);
    });

    bullets.forEach((bullet, i) => {
      bullet.classList.toggle('hero__bullet--active', i === index);
    });

    const slideWidth = getInactiveWidth();
    const gap = parseFloat(getComputedStyle(slides).gap) || 20;
    slides.style.transform = `translateX(-${index * (slideWidth + gap)}px)`;

    currentIndex = index;
  }

  bullets.forEach((bullet, index) => {
    bullet.addEventListener('click', () => activateSlide(index));
  });

  window.addEventListener('resize', () => activateSlide(currentIndex));
  activateSlide(currentIndex);
});
