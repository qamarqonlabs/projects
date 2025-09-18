const audioContenxt = new AudioContext();
const analyser = audioContenxt.createAnalyser();
analyser.fftSize = 1024 * 2;
navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
  const micSource = audioContenxt.createMediaStreamSource(stream);
  micSource.connect(analyser);
});

const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);
const canvas = document.getElementById("visualiser");
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const canvasCtx = canvas.getContext("2d");
console.log(canvasCtx);
const drawBars = () => {
  canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < bufferLength; i++) {
    const barHeight = dataArray[i];
    canvasCtx.fillStyle = `rgb(${barHeight},${10000 / barHeight},${
      10000 / barHeight
    })`;
    canvasCtx.style = `rgb(${barHeight + 100},50,50)`;
    canvasCtx.fillRect(i * 3, canvas.height / 2 - barHeight / 2, 2, barHeight);
  }
};
function animate() {
  requestAnimationFrame(animate);
  analyser.getByteFrequencyData(dataArray);
  drawBars();
}
animate();
