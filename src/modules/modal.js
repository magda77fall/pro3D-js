import animate from "./helpers.js";

const modal = () => {
  const modalWindow = document.querySelector(".popup");
  const buttons = document.querySelectorAll(".popup-btn");
  const modalContent = modalWindow.querySelector(".popup-content");
  const closeBtn = modalWindow.querySelector(".popup-close");
  let cancelAnimation;

  const resetAnimationStyles = () => {
    modalWindow.style.opacity = "";
    modalContent.style.opacity = "";
    modalContent.style.transform = "";
  };

  const stopAnimation = () => {
    if (cancelAnimation) {
      cancelAnimation();
      cancelAnimation = null;
    }
  };

  const openModal = () => {
    stopAnimation();
    resetAnimationStyles();
    modalWindow.style.display = "block";

    if (window.innerWidth < 768) {
      return;
    }

    const duration = 400;
    const contentTransform = window.getComputedStyle(modalContent).transform;

    modalWindow.style.opacity = "0";
    modalContent.style.opacity = "0";
    modalContent.style.transform = `${contentTransform} translateY(20px)`;

    cancelAnimation = animate({
      duration,
      timing: (progress) => 1 - (1 - progress) ** 3,
      draw: (easedProgress) => {
        modalWindow.style.opacity = String(easedProgress);
        modalContent.style.opacity = String(easedProgress);
        modalContent.style.transform = `${contentTransform} translateY(${20 * (1 - easedProgress)}px)`;
      },
      onComplete: () => {
        cancelAnimation = null;
        resetAnimationStyles();
      },
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  closeBtn.addEventListener("click", () => {
    stopAnimation();
    resetAnimationStyles();
    modalWindow.style.display = "none";
  });
};
export default modal;
