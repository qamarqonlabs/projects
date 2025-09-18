// Creating Boxes into the .game-box
const gameBox = document.querySelector(".game-box");
gameBox.innerHTML = `<div class="box"></div>`.repeat(9);
// creating box classes functionality
let redScores = 0;
let blueScores = 0;
let _try = true;
const setPlayer = () => {
  const time = document.querySelector(".time");
  time.innerHTML = _try
    ? "<h1>Red Time</h1><button onclick='restart()' class='restart-btn'>🔁</button><button onclick='restart(true)' class='restart-btn'>➡️</button>"
    : "<h1>Blue Time</h1><button onclick='restart()' class='restart-btn'>🔁</button><button onclick='restart(true)' class='restart-btn'>➡️</button>";
  document.querySelector("body").style.backgroundPosition = _try
    ? "0% 0"
    : "100% 0%";
  time.style.background = _try
    ? "radial-gradient(purple, red)"
    : "radial-gradient(purple, blue)";
};
setPlayer();
const boxes = document.querySelectorAll(".box");
boxes.forEach((box) => {
  box.addEventListener("click", (e) => {
    addClass(e.currentTarget);
  });
});
const addClass = (element) => {
  if (
    element.classList.value.includes("blue") ||
    element.classList.value.includes("red")
  ) {
    return;
  } else {
    element.classList.add(_try ? "red" : "blue");
    _try = !_try;
    setPlayer();
    mapElements();
    checkWinner();
  }
};
// mapping Classes into an Array
let mappedEls = [];
const mapElements = () => {
  mappedEls = [];
  boxes.forEach((box) => {
    mappedEls.push(box.classList[1]);
  });
};
// Check for Winner in the MapElements Array
const checkWinner = () => {
  if (
    (mappedEls[0] === "red" &&
      mappedEls[1] === "red" &&
      mappedEls[2] === "red") ||
    (mappedEls[3] === "red" &&
      mappedEls[4] === "red" &&
      mappedEls[5] === "red") ||
    (mappedEls[6] === "red" &&
      mappedEls[7] === "red" &&
      mappedEls[8] === "red") ||
    (mappedEls[0] === "red" &&
      mappedEls[3] === "red" &&
      mappedEls[6] === "red") ||
    (mappedEls[1] === "red" &&
      mappedEls[4] === "red" &&
      mappedEls[7] === "red") ||
    (mappedEls[2] === "red" &&
      mappedEls[5] === "red" &&
      mappedEls[8] === "red") ||
    (mappedEls[0] === "red" &&
      mappedEls[4] === "red" &&
      mappedEls[8] === "red") ||
    (mappedEls[2] === "red" && mappedEls[4] === "red" && mappedEls[6] === "red")
  ) {
    announceWinner("Red Won", "red");
    redScores++;
    document.querySelector(".red-scores").innerText = redScores;
  } else if (
    (mappedEls[0] === "blue" &&
      mappedEls[1] === "blue" &&
      mappedEls[2] === "blue") ||
    (mappedEls[3] === "blue" &&
      mappedEls[4] === "blue" &&
      mappedEls[5] === "blue") ||
    (mappedEls[6] === "blue" &&
      mappedEls[7] === "blue" &&
      mappedEls[8] === "blue") ||
    (mappedEls[0] === "blue" &&
      mappedEls[3] === "blue" &&
      mappedEls[6] === "blue") ||
    (mappedEls[1] === "blue" &&
      mappedEls[4] === "blue" &&
      mappedEls[7] === "blue") ||
    (mappedEls[2] === "blue" &&
      mappedEls[5] === "blue" &&
      mappedEls[8] === "blue") ||
    (mappedEls[0] === "blue" &&
      mappedEls[4] === "blue" &&
      mappedEls[8] === "blue") ||
    (mappedEls[2] === "blue" &&
      mappedEls[4] === "blue" &&
      mappedEls[6] === "blue")
  ) {
    announceWinner("Blue Won", "blue");
    blueScores++;
    document.querySelector(".blue-scores").innerText = blueScores;
  } else if (!mappedEls.includes(undefined)) {
    announceWinner("Tied", "green");
  }
};
// annnouncing winner and resetting the values
const body = document.querySelector("body");
const announceWinner = (string, color) => {
  console.log(string);
  const div = document.createElement("div");
  div.classList.add("win-window");
  div.innerHTML = `
  <div class="win-window-center">
    <h2 style="background: ${color}; color: white;">${string}</h2>
    <button onclick="restart(true)" style="background: ${color}; cursor: pointer;">🔁Start over</button>
    <button onclick="restart(false)" style="background: ${color}; cursor: pointer;">➡️Keep Scores</button>
    </div>`;
  body.appendChild(div);
};
// restarting the game workflow
const restart = (restart) => {
  mappedEls = [];
  if (restart) {
    redScores = 0;
    blueScores = 0;
    document.querySelector(".blue-scores").innerText = blueScores;
    document.querySelector(".red-scores").innerText = redScores;
  }
  boxes.forEach((box) => {
    box.classList = "box";
  });
  document
    .querySelector("body")
    .removeChild(document.querySelector(".win-window"));
};
