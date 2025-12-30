const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const finalScreen = document.getElementById("finalScreen");
const countdownEl = document.getElementById("countdown");
const bgMusic = document.getElementById("bgMusic");
const password = document.getElementById("password");

/* Login */
function goNext() {
  if (password.value === "112005") {
    page1.classList.add("hidden");
    page2.classList.remove("hidden");
    bgMusic.volume = 0.4;
    bgMusic.play();
    startHearts();
  } else {
    alert("الباسورد غلط 😢");
  }
}

function goNext2() {
  page2.classList.add("hidden");
  page3.classList.remove("hidden");
}

/* Finish */
function finish() {
  page3.classList.add("hidden");
  finalScreen.classList.remove("hidden");

  let time = 6;
  countdownEl.textContent = time;

  const timer = setInterval(() => {
    time--;
    countdownEl.textContent = time;

    if (time === 0) {
      clearInterval(timer);
      finalScreen.classList.add("hidden");
      page1.classList.remove("hidden");
      bgMusic.pause();
      bgMusic.currentTime = 0;
      password.value = "";
    }
  }, 1000);
}

/* Hearts */
function startHearts() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (10 + Math.random() * 6) + "s";
    document.querySelector(".hearts-container").appendChild(heart);
    setTimeout(() => heart.remove(), 16000);
  }, 600);
}

/* Snow */
for (let i = 0; i < 40; i++) {
  const snow = document.createElement("span");
  snow.innerHTML = "❄️";
  snow.style.left = Math.random() * 100 + "vw";
  snow.style.animationDuration = (6 + Math.random() * 6) + "s";
  snow.style.fontSize = (10 + Math.random() * 10) + "px";
  document.querySelector(".snow").appendChild(snow);
}
