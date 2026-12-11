const intro = document.getElementById("intro");
const journeyButton = document.getElementById("journeyButton");
const journeyKicker = document.getElementById("journeyKicker");
const journeyTitle = document.getElementById("journeyTitle");
const journeyCopy = document.getElementById("journeyCopy");
const journeyProgress = document.getElementById("journeyProgress");
const card = document.getElementById("card");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const celebration = document.getElementById("celebration");
const closeButton = document.getElementById("closeButton");
const heartsContainer = document.querySelector(".hearts");
const starsContainer = document.getElementById("stars");
const musicControl = document.getElementById("musicControl");
const backgroundMusic = document.getElementById("backgroundMusic");
const volumePanel = document.getElementById("volumePanel");
const volumeToggle = document.getElementById("volumeToggle");
const volumeSlider = document.getElementById("volumeSlider");
const collapseIcon = document.getElementById("collapseIcon");

backgroundMusic.volume = Number(volumeSlider.value) / 100;

volumeSlider.addEventListener("input", () => {
  backgroundMusic.volume = Number(volumeSlider.value) / 100;
});

volumeToggle.addEventListener("click", () => {
  musicControl.classList.toggle("minimized");
  volumePanel.classList.toggle("hidden");
  collapseIcon.textContent = musicControl.classList.contains("minimized") ? "+" : "−";
});

collapseIcon.addEventListener("click", (event) => {
  event.stopPropagation();
  volumeToggle.click();
});

for (let i = 0; i < 90; i += 1) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty("--duration", `${1.5 + Math.random() * 3}s`);
  star.style.animationDelay = `${Math.random() * 3}s`;
  starsContainer.appendChild(star);
}

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${16 + Math.random() * 34}px`;
  heart.style.animationDuration = `${5 + Math.random() * 6}s`;
  heartsContainer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

setInterval(createHeart, 700);

function updateMusicButton(isPlaying) {
  musicControl.classList.toggle("playing", isPlaying);
  musicControl.querySelector(".music-text small").textContent = isPlaying ? "Đang phát" : "Nhạc nền";
  musicControl.setAttribute("aria-label", isPlaying ? "Tạm dừng nhạc" : "Phát nhạc");
}

async function playMusic() {
  try {
    await backgroundMusic.play();
    updateMusicButton(true);
  } catch (error) {
    updateMusicButton(false);
  }
}

function toggleMusic() {
  if (backgroundMusic.paused) playMusic();
  else {
    backgroundMusic.pause();
    updateMusicButton(false);
  }
}

let journeyStep = 0;

const journeyStages = [
  {
    kicker: "Chặng 1 · Khoảnh khắc",
    title: "Mỗi lần em cười<br><span>là một vì sao mới</span>",
    copy: "Anh đã đi ngang qua thế giới này rất lâu, để rồi tìm thấy em.",
    button: "Tiếp tục hành trình"
  },
  {
    kicker: "Chặng 2 · Điều anh giữ kín",
    title: "Em là điều tuyệt nhất<br><span>gần anh nhất bây giờ</span>",
    copy: "Nhấn tiếp tục để mở lời muốn nói suốt thời gian qua.",
    button: "Xem điều bất ngờ"
  }
];

function animateJourneyStage() {
  intro.classList.remove("stage-change");
  void intro.offsetWidth;
  intro.classList.add("stage-change");

  const progressSteps = journeyProgress.querySelectorAll("span");
  progressSteps.forEach((step, index) => {
    step.classList.toggle("active", index <= journeyStep);
  });
}

journeyButton.addEventListener("click", () => {
  if (journeyStep < journeyStages.length) {
    const stage = journeyStages[journeyStep];
    journeyKicker.textContent = stage.kicker;
    journeyTitle.innerHTML = stage.title;
    journeyCopy.textContent = stage.copy;
    journeyButton.querySelector("span").textContent = stage.button;
    journeyStep += 1;
    animateJourneyStage();
    playMusic();
    for (let i = 0; i < 8; i += 1) setTimeout(createHeart, i * 70);
    return;
  }

  journeyKicker.textContent = "Chặng 3 · Lá thư";
  journeyTitle.innerHTML = "Hành trình đã dẫn anh<br><span>đến đúng em</span>";
  journeyCopy.textContent = "Giờ anh có một câu hỏi rất quan trọng...";
  journeyButton.querySelector("span").textContent = "Mở lá thư";
  journeyStep += 1;
  animateJourneyStage();

  setTimeout(() => {
    intro.classList.add("open");
    setTimeout(() => card.classList.add("show"), 430);
    setTimeout(() => {
      musicControl.classList.add("show");
      volumePanel.classList.add("show");
    }, 700);
  }, 700);

  for (let i = 0; i < 20; i += 1) setTimeout(createHeart, i * 55);
});

musicControl.addEventListener("click", () => {
  if (musicControl.classList.contains("minimized")) {
    musicControl.classList.remove("minimized");
    volumePanel.classList.remove("hidden");
    collapseIcon.textContent = "−";
    return;
  }
  toggleMusic();
});

backgroundMusic.addEventListener("error", () => {
  musicControl.querySelector(".music-text small").textContent = "Không tìm thấy file nhạc";
  updateMusicButton(false);
});

function moveNoButton() {
  const cardRect = card.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();
  const padding = 14;
  const maxX = cardRect.width - buttonRect.width - padding * 2;
  const maxY = cardRect.height - buttonRect.height - padding * 2;

  noButton.style.position = "fixed";
  noButton.style.left = `${cardRect.left + padding + Math.random() * Math.max(0, maxX)}px`;
  noButton.style.top = `${cardRect.top + padding + Math.random() * Math.max(0, maxY)}px`;
  noButton.style.transform = `rotate(${Math.round(Math.random() * 20 - 10)}deg)`;
}

noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});

function launchConfetti() {
  const colors = ["#e91e63", "#ff9ab5", "#e6c078", "#fff4d6", "#b91f50", "#ffffff"];
  for (let i = 0; i < 140; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.65 ? "50%" : "2px";
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 300 - 150)}px`);
    piece.style.animationDuration = `${2.8 + Math.random() * 3.2}s`;
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

yesButton.addEventListener("click", () => {
  celebration.classList.add("show");
  launchConfetti();
  for (let i = 0; i < 50; i += 1) setTimeout(createHeart, i * 45);
});

closeButton.addEventListener("click", () => {
  celebration.classList.remove("show");
});
