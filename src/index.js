import timer from "./modules/timer.js";
import menu from "./modules/menu.js";
import modal from "./modules/modal.js";
import calculator from "./modules/calculator.js";
import formValidation from "./modules/formValidation.js";
import tabs from "./modules/tabs.js";
import slider from "./modules/slider.js";

timer("2026-12-06 23:59:59");
menu();
modal();
calculator();
formValidation();
tabs();
slider({
  sliderSelector: ".portfolio-content",
  slideSelector: ".portfolio-item",
  activeSlideClass: "portfolio-item-active",
  dotsSelector: ".portfolio-dots",
  dotClass: "dot",
  activeDotClass: "dot-active",
  buttonSelector: ".portfolio-btn",
});
