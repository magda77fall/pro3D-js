const sanitizeValue = (value, invalidCharacters, capitalizeWords = false) => {
  let sanitizedValue = value
    .replace(invalidCharacters, "")
    .replace(/ {2,}/g, " ")
    .replace(/-{2,}/g, "-")
    .replace(/^[ -]+|[ -]+$/g, "");

  if (capitalizeWords) {
    sanitizedValue = sanitizedValue
      .toLowerCase()
      .replace(/(^|[ -])([а-яё])/g, (_, separator, letter) => {
        return `${separator}${letter.toUpperCase()}`;
      });
  }

  return sanitizedValue;
};

const bindSanitizer = (input, invalidCharacters, capitalizeWords = false) => {
  input.addEventListener("blur", () => {
    input.value = sanitizeValue(input.value, invalidCharacters, capitalizeWords);
  });
};

const formValidation = () => {
  document
    .querySelectorAll('form input[type="text"]')
    .forEach((input) =>
      bindSanitizer(input, /[^А-Яа-яЁё -]/g, true),
    );

  document
    .querySelectorAll('form input[type="email"]')
    .forEach((input) => bindSanitizer(input, /[^A-Za-z0-9@._!~*'-]/g));

  document
    .querySelectorAll('form input[type="tel"]')
    .forEach((input) => bindSanitizer(input, /[^0-9()-]/g));
};

export default formValidation;
