import { validateForm } from "./formValidation.js";

const sendForm = ({ formId, elems = [] }) => {
  const form = document.getElementById(formId);

  const statusBlock = document.createElement("div");
  const loadText = "Загрузка...";
  const errorText = "Ошибка...";
  const successText = "Спасибо. Наш менеджер с Вами свяжется";
  const validationErrorText = "Проверьте правильность введенных данных";

  const sendData = (data) => {
    return fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    }).then((res) => {
      if (!res.ok) {
        throw new Error(`Ошибка отправки формы: ${res.status}`);
      }

      return res.json();
    });
  };

  const submitForm = () => {
    const formElems = form.querySelectorAll("input");

    if (!validateForm(form)) {
      statusBlock.textContent = validationErrorText;
      form.append(statusBlock);
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const formBody = {};
    statusBlock.textContent = loadText;
    form.append(statusBlock);

    formData.forEach((val, key) => {
      formBody[key] = val;
    });

    elems.forEach((el) => {
      const elem = document.getElementById(el.id);
      if (el.type === "block") {
        formBody[el.id] = elem.textContent;
      } else if (el.type === "input") {
        formBody[el.id] = elem.value;
      }
    });

    sendData(formBody)
      .then(() => {
        statusBlock.textContent = successText;
        formElems.forEach((input) => {
          input.value = "";
        });
      })
      .catch(() => {
        statusBlock.textContent = errorText;
      });
  };

  if (!form) {
    throw new Error(`Форма с id "${formId}" не найдена`);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    submitForm();
  });
};

export default sendForm;
