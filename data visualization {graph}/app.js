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
const gardient = ctx.createLinearGradient(0, 0, 0, 1200);
gardient.addColorStop(0, "red");
gardient.addColorStop(1, "green");
canvas.width = 1200;
canvas.height = 800;
const zoomerX = document.querySelector("#zoom-x");
const zoomerY = document.querySelector("#zoom-y");
const visualise = () => {
  const zoomX = parseFloat(zoomerX.value) / 10;
  const zoomY = parseFloat(zoomerY.value) / 10;
  refinedData = refineData(dataInput.value);
  drawDots(zoomX, zoomY);
};
const drawDots = (zoomX, zoomY, animationTimePerc = 0) => {
  if (animationTimePerc < 100) {
    requestAnimationFrame(() => {
      drawDots(zoomX, zoomY, animationTimePerc + 10);
    });
  }
  console.log(animationTimePerc);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.moveTo(40, canvas.height);
  for (let i = 0; i < refinedData.length - 1; i++) {
    ctx.lineTo(
      40 + zoomX * i,
      canvas.height - zoomY * refinedData[i] * (animationTimePerc / 100)
    );
  }
  ctx.lineTo((refinedData.length - 2) * zoomX + 40, canvas.height);
  ctx.closePath();
  ctx.fillStyle = gardient;
  ctx.lineJoin = "square";
  ctx.strokeStyle = "blue";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fill();
  drawRuler();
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
  for (let i = 0; i < 120; i++) {
    ctx.fillRect(i * 10, 0, 1, i % 5 === 0 ? 35 : 20);
  }
};
// guide line code
const xLine = document.querySelector(".x-line");
const yLine = document.querySelector(".y-line");
document.querySelector("body").addEventListener("mousemove", (e) => {
  xLine.style.top = e.clientY + "px";
  yLine.style.left = e.clientX + "px";
});
