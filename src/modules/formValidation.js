const bindCharacterFilter = (input, invalidCharacters) => {
  input.addEventListener("input", () => {
    const value = input.value;
    const cursorPosition = input.matches('input[type="email"]')
      ? null
      : input.selectionStart;
    const sanitizedValue = value.replace(invalidCharacters, "");

    if (value === sanitizedValue) {
      return;
    }

    const sanitizedPosition =
      cursorPosition === null
        ? null
        : value.slice(0, cursorPosition).replace(invalidCharacters, "").length;

    input.value = sanitizedValue;

    if (sanitizedPosition !== null) {
      input.setSelectionRange(sanitizedPosition, sanitizedPosition);
    }
  });
};

const formValidation = () => {
  document
    .querySelectorAll(
      'form input[type="text"], form [placeholder="Ваше сообщение"]',
    )
    .forEach((input) => bindCharacterFilter(input, /[^А-Яа-яЁё -]/g));

  document
    .querySelectorAll('form input[type="email"]')
    .forEach((input) => bindCharacterFilter(input, /[^A-Za-z0-9@._!~*'-]/g));

  document
    .querySelectorAll('form input[type="tel"]')
    .forEach((input) => bindCharacterFilter(input, /[^0-9()-]/g));
};

export default formValidation;
