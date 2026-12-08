const allowedTextCharacters = /[А-Яа-яЁё -]/g;

const inputRules = [
  { selector: '[name="user_name"]', allowed: /[А-Яа-яЁё ]/g },
  { selector: '[name="user_phone"]', allowed: /[0-9+()-]/g },
  {
    selector: '[name="user_message"]',
    allowed: /[А-Яа-яЁё0-9 \p{P}]/gu,
  },
  {
    selector: 'input[type="email"]',
    allowed: /[A-Za-z0-9@._!~*'-]/g,
  },
  {
    selector: 'input[type="text"]:not([name="user_name"]):not([name="user_message"])',
    allowed: allowedTextCharacters,
  },
  {
    selector: 'input:not([type]):not([name="user_name"]):not([name="user_message"])',
    allowed: allowedTextCharacters,
  },
  {
    selector: 'input[type="tel"]:not([name="user_phone"])',
    allowed: /[0-9()-]/g,
  },
];

const filterAllowedCharacters = (value, allowedPattern) =>
  value.match(allowedPattern)?.join("") ?? "";

const bindCharacterFilter = (input, allowedPattern) => {
  input.addEventListener("input", () => {
    const value = input.value;
    const cursorPosition = input.matches('input[type="email"]')
      ? null
      : input.selectionStart;
    const sanitizedValue = filterAllowedCharacters(value, allowedPattern);

    if (value === sanitizedValue) {
      return;
    }

    const sanitizedPosition =
      cursorPosition === null
        ? null
        : filterAllowedCharacters(
            value.slice(0, cursorPosition),
            allowedPattern,
          ).length;

    input.value = sanitizedValue;

    if (sanitizedPosition !== null) {
      input.setSelectionRange(sanitizedPosition, sanitizedPosition);
    }
  });
};

export const validateForm = (form) =>
  form.checkValidity() &&
  inputRules.every(({ selector, allowed }) =>
    [...form.querySelectorAll(selector)].every(
      (input) =>
        filterAllowedCharacters(input.value, allowed) === input.value,
    ),
  );

const sanitizeForm = (form) => {
  inputRules.forEach(({ selector, allowed }) => {
    form.querySelectorAll(selector).forEach((input) => {
      input.value = filterAllowedCharacters(input.value, allowed);
    });
  });
};

const formValidation = () => {
  inputRules.forEach(({ selector, allowed }) => {
    document
      .querySelectorAll(`form ${selector}`)
      .forEach((input) => bindCharacterFilter(input, allowed));
  });

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", () => sanitizeForm(form));
  });

  document
    .querySelectorAll(
      "#calc .calc-square, #calc .calc-count, #calc .calc-day",
    )
    .forEach((input) => bindCharacterFilter(input, /[0-9]/g));
};

export default formValidation;
