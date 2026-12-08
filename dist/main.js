/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_timer_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/timer.js */ \"./src/modules/timer.js\");\n/* harmony import */ var _modules_menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/menu.js */ \"./src/modules/menu.js\");\n/* harmony import */ var _modules_modal_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/modal.js */ \"./src/modules/modal.js\");\n/* harmony import */ var _modules_calculator_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/calculator.js */ \"./src/modules/calculator.js\");\n/* harmony import */ var _modules_formValidation_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/formValidation.js */ \"./src/modules/formValidation.js\");\n/* harmony import */ var _modules_tabs_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/tabs.js */ \"./src/modules/tabs.js\");\n/* harmony import */ var _modules_slider_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/slider.js */ \"./src/modules/slider.js\");\n/* harmony import */ var _modules_calc_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/calc.js */ \"./src/modules/calc.js\");\n/* harmony import */ var _modules_sendForm_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./modules/sendForm.js */ \"./src/modules/sendForm.js\");\n\n\n\n\n\n\n\n\n\n\n(0,_modules_timer_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(\"2026-12-16 23:59:59\");\n(0,_modules_menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n(0,_modules_modal_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\n(0,_modules_calculator_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\n(0,_modules_formValidation_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])();\n(0,_modules_tabs_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])();\n(0,_modules_slider_js__WEBPACK_IMPORTED_MODULE_6__[\"default\"])();\n(0,_modules_calc_js__WEBPACK_IMPORTED_MODULE_7__[\"default\"])(100);\n(0,_modules_sendForm_js__WEBPACK_IMPORTED_MODULE_8__[\"default\"])({\n  formId: \"form1\",\n  elems: [\n    {\n      type: \"block\",\n      id: \"total\",\n    },\n  ],\n});\n(0,_modules_sendForm_js__WEBPACK_IMPORTED_MODULE_8__[\"default\"])({ formId: \"form2\" });\n(0,_modules_sendForm_js__WEBPACK_IMPORTED_MODULE_8__[\"default\"])({ formId: \"form3\" });\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/calc.js"
/*!*****************************!*\
  !*** ./src/modules/calc.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst calc = (price = 100) => {\n  const calcBlock = document.querySelector(\".calc-block\");\n  const calcType = document.querySelector(\".calc-type\");\n  const calcSquare = document.querySelector(\".calc-square\");\n  const calcCount = document.querySelector(\".calc-count\");\n  const calcDay = document.querySelector(\".calc-day\");\n  const total = document.getElementById(\"total\");\n\n  const countCalc = () => {\n    const calcTypeValue = +calcType.options[calcType.selectedIndex].value;\n    const calcSquareValue = calcSquare.value;\n\n    let totalValue = 0;\n    let calcCountValue = 1;\n    let calcDayValue = 1;\n\n    if (calcCount.value > 1) {\n      calcCountValue += +calcCount.value / 10;\n    }\n\n    if (calcDay.value && calcDay.value < 5) {\n      calcDayValue = 2;\n    } else if (calcDay.value && calcDay.value < 10) {\n      calcDayValue = 1.5;\n    }\n\n    if (calcType.value && calcSquare.value) {\n      totalValue =\n        price * calcTypeValue * calcSquareValue * calcCountValue * calcDayValue;\n    } else {\n      totalValue = 0;\n    }\n\n    total.textContent = totalValue;\n  };\n\n  calcBlock.addEventListener(\"input\", (e) => {\n    if (\n      e.target === calcType ||\n      e.target === calcSquare ||\n      e.target === calcCount ||\n      e.target === calcDay\n    ) {\n      countCalc();\n    }\n  });\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (calc);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/calc.js?\n}");

/***/ },

/***/ "./src/modules/calculator.js"
/*!***********************************!*\
  !*** ./src/modules/calculator.js ***!
  \***********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst calculator = () => {\n  const numInputs = document.querySelectorAll(\n    \".calc-square, .calc-count, .calc-day\",\n  );\n\n  numInputs.forEach((input) => {\n    input.addEventListener(\"input\", () => {\n      const cursorPosition = input.selectionStart ?? input.value.length;\n      const sanitizedPosition = input.value\n        .slice(0, cursorPosition)\n        .replace(/[^0-9]/g, \"\").length;\n      const sanitizedValue = input.value.replace(/[^0-9]/g, \"\");\n\n      if (input.value === sanitizedValue) {\n        return;\n      }\n\n      input.value = sanitizedValue;\n      input.setSelectionRange(sanitizedPosition, sanitizedPosition);\n    });\n  });\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (calculator);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/calculator.js?\n}");

/***/ },

/***/ "./src/modules/formValidation.js"
/*!***************************************!*\
  !*** ./src/modules/formValidation.js ***!
  \***************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   validateForm: () => (/* binding */ validateForm)\n/* harmony export */ });\nconst allowedTextCharacters = /[А-Яа-яЁё -]/g;\n\nconst inputRules = [\n  { selector: '[name=\"user_name\"]', allowed: /[А-Яа-яЁё ]/g },\n  { selector: '[name=\"user_phone\"]', allowed: /[0-9+()-]/g },\n  {\n    selector: '[name=\"user_message\"]',\n    allowed: /[А-Яа-яЁё0-9 \\p{P}]/gu,\n  },\n  {\n    selector: 'input[type=\"email\"]',\n    allowed: /[A-Za-z0-9@._!~*'-]/g,\n  },\n  {\n    selector: 'input[type=\"text\"]:not([name=\"user_name\"]):not([name=\"user_message\"])',\n    allowed: allowedTextCharacters,\n  },\n  {\n    selector: 'input:not([type]):not([name=\"user_name\"]):not([name=\"user_message\"])',\n    allowed: allowedTextCharacters,\n  },\n  {\n    selector: 'input[type=\"tel\"]:not([name=\"user_phone\"])',\n    allowed: /[0-9()-]/g,\n  },\n];\n\nconst filterAllowedCharacters = (value, allowedPattern) =>\n  value.match(allowedPattern)?.join(\"\") ?? \"\";\n\nconst bindCharacterFilter = (input, allowedPattern) => {\n  input.addEventListener(\"input\", () => {\n    const value = input.value;\n    const cursorPosition = input.matches('input[type=\"email\"]')\n      ? null\n      : input.selectionStart;\n    const sanitizedValue = filterAllowedCharacters(value, allowedPattern);\n\n    if (value === sanitizedValue) {\n      return;\n    }\n\n    const sanitizedPosition =\n      cursorPosition === null\n        ? null\n        : filterAllowedCharacters(\n            value.slice(0, cursorPosition),\n            allowedPattern,\n          ).length;\n\n    input.value = sanitizedValue;\n\n    if (sanitizedPosition !== null) {\n      input.setSelectionRange(sanitizedPosition, sanitizedPosition);\n    }\n  });\n};\n\nconst validateForm = (form) =>\n  form.checkValidity() &&\n  inputRules.every(({ selector, allowed }) =>\n    [...form.querySelectorAll(selector)].every(\n      (input) =>\n        filterAllowedCharacters(input.value, allowed) === input.value,\n    ),\n  );\n\nconst sanitizeForm = (form) => {\n  inputRules.forEach(({ selector, allowed }) => {\n    form.querySelectorAll(selector).forEach((input) => {\n      input.value = filterAllowedCharacters(input.value, allowed);\n    });\n  });\n};\n\nconst formValidation = () => {\n  inputRules.forEach(({ selector, allowed }) => {\n    document\n      .querySelectorAll(`form ${selector}`)\n      .forEach((input) => bindCharacterFilter(input, allowed));\n  });\n\n  document.querySelectorAll(\"form\").forEach((form) => {\n    form.addEventListener(\"submit\", () => sanitizeForm(form));\n  });\n\n  document\n    .querySelectorAll(\n      \"#calc .calc-square, #calc .calc-count, #calc .calc-day\",\n    )\n    .forEach((input) => bindCharacterFilter(input, /[0-9]/g));\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (formValidation);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/formValidation.js?\n}");

/***/ },

/***/ "./src/modules/helpers.js"
/*!********************************!*\
  !*** ./src/modules/helpers.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst animate = ({\n  duration,\n  draw,\n  timing = (progress) => progress,\n  onComplete = () => {},\n}) => {\n  let startTime;\n  let animationFrame;\n\n  const frame = (timestamp) => {\n    if (startTime === undefined) {\n      startTime = timestamp;\n    }\n\n    const progress =\n      duration <= 0 ? 1 : Math.min((timestamp - startTime) / duration, 1);\n    draw(timing(progress));\n\n    if (progress < 1) {\n      animationFrame = requestAnimationFrame(frame);\n      return;\n    }\n\n    animationFrame = undefined;\n    onComplete();\n  };\n\n  animationFrame = requestAnimationFrame(frame);\n\n  return () => {\n    if (animationFrame !== undefined) {\n      cancelAnimationFrame(animationFrame);\n      animationFrame = undefined;\n    }\n  };\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (animate);\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/helpers.js?\n}");

/***/ },

/***/ "./src/modules/menu.js"
/*!*****************************!*\
  !*** ./src/modules/menu.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst menu = () => {\n  const menuElement = document.querySelector(\"menu\");\n\n  const toggleMenu = (event) => {\n    const target = event.target;\n\n    if (!(target instanceof Element)) {\n      return;\n    }\n\n    if (target.closest(\".menu\")) {\n      menuElement.classList.toggle(\"active-menu\");\n      return;\n    }\n\n    if (target.closest(\".close-btn\")) {\n      event.preventDefault();\n      menuElement.classList.remove(\"active-menu\");\n      return;\n    }\n\n    if (target.closest(\"menu ul > li > a\")) {\n      menuElement.classList.remove(\"active-menu\");\n      return;\n    }\n\n    if (!menuElement.contains(target)) {\n      menuElement.classList.remove(\"active-menu\");\n    }\n  };\n\n  document.addEventListener(\"click\", toggleMenu);\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (menu);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/menu.js?\n}");

/***/ },

/***/ "./src/modules/modal.js"
/*!******************************!*\
  !*** ./src/modules/modal.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _helpers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers.js */ \"./src/modules/helpers.js\");\n\n\nconst modal = () => {\n  const modalWindow = document.querySelector(\".popup\");\n  const buttons = document.querySelectorAll(\".popup-btn\");\n  const modalContent = modalWindow.querySelector(\".popup-content\");\n  const closeBtn = modalWindow.querySelector(\".popup-close\");\n  let cancelAnimation;\n\n  const resetAnimationStyles = () => {\n    modalWindow.style.opacity = \"\";\n    modalContent.style.opacity = \"\";\n    modalContent.style.transform = \"\";\n  };\n\n  const stopAnimation = () => {\n    if (cancelAnimation) {\n      cancelAnimation();\n      cancelAnimation = null;\n    }\n  };\n\n  const openModal = () => {\n    stopAnimation();\n    resetAnimationStyles();\n    modalWindow.style.display = \"block\";\n\n    if (window.innerWidth < 768) {\n      return;\n    }\n\n    const duration = 400;\n    const contentTransform = window.getComputedStyle(modalContent).transform;\n\n    modalWindow.style.opacity = \"0\";\n    modalContent.style.opacity = \"0\";\n    modalContent.style.transform = `${contentTransform} translateY(20px)`;\n\n    cancelAnimation = (0,_helpers_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])({\n      duration,\n      timing: (progress) => 1 - (1 - progress) ** 3,\n      draw: (easedProgress) => {\n        modalWindow.style.opacity = String(easedProgress);\n        modalContent.style.opacity = String(easedProgress);\n        modalContent.style.transform = `${contentTransform} translateY(${20 * (1 - easedProgress)}px)`;\n      },\n      onComplete: () => {\n        cancelAnimation = null;\n        resetAnimationStyles();\n      },\n    });\n  };\n\n  buttons.forEach((btn) => {\n    btn.addEventListener(\"click\", openModal);\n  });\n\n  closeBtn.addEventListener(\"click\", () => {\n    stopAnimation();\n    resetAnimationStyles();\n    modalWindow.style.display = \"none\";\n  });\n};\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (modal);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/modal.js?\n}");

/***/ },

/***/ "./src/modules/sendForm.js"
/*!*********************************!*\
  !*** ./src/modules/sendForm.js ***!
  \*********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _formValidation_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./formValidation.js */ \"./src/modules/formValidation.js\");\n\n\nconst sendForm = ({ formId, elems = [] }) => {\n  const form = document.getElementById(formId);\n\n  const statusBlock = document.createElement(\"div\");\n  const loadText = \"Загрузка...\";\n  const errorText = \"Ошибка...\";\n  const successText = \"Спасибо. Наш менеджер с Вами свяжется\";\n  const validationErrorText = \"Проверьте правильность введенных данных\";\n\n  const sendData = (data) => {\n    return fetch(\"https://jsonplaceholder.typicode.com/posts\", {\n      method: \"POST\",\n      body: JSON.stringify(data),\n      headers: {\n        \"Content-Type\": \"application/json\",\n      },\n    }).then((res) => {\n      if (!res.ok) {\n        throw new Error(`Ошибка отправки формы: ${res.status}`);\n      }\n\n      return res.json();\n    });\n  };\n\n  const submitForm = () => {\n    const formElems = form.querySelectorAll(\"input\");\n\n    if (!(0,_formValidation_js__WEBPACK_IMPORTED_MODULE_0__.validateForm)(form)) {\n      statusBlock.textContent = validationErrorText;\n      form.append(statusBlock);\n      form.reportValidity();\n      return;\n    }\n\n    const formData = new FormData(form);\n    const formBody = {};\n    statusBlock.textContent = loadText;\n    form.append(statusBlock);\n\n    formData.forEach((val, key) => {\n      formBody[key] = val;\n    });\n\n    elems.forEach((el) => {\n      const elem = document.getElementById(el.id);\n      if (el.type === \"block\") {\n        formBody[el.id] = elem.textContent;\n      } else if (el.type === \"input\") {\n        formBody[el.id] = elem.value;\n      }\n    });\n\n    sendData(formBody)\n      .then(() => {\n        statusBlock.textContent = successText;\n        formElems.forEach((input) => {\n          input.value = \"\";\n        });\n      })\n      .catch(() => {\n        statusBlock.textContent = errorText;\n      });\n  };\n\n  if (!form) {\n    throw new Error(`Форма с id \"${formId}\" не найдена`);\n  }\n\n  form.addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n\n    submitForm();\n  });\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (sendForm);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/sendForm.js?\n}");

/***/ },

/***/ "./src/modules/slider.js"
/*!*******************************!*\
  !*** ./src/modules/slider.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst slideInterval = 2000;\nconst initialSlideDelay = 1500;\n\nconst slider = () => {\n  const sliderBlock = document.querySelector(\".portfolio-content\");\n  const slides = document.querySelectorAll(\".portfolio-item\");\n  const dotsBlock = document.querySelector(\".portfolio-dots\");\n\n  dotsBlock.innerHTML = \"\";\n  slides.forEach((slide, index) => {\n    const dot = document.createElement(\"li\");\n    dot.classList.add(\"dot\");\n    if (index === 0) {\n      dot.classList.add(\"dot-active\");\n    }\n    dotsBlock.append(dot);\n  });\n\n  const dots = dotsBlock.querySelectorAll(\".dot\");\n\n  let currentSlide = 0;\n  let interval;\n\n  const prevSlide = (els, idx, str) => {\n    els[idx].classList.remove(str);\n  };\n  const nextSlide = (els, idx, str) => {\n    els[idx].classList.add(str);\n  };\n\n  const autoSlide = () => {\n    prevSlide(slides, currentSlide, \"portfolio-item-active\");\n    prevSlide(dots, currentSlide, \"dot-active\");\n    currentSlide++;\n    if (currentSlide >= slides.length) {\n      currentSlide = 0;\n    }\n    nextSlide(slides, currentSlide, \"portfolio-item-active\");\n    nextSlide(dots, currentSlide, \"dot-active\");\n  };\n  const startSlide = (delay = initialSlideDelay) => {\n    interval = setInterval(autoSlide, delay);\n  };\n  const stopSlide = () => {\n    clearInterval(interval);\n  };\n\n  sliderBlock.addEventListener(\"click\", (e) => {\n    e.preventDefault();\n    if (!e.target.matches(\".portfolio-btn, .dot\")) {\n      return;\n    }\n\n    prevSlide(slides, currentSlide, \"portfolio-item-active\");\n    prevSlide(dots, currentSlide, \"dot-active\");\n    if (e.target.matches(\"#arrow-right\")) {\n      currentSlide++;\n    } else if (e.target.matches(\"#arrow-left\")) {\n      currentSlide--;\n    } else if (e.target.classList.contains(\"dot\")) {\n      //   currentSlide = Array.from(dots).indexOf(e.target);\n      dots.forEach((dot, index) => {\n        if (e.target === dot) {\n          currentSlide = index;\n        }\n      });\n    }\n    if (currentSlide >= slides.length) {\n      currentSlide = 0;\n    }\n    if (currentSlide < 0) {\n      currentSlide = slides.length - 1;\n    }\n    nextSlide(slides, currentSlide, \"portfolio-item-active\");\n    nextSlide(dots, currentSlide, \"dot-active\");\n  });\n\n  sliderBlock.addEventListener(\n    \"mouseenter\",\n    (e) => {\n      if (e.target.matches(\".portfolio-btn, .dot\")) {\n        stopSlide();\n      }\n    },\n    true,\n  );\n  sliderBlock.addEventListener(\n    \"mouseleave\",\n    (e) => {\n      if (e.target.matches(\".portfolio-btn, .dot\")) {\n        startSlide(slideInterval);\n      }\n    },\n    true,\n  );\n\n  startSlide(slideInterval);\n};\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (slider);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/slider.js?\n}");

/***/ },

/***/ "./src/modules/tabs.js"
/*!*****************************!*\
  !*** ./src/modules/tabs.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst tabs = () => {\n  const tabpanel = document.querySelector(\".service-header\");\n  const tabs = document.querySelectorAll(\".service-header-tab\");\n  const tabContent = document.querySelectorAll(\".service-tab\");\n\n  tabpanel.addEventListener(\"click\", (e) => {\n    if (e.target.closest(\".service-header-tab\")) {\n      const tabBts = e.target.closest(\".service-header-tab\");\n      tabs.forEach((tab, i) => {\n        if (tab === tabBts) {\n          tab.classList.add(\"active\");\n          tabContent[i].classList.remove(\"d-none\");\n        } else {\n          tab.classList.remove(\"active\");\n          tabContent[i].classList.add(\"d-none\");\n        }\n      });\n    }\n  });\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (tabs);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/tabs.js?\n}");

/***/ },

/***/ "./src/modules/timer.js"
/*!******************************!*\
  !*** ./src/modules/timer.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst timer = (deadline) => {\n  const timeHours = document.getElementById(\"timer-hours\");\n  const timeMinutes = document.getElementById(\"timer-minutes\");\n  const timeSeconds = document.getElementById(\"timer-seconds\");\n  let timerId;\n\n  const getTimeRemaining = () => {\n    const dateNow = new Date().getTime();\n    const dateStop = new Date(deadline).getTime();\n    const timeRemaining = Math.max(0, (dateStop - dateNow) / 1000);\n\n    const seconds = Math.floor(timeRemaining % 60);\n    const minutes = Math.floor((timeRemaining / 60) % 60);\n    const hours = Math.floor(timeRemaining / 3600);\n\n    return { timeRemaining, hours, minutes, seconds };\n  };\n\n  const updateClock = () => {\n    const { timeRemaining, hours, minutes, seconds } = getTimeRemaining();\n\n    // console.log(\"updateClock tick\");\n\n    if (timeRemaining <= 0) {\n      timeHours.textContent = \"00\";\n      timeMinutes.textContent = \"00\";\n      timeSeconds.textContent = \"00\";\n      if (timerId !== undefined) {\n        clearInterval(timerId);\n      }\n      return false;\n    }\n\n    timeHours.textContent = String(hours).padStart(2, \"0\");\n    timeMinutes.textContent = String(minutes).padStart(2, \"0\");\n    timeSeconds.textContent = String(seconds).padStart(2, \"0\");\n    return true;\n  };\n\n  if (updateClock()) {\n    timerId = setInterval(updateClock, 1000);\n  }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (timer);\n\n\n//# sourceURL=webpack://3D-glo-academy/./src/modules/timer.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;