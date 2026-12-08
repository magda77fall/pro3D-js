import timer from "./modules/timer.js";
import menu from "./modules/menu.js";
import modal from "./modules/modal.js";
import calculator from "./modules/calculator.js";
import formValidation from "./modules/formValidation.js";
import tabs from "./modules/tabs.js";
import slider from "./modules/slider.js";
import calc from "./modules/calc.js";
import sendForm from "./modules/sendForm.js";

timer("2026-12-16 23:59:59");
menu();
modal();
calculator();
formValidation();
tabs();
slider();
calc(100);
sendForm({
  formId: "form1",
  elems: [
    {
      type: "block",
      id: "total",
    },
  ],
});
sendForm({ formId: "form2" });
sendForm({ formId: "form3" });
