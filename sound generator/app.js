// audio setup
const audioCtx = new AudioContext();
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 2048;
// oscillators setup
// 1.
const inp1 = document.querySelector("#inp1");
let oscillator1;
inp1.addEventListener("change", (e) => {
  if (e.target.checked) {
    oscillator1 = audioCtx.createOscillator();
    oscillator1.type = "sine";
    oscillator1.frequency.value = 50;
    oscillator1.start();
    oscillator1.connect(audioCtx.destination);
    oscillator1.connect(analyser);
  } else {
    oscillator1.stop();
    oscillator1.disconnect();
  }
});
// change values in real time
const freqInput1 = document.querySelector(".fre-1  #frequency");
const waveInput1 = document.querySelector(".fre-1  #wavetype");
freqInput1.addEventListener("change", (e) => {
  oscillator1.frequency.value = e.target.value;
});
waveInput1.addEventListener("change", (e) => {
  oscillator1.type = e.target.value;
});
// 2.
const inp2 = document.querySelector("#inp2");
let oscillator2;
inp2.addEventListener("change", (e) => {
  if (e.target.checked) {
    oscillator2 = audioCtx.createOscillator();
    oscillator2.type = "sine";
    oscillator2.frequency.value = 50;
    oscillator2.start();
    oscillator2.connect(audioCtx.destination);
    oscillator2.connect(analyser);
  } else {
    oscillator2.stop();
    oscillator2.disconnect();
  }
});
// change values in real time
const freqInput2 = document.querySelector(".fre-2  #frequency");
const waveInput2 = document.querySelector(".fre-2  #wavetype");
freqInput2.addEventListener("change", (e) => {
  oscillator2.frequency.value = e.target.value;
});
waveInput2.addEventListener("change", (e) => {
  oscillator2.type = e.target.value;
});
// 3.
const inp3 = document.querySelector("#inp3");
let oscillator3;
inp3.addEventListener("change", (e) => {
  if (e.target.checked) {
    oscillator3 = audioCtx.createOscillator();
    oscillator3.type = "sine";
    oscillator3.frequency.value = 50;
    oscillator3.start();
    oscillator3.connect(audioCtx.destination);
    oscillator3.connect(analyser);
  } else {
    oscillator3.stop();
    oscillator3.disconnect();
  }
});
// change values in real time
const freqInput3 = document.querySelector(".fre-3  #frequency");
const waveInput3 = document.querySelector(".fre-3  #wavetype");
freqInput3.addEventListener("change", (e) => {
  oscillator3.frequency.value = e.target.value;
});
waveInput3.addEventListener("change", (e) => {
  oscillator3.type = e.target.value;
});
// 4.
const inp4 = document.querySelector("#inp4");
let oscillator4;
inp4.addEventListener("change", (e) => {
  if (e.target.checked) {
    oscillator4 = audioCtx.createOscillator();
    oscillator4.type = "sine";
    oscillator4.frequency.value = 50;
    oscillator4.start();
    oscillator4.connect(audioCtx.destination);
    oscillator4.connect(analyser);
  } else {
    oscillator4.stop();
    oscillator4.disconnect();
  }
});
// change values in real time
const freqInput4 = document.querySelector(".fre-4  #frequency");
const waveInput4 = document.querySelector(".fre-4  #wavetype");
freqInput4.addEventListener("change", (e) => {
  oscillator4.frequency.value = e.target.value;
});
waveInput4.addEventListener("change", (e) => {
  oscillator4.type = e.target.value;
});
// 5
const inp5 = document.querySelector("#inp5");
let oscillator5;
inp5.addEventListener("change", (e) => {
  if (e.target.checked) {
    oscillator5 = audioCtx.createOscillator();
    oscillator5.type = "sine";
    oscillator5.frequency.value = 50;
    oscillator5.start();
    oscillator5.connect(audioCtx.destination);
    oscillator5.connect(analyser);
  } else {
    oscillator5.stop();
    oscillator5.disconnect();
  }
});
// change values in real time
const freqInput5 = document.querySelector(".fre-5  #frequency");
const waveInput5 = document.querySelector(".fre-5  #wavetype");
freqInput5.addEventListener("change", (e) => {
  oscillator5.frequency.value = e.target.value;
});
waveInput5.addEventListener("change", (e) => {
  oscillator5.type = e.target.value;
});
// 6.
const inp6 = document.querySelector("#inp5");
let oscillator6;
inp5.addEventListener("change", (e) => {
  if (e.target.checked) {
    oscillator6 = audioCtx.createOscillator();
    oscillator6.type = "sine";
    oscillator6.frequency.value = 50;
    oscillator6.start();
    oscillator6.connect(audioCtx.destination);
    oscillator6.connect(analyser);
  } else {
    oscillator6.stop();
    oscillator6.disconnect();
  }
});
// change values in real time
const freqInput6 = document.querySelector(".fre-6  #frequency");
const waveInput6 = document.querySelector(".fre-6  #wavetype");
freqInput6.addEventListener("change", (e) => {
  oscillator5.frequency.value = e.target.value;
});
waveInput6.addEventListener("change", (e) => {
  oscillator5.type = e.target.value;
});
// data extrection
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);
analyser.getByteFrequencyData(dataArray);

// canvas Setup
const canvas = document.querySelector("canvas");
const canvasCtx = canvas.getContext("2d");
canvas.width = 600;
canvas.height = 300;
function drawBars() {
  canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < bufferLength; i++) {
    const barHeight = dataArray[i];
    canvasCtx.fillStyle = `rgb(${barHeight + 100},${100 / barHeight},0)`;
    // canvasCtx.style = `rgb(${barHeight + 100}, 0, 0)`;
    canvasCtx.fillRect(i * 2, canvas.height / 2 - barHeight / 2, 1, barHeight);
  }
}
const animate = () => {
  requestAnimationFrame(animate);
  analyser.getByteFrequencyData(dataArray);
  drawBars();
};
animate();
