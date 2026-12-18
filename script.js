const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number-button");
const clearButton = document.getElementById("clear");
const addButton = document.getElementById("add");
const equalsButton = document.getElementById("equals");
const subtractButton = document.getElementById("subtract");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");

let firstNumber = "";
let operator = "";

numberButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    display.value += button.textContent;
  });
});

clearButton.addEventListener("click", function () {
    display.value = "";
    firstNumber = "";
    operator = "";
});

addButton.addEventListener("click", function () {
  firstNumber = display.value;
  operator = "+";
  display.value = "";
});

subtractButton.addEventListener("click", function () {
  firstNumber = display.value;
  operator = "-";
  display.value = "";
});

multiplyButton.addEventListener("click", function () {
  firstNumber = display.value;
  operator = "*";
  display.value = "";
});

divideButton.addEventListener("click", function () {
  firstNumber = display.value;
  operator = "/";
  display.value = "";
});

equalsButton.addEventListener("click", function () {
  if (operator === "+") {
    const result = Number(firstNumber) + Number(display.value);
    display.value = result;
  } else if (operator === "-") {
    const result = Number(firstNumber) - Number(display.value);
    display.value = result;
  }
  else if (operator === "*") {
  const result = Number(firstNumber) * Number(display.value);
  display.value = result;
  }
  else if (operator === "/") {
  if (Number(display.value) === 0) {
    display.value = "It's indeterminate";
  } else {
    const result = Number(firstNumber) / Number(display.value);
    display.value = result;
  }
  }
});