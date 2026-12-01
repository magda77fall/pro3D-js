const calculator = () => {
  const numInputs = document.querySelectorAll(
    ".calc-square, .calc-count, .calc-day",
  );

  numInputs.forEach((input) => {
    input.addEventListener("input", () => {
      const cursorPosition = input.selectionStart ?? input.value.length;
      const sanitizedPosition = input.value
        .slice(0, cursorPosition)
        .replace(/[^0-9]/g, "").length;
      const sanitizedValue = input.value.replace(/[^0-9]/g, "");

      if (input.value === sanitizedValue) {
        return;
      }

      input.value = sanitizedValue;
      input.setSelectionRange(sanitizedPosition, sanitizedPosition);
    });
  });
};

export default calculator;
