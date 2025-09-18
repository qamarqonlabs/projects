const loader = document.querySelector(".loader");
let speed = 2;
for (let i = 0; i < 20; i++) {
  const div = document.createElement("div");
  div.classList.add("unit");
  div.setAttribute("data-orintation", `${0.1 * i * 360}deg`);
  div.style = `
    width: 2px;
    border-radius: 10px;
    height: 125px;
    background: ${
      i % 2 === 0
        ? "linear-gradient(transparent, orange, red, transparent)"
        : "linear-gradient(transparent, skyblue 25%, pink, transparent)"
    };
    transform: rotateX(${0.1 * i * 360}deg);
    `;
  loader.appendChild(div);
}
const play = (previousOrientation) => {
  loader.style.transform = `rotateX(${previousOrientation}deg)`;
  requestAnimationFrame(() => {
    play(previousOrientation + speed);
  });
};
play(speed);
