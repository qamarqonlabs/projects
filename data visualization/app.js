// setting up inputs and and getting data in real time
const dataInput = document.getElementById("data");
let refinedData;
const button = document.querySelector("button");
button.addEventListener("click", (e) => {
  visualise();
});
// funcs of data parsing
const refineData = (data) => {
  const regEx = /^([0-9, ]+$)/g;
  if (!regEx.test(data)) {
    window.alert("please refine the data first only 0-9 and ',' are allowed.");
    console.log(regEx.test(data));
  } else {
    data = data.split(",").map((el) => parseInt(el));
    return data;
  }
};
// setting up visualiser
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
canvas.width = 1200;
canvas.height = 800;
const zoomerX = document.querySelector("#zoom-x");
const zoomerY = document.querySelector("#zoom-y");
let zoomX;
let zoomY;
const visualise = () => {
  zoomX = parseFloat(zoomerX.value) / 10;
  zoomY = parseFloat(zoomerY.value) / 10;
  refinedData = refineData(dataInput.value);
  console.log(refinedData);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawRuler();
  ctx.fillStyle = "red";
  for (let i = 0; i < refinedData.length; i++) {
    drawBar(zoomX, zoomY, i);
  }
};
const drawBar = (zoomX, zoomY, height, initialHeight = 0) => {
  if (initialHeight <= refinedData[height]) {
    requestAnimationFrame(() => {
      drawBar(zoomX, zoomY, height, initialHeight + refinedData[height] / 10);
    });
  } else {
    return;
  }
  ctx.fillStyle = `rgb(${refinedData[height] / 10}0,0)`;
  ctx.fillRect(
    zoomX * height + 40,
    canvas.height - (initialHeight * zoomY) / 10,
    zoomX - 5,
    (initialHeight * zoomY) / 10
  );
};
zoomerX.addEventListener("change", () => {
  visualise();
});
zoomerY.addEventListener("change", () => {
  visualise();
});
const drawRuler = () => {
  ctx.fillStyle = "white";
  for (let i = 0; i < 80; i++) {
    ctx.fillRect(0, i * 10, i % 5 === 0 ? 35 : 20, 1);
  }
};
const xLine = document.querySelector(".x-line");
const yLine = document.querySelector(".y-line");
document.querySelector("body").addEventListener("mousemove", (e) => {
  xLine.style.top = e.clientY + "px";
  yLine.style.left = e.clientX + "px";
});
