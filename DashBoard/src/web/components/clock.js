const time = document.getElementById("time");
const clockUnits = document.querySelector(".units");
const detailedTime = document.querySelector(".detailed-time");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const hours = document.getElementById("hours");
const date = document.getElementById("date");
//
// ---  time set into the nav
let daysName = ["Mon", "Tue", "Wed", "thirs", "Fri", "Sat", "Sun"];
setInterval(() => {
  let nowTime = new Date();
  date.innerHTML = `${nowTime.getDate()}|${nowTime.getMonth()}|${nowTime.getFullYear()}|${
    daysName[nowTime.getDay()]
  }`;
  time.innerHTML = `<p>${nowTime.getHours()}:${nowTime.getMinutes()}:${nowTime.getSeconds()}</p>`;
  minutes.style.rotate = nowTime.getMinutes() * 6 - 90 + "deg";
  seconds.style.rotate = nowTime.getSeconds() * 6 - 90 + "deg";
  hours.style.rotate = nowTime.getHours() * 30 - 90 + "deg";
}, 1000);

// timeDash
// static time prperties ------
let htmlRots = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
clockUnits.innerHTML = htmlRots
  .map((item) => `<div class="unit" style="--unit-rotate:${item}deg;"></div>`)
  .join("");
const setClockPosition = () => {
  detailedTime.style.right =
    window.innerWidth / 2 - detailedTime.clientWidth / 2 + "px";
};
window.addEventListener("resize", setClockPosition);
setClockPosition();
time.addEventListener("click", () => {
  detailedTime.classList.toggle("detailed-time-shown");
});
