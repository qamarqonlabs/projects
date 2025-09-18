const calculator = document.getElementById("calculator");
const calculatorToggler = document.getElementById("calculator-toggler");
const calcButtons = document.getElementById("calc-buttons");
const calculatorScreen = document.getElementById("calculator-screen");
const history = document.getElementById("history");
// calculator Widget
calculatorToggler.addEventListener("click", () => {
  calculator.classList.toggle("calculator-shown");
});
// --add Buttons to calculator
const calcButtonsArray = [
  ["❌", "❌"],
  ["C", "C"],
  ["CE", "CE"],
  ["=", "="],
  ["1", "1"],
  ["2", "2"],
  ["3", "3"],
  ["+", "+"],
  ["4", "4"],
  ["5", "5"],
  ["6", "6"],
  ["-", "-"],
  ["7", "7"],
  ["8", "8"],
  ["9", "9"],
  ["X", "*"],
  ["&Sqrt;", "Math.sqrt("],
  ["0", "0"],
  ["^", "**"],
  ["/", "/"],
  ["(", "("],
  [")", ")"],
  ["&pi;", "Math.PI("],
  [".", "."],
  ["log(", "Math.log("],
  ["round(", "Math.round("],
  ["sin(", "Math.sin("],
  ["cos(", "Math.cos("],
  ["tan(", "Math.tan("],
  ["sin^-1(", "Math.asin("],
  ["cos^-1(", "Math.acos("],
  ["tan^-1(", "Math.atan("],
];
Math.asin;
const sm_addCalcButtons = () => {
  calcButtons.innerHTML = calcButtonsArray
    .map(
      (btn) => `<button onclick="sm_addMark('${btn[1]}')">${btn[0]}</button>`
    )
    .join("");
};
sm_addCalcButtons();
window.sm_addMark = (mark) => {
  if (mark == "❌") {
    sm_removeLastChar();
  } else if (mark === "C") {
    sm_C();
  } else if (mark === "CE") {
    sm_CE();
  } else if (mark === "=") {
    sm_calculate();
  } else {
    const start = calculatorScreen.selectionStart;
    const end = calculatorScreen.selectionEnd;
    calculatorScreen.setRangeText(mark, start, end, "end");
    calculatorScreen.focus();
  }
};
const sm_C = () => {
  calculatorScreen.value = "";
};
const sm_CE = () => {
  calculatorScreen.value = "";
  history.innerHTML = "";
};
const sm_removeLastChar = () => {
  let startInd = calculatorScreen.selectionStart;
  let endInd = calculatorScreen.selectionEnd;
  let temp = calculatorScreen.value.split("");
  console.log(startInd, endInd);
  if (startInd === endInd) {
    temp.splice(startInd - 1, 1);
  } else {
    temp.splice(startInd, endInd - startInd);
  }
  temp = temp.join("");
  calculatorScreen.value = temp;
  calculatorScreen.focus();
};
const sm_calculate = () => {
  try {
    let temp = calculatorScreen.value;
    calculatorScreen.value = eval(calculatorScreen.value);
    sm_addToHistory(temp);
    calculatorScreen.focus();
  } catch (error) {
    window.alert("error: enter a valid expression:", error);
  }
};
// history answers here
const sm_addToHistory = (item) => {
  history.innerHTML += `<div class="history-item" onclick="sm_insertHistoryItem('${item}')">${item}</div>`;
};
window.sm_insertHistoryItem = (item) => {
  let startInd = calculatorScreen.selectionStart;
  let endInd = calculatorScreen.selectionEnd;
  calculatorScreen.setRangeText(item, startInd, endInd, "end");
  calculatorScreen.setSelectionRange(startInd - 1, startInd - 1);
};
