/*
  Birthday Mystery Game
  ----------------------
  فقط بخش CHALLENGES را با سؤال‌ها و منطق واقعی بازی خودت جایگزین کن.
*/

const CHALLENGES = [
  {
    title: "مرحله اول",
    icon: "🧩",
    question: "اینجا سؤال یا معمای مرحله اولت قرار می‌گیرد.",
    description: "متن توضیح مرحله را اینجا بنویس.",
    type: "options",
    options: ["گزینه اول", "گزینه دوم", "گزینه سوم"],
    answer: 1,
    wrongMessage: "😂 نه! این یکی نبود. دوباره فکر کن."
  },
  {
    title: "مرحله دوم",
    icon: "🔐",
    question: "معمای مرحله دوم را اینجا قرار بده.",
    description: "می‌توانی برای هر مرحله متن، تصویر یا راهنما اضافه کنی.",
    type: "text",
    answer: "جواب",
    wrongMessage: "👀 نزدیک بودی، ولی نه!"
  },
  {
    title: "مرحله سوم",
    icon: "🕵🏻‍♀️",
    question: "معمای تصویری مرحله سوم.",
    description: "برای معمای تصویری می‌توانی یک img داخل answerArea بسازی.",
    type: "options",
    options: ["A", "B", "C", "D"],
    answer: 2,
    wrongMessage: "😂 مغزت هنوز روشن نشده، دوباره تلاش کن."
  },
  {
    title: "مرحله چهارم",
    icon: "💰",
    question: "مرحله پولی اینجا قرار می‌گیرد.",
    description: "منطق انتخاب‌های +10,000 / +45,000 / +150,000 را اینجا می‌توانی پیاده کنی.",
    type: "options",
    options: ["+10,000", "+45,000", "+150,000"],
    answer: 2,
    wrongMessage: "💀 این پیشنهاد نبود!"
  },
  {
    title: "مرحله پنجم",
    icon: "🧠",
    question: "معمای مرحله پنجم.",
    description: "سؤال واقعی چالش خودت را جایگزین کن.",
    type: "text",
    answer: "جواب",
    wrongMessage: "😂 یه کم بیشتر فکر کن."
  },
  {
    title: "مرحله ششم",
    icon: "👀",
    question: "مرحله ششم؛ قبل از پایان.",
    description: "اینجا یکی از شوخی‌ها یا معماهای اصلی را قرار بده.",
    type: "options",
    options: ["نه", "شاید", "قطعاً"],
    answer: 2,
    wrongMessage: "اوووپس 😭 دوباره!"
  },
  {
    title: "مرحله آخر",
    icon: "❤️",
    question: "آخرین معما... آماده‌ای؟",
    description: "با جواب درست، صفحه احساسی نهایی باز می‌شود.",
    type: "text",
    answer: "تولدت مبارک",
    wrongMessage: "❤️ هنوز تموم نشده؛ جواب نهایی رو پیدا کن."
  }
];

let current = 0;

const $ = (id) => document.getElementById(id);
const screens = {
  start: $("startScreen"),
  game: $("gameScreen"),
  final: $("finalScreen")
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function renderChallenge() {
  const c = CHALLENGES[current];
  $("stageTitle").textContent = c.title;
  $("stageCounter").textContent = `${String(current + 1).padStart(2, "0")} / ${String(CHALLENGES.length).padStart(2, "0")}`;
  $("progressValue").style.width = `${((current + 1) / CHALLENGES.length) * 100}%`;
  $("challengeIcon").textContent = c.icon;
  $("question").textContent = c.question;
  $("description").textContent = c.description;
  $("feedback").textContent = "";

  const area = $("answerArea");
  area.innerHTML = "";

  if (c.type === "options") {
    const grid = document.createElement("div");
    grid.className = "answer-grid";
    c.options.forEach((option, index) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.textContent = option;
      btn.dataset.index = index;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".option").forEach(x => x.removeAttribute("data-selected"));
        btn.setAttribute("data-selected", "true");
        area.dataset.answer = index;
      });
      grid.appendChild(btn);
    });
    area.appendChild(grid);
  } else {
    const input = document.createElement("input");
    input.className = "text-input";
    input.id = "textAnswer";
    input.placeholder = "جوابت رو اینجا بنویس...";
    input.autocomplete = "off";
    area.appendChild(input);
  }
}

function normalize(v) {
  return String(v).trim().replace(/\s+/g, " ").toLowerCase();
}

function checkAnswer() {
  const c = CHALLENGES[current];
  let correct = false;

  if (c.type === "options") {
    correct = Number($("answerArea").dataset.answer) === c.answer;
  } else {
    const input = $("textAnswer");
    correct = input && normalize(input.value) === normalize(c.answer);
  }

  if (!correct) {
    $("feedback").textContent = c.wrongMessage;
    $("dialogText").textContent = c.wrongMessage;
    $("dialog").classList.add("open");
    return;
  }

  if (current < CHALLENGES.length - 1) {
    current++;
    renderChallenge();
  } else {
    showFinale();
  }
}

function showFinale() {
  showScreen("final");
  launchConfetti();
  setTimeout(() => launchConfetti(), 900);
}

$("startBtn").addEventListener("click", () => {
  showScreen("game");
  renderChallenge();
  const music = $("bgMusic");
  music.play().catch(() => {});
});

$("submitBtn").addEventListener("click", checkAnswer);

$("dialogClose").addEventListener("click", () => {
  $("dialog").classList.remove("open");
});

$("dialog").addEventListener("click", (e) => {
  if (e.target === $("dialog")) $("dialog").classList.remove("open");
});

$("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  $("themeToggle").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

$("musicToggle").addEventListener("click", () => {
  const music = $("bgMusic");
  if (music.paused) {
    music.play().catch(() => {});
    $("musicToggle").textContent = "♫";
  } else {
    music.pause();
    $("musicToggle").textContent = "×";
  }
});

function launchConfetti() {
  const pieces = 70;
  for (let i = 0; i < pieces; i++) {
    const el = document.createElement("i");
    el.textContent = Math.random() > .5 ? "✦" : "♥";
    el.style.position = "fixed";
    el.style.left = `${Math.random() * 100}vw`;
    el.style.top = "-20px";
    el.style.zIndex = "30";
    el.style.pointerEvents = "none";
    el.style.fontSize = `${10 + Math.random() * 14}px`;
    el.style.opacity = ".9";
    document.body.appendChild(el);

    const duration = 1600 + Math.random() * 1700;
    el.animate(
      [
        { transform: "translateY(0) rotate(0deg)", opacity: 0 },
        { transform: `translateY(20vh) rotate(120deg)`, opacity: 1, offset: .15 },
        { transform: `translate(${(Math.random()-.5)*25}vw, 110vh) rotate(600deg)`, opacity: 0 }
      ],
      { duration, easing: "cubic-bezier(.2,.7,.3,1)" }
    ).onfinish = () => el.remove();
  }
}
