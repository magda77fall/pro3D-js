const slider = ({
  sliderSelector = ".portfolio-content",
  slideSelector = ".portfolio-item",
  activeSlideClass = "slide-active",
  dotsSelector = ".portfolio-dots",
  dotClass = "dot",
  activeDotClass = "dot-active",
  buttonSelector = ".portfolio-btn",
} = {}) => {
  const sliderBlock = document.querySelector(sliderSelector);
  if (!sliderBlock) {
    return;
  }

  const slides = sliderBlock.querySelectorAll(slideSelector);
  if (!slides.length) {
    return;
  }

  const dotsBlock = sliderBlock.querySelector(dotsSelector);
  if (!dotsBlock) {
    return;
  }

  dotsBlock.innerHTML = "";
  slides.forEach((slide, index) => {
    const dot = document.createElement("li");
    dot.classList.add(dotClass);
    if (index === 0) {
      dot.classList.add(activeDotClass);
    }
    dotsBlock.append(dot);
  });

  const dots = dotsBlock.querySelectorAll(`.${dotClass}`);

  const timerInterval = 2000;

  let currentSlide = 0;
  let interval;

  const prevSlide = (els, idx, str) => {
    els[idx].classList.remove(str);
  };
  const nextSlide = (els, idx, str) => {
    els[idx].classList.add(str);
  };

  const autoSlide = () => {
    prevSlide(slides, currentSlide, activeSlideClass);
    prevSlide(dots, currentSlide, activeDotClass);
    currentSlide++;
    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }
    nextSlide(slides, currentSlide, activeSlideClass);
    nextSlide(dots, currentSlide, activeDotClass);
  };
  const startSlide = (timer = 1500) => {
    interval = setInterval(autoSlide, timer);
  };
  const stopSlide = () => {
    clearInterval(interval);
  };

  sliderBlock.addEventListener("click", (e) => {
    e.preventDefault();
    const target = e.target.closest(`${buttonSelector}, .${dotClass}`);
    if (!target || !sliderBlock.contains(target)) {
      return;
    }

    prevSlide(slides, currentSlide, activeSlideClass);
    prevSlide(dots, currentSlide, activeDotClass);
    if (target.matches("#arrow-right")) {
      currentSlide++;
    } else if (target.matches("#arrow-left")) {
      currentSlide--;
    } else if (target.classList.contains(dotClass)) {
      dots.forEach((dot, index) => {
        if (target === dot) {
          currentSlide = index;
        }
      });
    }
    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }
    if (currentSlide < 0) {
      currentSlide = slides.length - 1;
    }
    nextSlide(slides, currentSlide, activeSlideClass);
    nextSlide(dots, currentSlide, activeDotClass);
  });

  sliderBlock.addEventListener(
    "mouseenter",
    (e) => {
      if (e.target.matches(`${buttonSelector}, .${dotClass}`)) {
        stopSlide();
      }
    },
    true,
  );
  sliderBlock.addEventListener(
    "mouseleave",
    (e) => {
      if (e.target.matches(`${buttonSelector}, .${dotClass}`)) {
        startSlide(timerInterval);
      }
    },
    true,
  );

  startSlide(timerInterval);
};
export default slider;
