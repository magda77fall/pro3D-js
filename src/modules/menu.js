const menu = () => {
  const menuElement = document.querySelector("menu");

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    if (target.closest(".menu")) {
      menuElement.classList.toggle("active-menu");
      return;
    }

    if (target.closest(".close-btn")) {
      event.preventDefault();
      menuElement.classList.remove("active-menu");
      return;
    }

    if (target.closest("menu ul > li > a")) {
      menuElement.classList.remove("active-menu");
    }
  });
};

export default menu;
