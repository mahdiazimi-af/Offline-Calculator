const currentEl = document.querySelector("#current");
const previousEl = document.querySelector("#previous");
let current = "0";
let previous = "";
let operator = null;
let replaceCurrent = false;

function render() {
  currentEl.textContent = current;
  previousEl.textContent = previous;
}

function inputNumber(value) {
  if (replaceCurrent || current === "Error") {
    current = value;
    replaceCurrent = false;
  } else {
    current = current === "0" ? value : current + value;
  }
  render();
}

function decimal() {
  if (replaceCurrent || current === "Error") {
    current = "0.";
    replaceCurrent = false;
  } else if (!current.includes(".")) current += ".";
  render();
}

function clear() {
  current = "0"; previous = ""; operator = null; replaceCurrent = false;
  render();
}

function chooseOperator(nextOperator) {
  if (current === "Error") clear();
  if (operator && !replaceCurrent) calculate();
  previous = current;
  operator = nextOperator;
  replaceCurrent = true;
  render();
}

function calculate() {
  if (!operator || replaceCurrent) return;
  const a = Number(previous);
  const b = Number(current);
  let result;
  switch (operator) {
    case "+": result = a + b; break;
    case "−": result = a - b; break;
    case "×": result = a * b; break;
    case "÷": result = b === 0 ? NaN : a / b; break;
    default: return;
  }
  current = Number.isFinite(result) ? String(Number(result.toPrecision(12))) : "Error";
  previous = "";
  operator = null;
  replaceCurrent = true;
  render();
}

function action(name) {
  switch (name) {
    case "clear": clear(); break;
    case "equals": calculate(); break;
    case "sign": if (current !== "0" && current !== "Error") current = String(-Number(current)); render(); break;
    case "percent": if (current !== "Error") current = String(Number(current) / 100); render(); break;
    case "decimal": decimal(); break;
  }
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.number !== undefined) inputNumber(button.dataset.number);
  else if (button.dataset.operator) chooseOperator(button.dataset.operator);
  else if (button.dataset.action) action(button.dataset.action);
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) inputNumber(event.key);
  else if (event.key === "." || event.key === ",") decimal();
  else if (event.key === "+") chooseOperator("+");
  else if (event.key === "-") chooseOperator("−");
  else if (event.key === "*") chooseOperator("×");
  else if (event.key === "/") { event.preventDefault(); chooseOperator("÷"); }
  else if (event.key === "Enter" || event.key === "=") calculate();
  else if (event.key === "Escape") clear();
  else if (event.key === "%") action("percent");
});
render();
