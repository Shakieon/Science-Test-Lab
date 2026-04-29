const questions = [
  {
    zone: "Sky Lab",
    source: "SC 2016",
    question: "Solar is to sun as lunar is to",
    answers: ["Star", "Moon", "Planet"],
    correct: "Moon",
    explain: "Lunar means related to the moon."
  },
  {
    zone: "Sky Lab",
    source: "SC 2016",
    question: "The ONLY planet with ‘rings’ around it is.",
    answers: ["Mars", "Venus", "Saturn"],
    correct: "Saturn",
    explain: "Saturn has the most visible ring system."
  },
  {
    zone: "Soil Works",
    source: "SC 2016",
    lead: "Question 3 refers to the drawing below which shows gabion baskets.",
    question: "Gabion basket are used along river banks and hillsides to prevent",
    answers: ["Water loss", "Soil erosion", "Plant growth"],
    correct: "Soil erosion",
    diagram: "gabion",
    explain: "Gabion baskets hold soil in place when water moves strongly."
  },
  {
    zone: "Soil Works",
    source: "SC 2016",
    lead: "Question 4 refers to the drawing of three soil samples below. In an experiment, 50 cm3 of water is poured into each soil sample using the filter funnel. The amount of water which drains from each sample is given below.",
    question: "Which soil has the largest air space?",
    answers: ["I", "II", "III"],
    correct: "II",
    diagram: "soilSamples",
    explain: "Large air spaces let more water drain through the soil."
  },
  {
    zone: "Energy Arcade",
    source: "SC 2016",
    question: "Which of the following is a natural source of light?",
    answers: ["Sun", "Candle", "Flashlight"],
    correct: "Sun",
    explain: "The sun gives natural light."
  },
  {
    zone: "Energy Arcade",
    source: "SC 2016",
    question: "Which of the following is an example of a renewable resource?",
    answers: ["Oil", "Gold", "Water"],
    correct: "Water",
    explain: "Water is renewed through the water cycle when it is protected."
  },
  {
    zone: "Water Lab",
    source: "SC 2016",
    lead: "Question 7-8 refer to the drawings below which shows the amount of lather formed when soap solution is added to three samples of water in test tubes.",
    question: "The sample of water in Test Tube II is",
    answers: ["Soft water", "Cold water", "Hard water"],
    correct: "Hard water",
    diagram: "lather",
    explain: "Hard water forms little lather with soap."
  },
  {
    zone: "Water Lab",
    source: "SC 2016",
    lead: "Question 7-8 refer to the drawings below which shows the amount of lather formed when soap solution is added to three samples of water in test tubes.",
    question: "The sample of water in Test Tube III is MOST likely",
    answers: ["Rain water", "Sea water", "Boiled water"],
    correct: "Rain water",
    diagram: "lather",
    explain: "Rain water is usually soft water, so it forms more lather."
  },
  {
    zone: "Eco Boss",
    source: "SC 2016",
    question: "Which of the following is an example of proper garbage disposal?",
    answers: ["Burning old tyres in the backyard", "Throwing plastic bottles in landfills", "Putting vegetables cutting at plant roots"],
    correct: "Putting vegetables cutting at plant roots",
    explain: "Vegetable scraps can become compost for plants."
  },
  {
    zone: "Sky Lab",
    source: "SC 2016",
    lead: "Question 10-11 refer to the diagrams below which show the phrases of the moon.",
    question: "The phase of the moon that is represented in Diagram I is",
    answers: ["Full moon", "New moon", "First quarter"],
    correct: "Full moon",
    diagram: "moonPhases",
    explain: "Diagram I shows the moon fully lit."
  },
  {
    zone: "Sky Lab",
    source: "SC 2016",
    lead: "Question 10-11 refer to the diagrams below which show the phrases of the moon.",
    question: "The phase of the moon shown in Diagram II occurs when",
    answers: ["The entire moon is lit up by the sun", "Half of the moon is lit up by the sun", "The entire moon is NOT lit up by the sun"],
    correct: "Half of the moon is lit up by the sun",
    diagram: "moonPhases",
    explain: "A quarter phase shows half of the moon's visible side lit."
  },
  {
    zone: "Plant Lab",
    source: "SC 2016",
    question: "Which of the following plants is a non- flowering plant?",
    answers: ["Fern", "Rose", "Hibiscus"],
    correct: "Fern",
    explain: "Ferns do not produce flowers."
  },
  {
    zone: "Plant Lab",
    source: "SC 2016",
    question: "A plant that has many woody stems growing from its base is called a",
    answers: ["Tree", "Herb", "Shrub"],
    correct: "Shrub",
    explain: "A shrub has several woody stems growing from near the base."
  },
  {
    zone: "Water Lab",
    source: "SC 2017",
    lead: "Question 7-9 refers to diagram below.",
    question: "What does the above diagram show?",
    answers: ["Cloud cycle.", "Water cycle.", "Energy cycle."],
    correct: "Water cycle.",
    diagram: "waterCycle",
    explain: "The diagram shows water moving between sea, land, clouds and rain."
  },
  {
    zone: "Water Lab",
    source: "SC 2017",
    lead: "Question 7-9 refers to diagram below.",
    question: "What is the name of the process occurring at Y?",
    answers: ["Evaporation", "Precipitation", "Condensation"],
    correct: "Evaporation",
    diagram: "waterCycle",
    explain: "At Y, water is heated and rises as water vapour."
  },
  {
    zone: "Energy Arcade",
    source: "SC 2017",
    lead: "Question 7-9 refers to diagram below.",
    question: "The heat energy needed to drive the process at Z comes from the?",
    answers: ["Sun", "Moon", "Clouds"],
    correct: "Sun",
    diagram: "waterCycle",
    explain: "The sun provides heat energy for the water cycle."
  },
  {
    zone: "Sky Lab",
    source: "SC 2017",
    question: "Which statement describes the movement of the sun, earth and moon?",
    answers: ["The sun and the moon revolve around the earth.", "The moon revolves around the earth; the earth revolves around the sun.", "The sun revolves around the moon, the moon revolves around the earth."],
    correct: "The moon revolves around the earth; the earth revolves around the sun.",
    explain: "The moon orbits Earth, and Earth orbits the sun."
  },
  {
    zone: "Sky Lab",
    source: "SC 2017",
    question: "George wants to get a close look at the moon. Which of the following instruments should he use?",
    answers: ["Telescope", "Periscope", "Microscope"],
    correct: "Telescope",
    explain: "A telescope helps us see far objects in space."
  },
  {
    zone: "Weather Station",
    source: "SC 2017",
    question: "Sam observed dark low clouds in the sky. What can be concluded about the weather?",
    answers: ["It will be rainy.", "It will be sunny.", "It will be windy."],
    correct: "It will be rainy.",
    explain: "Dark low clouds often hold a lot of water droplets."
  },
  {
    zone: "Weather Station",
    source: "SC 2017",
    lead: "Question 4-5 refer to the instruments below.",
    question: "Which instrument is used to measure wind speed?",
    answers: ["I", "II", "III"],
    correct: "I",
    diagram: "weatherInstruments",
    explain: "An anemometer measures wind speed."
  },
  {
    zone: "Weather Station",
    source: "SC 2017",
    lead: "Question 4-5 refer to the instruments below.",
    question: "Which instrument is used to measure how warm or hot a particular day is?",
    answers: ["I", "II", "III"],
    correct: "II",
    diagram: "weatherInstruments",
    explain: "A thermometer measures temperature."
  },
  {
    zone: "Eco Boss",
    source: "SC 2017",
    question: "Used oil should be disposed of by",
    answers: ["Dumping it on your driveway.", "Watering it down and spreading it as a fertilizer.", "Collecting it in a sealed container and taking it to an oil changing business."],
    correct: "Collecting it in a sealed container and taking it to an oil changing business.",
    explain: "Used oil can pollute water and soil, so it should be collected safely."
  },
  {
    zone: "Energy Arcade",
    source: "SC 2017",
    question: "Which TWO of the objects reflect light?",
    answers: ["Tin, fire", "Tin, stars", "Moon, mirror"],
    correct: "Moon, mirror",
    explain: "The moon and a mirror reflect light."
  },
  {
    zone: "Water Lab",
    source: "SC 2017",
    question: "What substance in the air condenses to form clouds?",
    answers: ["Smoke", "Oxygen", "Water vapour"],
    correct: "Water vapour",
    explain: "Clouds form when water vapour condenses into tiny droplets."
  }
];

const zoneColors = {
  "Sky Lab": "#d9f3ff",
  "Weather Station": "#fff5bf",
  "Soil Works": "#d6f5df",
  "Water Lab": "#c6f3f6",
  "Energy Arcade": "#ffe1a8",
  "Eco Boss": "#ffd8d2",
  "Plant Lab": "#d6f5df"
};

const state = {
  current: 0,
  score: 0,
  streak: 0,
  answered: false,
  sound: true,
  timer: false,
  selectedYear: "2016",
  order: [],
  responses: []
};

const els = {
  startView: document.querySelector("#startView"),
  gameView: document.querySelector("#gameView"),
  endView: document.querySelector("#endView"),
  startButton: document.querySelector("#startButton"),
  playAgainButton: document.querySelector("#playAgainButton"),
  yearSelect: document.querySelector("#yearSelect"),
  soundToggle: document.querySelector("#soundToggle"),
  timerToggle: document.querySelector("#timerToggle"),
  zoneName: document.querySelector("#zoneName"),
  score: document.querySelector("#score"),
  total: document.querySelector("#total"),
  streak: document.querySelector("#streak"),
  progressBar: document.querySelector("#progressBar"),
  scene: document.querySelector("#scene"),
  avatar: document.querySelector("#avatar"),
  questionMeta: document.querySelector("#questionMeta"),
  leadText: document.querySelector("#leadText"),
  questionText: document.querySelector("#questionText"),
  diagramWrap: document.querySelector("#diagramWrap"),
  answers: document.querySelector("#answers"),
  feedback: document.querySelector("#feedback"),
  feedbackTitle: document.querySelector("#feedbackTitle"),
  feedbackText: document.querySelector("#feedbackText"),
  nextButton: document.querySelector("#nextButton"),
  readButton: document.querySelector("#readButton"),
  skipButton: document.querySelector("#skipButton"),
  restartButton: document.querySelector("#restartButton"),
  endSummary: document.querySelector("#endSummary"),
  badgeWall: document.querySelector("#badgeWall"),
  reviewList: document.querySelector("#reviewList")
};

let audioContext;
let timerId;
let timeLeft = 0;

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function playTone(notes) {
  if (!state.sound) return;
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  const now = audioContext.currentTime;
  notes.forEach((note, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = note.type || "sine";
    osc.frequency.value = note.freq;
    const start = now + index * (note.gap || 0.075);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(note.volume || 0.16, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + note.len);
    osc.connect(gain).connect(audioContext.destination);
    osc.start(start);
    osc.stop(start + note.len + 0.02);
  });
}

function playSound(name) {
  const sounds = {
    start: [
      { freq: 262, len: 0.08, type: "triangle", volume: 0.13 },
      { freq: 330, len: 0.08, type: "triangle", volume: 0.15 },
      { freq: 392, len: 0.09, type: "triangle", volume: 0.16 },
      { freq: 523, len: 0.18, type: "sine", volume: 0.18 }
    ],
    saved: [
      { freq: 660, len: 0.055, type: "square", volume: 0.08, gap: 0.045 },
      { freq: 880, len: 0.07, type: "triangle", volume: 0.13, gap: 0.045 }
    ],
    next: [
      { freq: 392, len: 0.06, type: "triangle", volume: 0.1 },
      { freq: 494, len: 0.08, type: "triangle", volume: 0.12 }
    ],
    skip: [
      { freq: 220, len: 0.08, type: "sawtooth", volume: 0.08 },
      { freq: 294, len: 0.08, type: "triangle", volume: 0.1 }
    ],
    finish: [
      { freq: 392, len: 0.1, type: "triangle", volume: 0.13 },
      { freq: 523, len: 0.1, type: "triangle", volume: 0.15 },
      { freq: 659, len: 0.1, type: "triangle", volume: 0.16 },
      { freq: 784, len: 0.12, type: "triangle", volume: 0.17 },
      { freq: 1046, len: 0.22, type: "sine", volume: 0.18 }
    ]
  };
  playTone(sounds[name] || sounds.saved);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function startGame() {
  state.current = 0;
  state.score = 0;
  state.streak = 0;
  state.responses = [];
  state.selectedYear = els.yearSelect.value;
  state.sound = els.soundToggle.checked;
  state.timer = els.timerToggle.checked;
  state.order = questions.filter((item) => item.source === `SC ${state.selectedYear}`);
  els.total.textContent = state.order.length;
  els.startView.classList.add("hidden");
  els.endView.classList.add("hidden");
  els.gameView.classList.remove("hidden");
  playSound("start");
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerId);
  state.answered = false;
  const item = state.order[state.current];
  const mission = state.current + 1;
  const progress = Math.round((state.current / state.order.length) * 100);
  els.zoneName.textContent = item.zone;
  els.score.textContent = state.current;
  els.streak.textContent = "At the end";
  els.progressBar.style.width = `${progress}%`;
  els.scene.style.backgroundColor = zoneColors[item.zone] || "#fffdf5";
  els.questionMeta.textContent = `Mission ${mission} of ${state.order.length} - ${item.source}`;
  els.leadText.textContent = item.lead || "";
  els.leadText.classList.toggle("hidden", !item.lead);
  els.questionText.textContent = item.question;
  renderDiagram(item.diagram);
  els.feedback.classList.add("hidden");
  els.answers.innerHTML = "";
  shuffle(item.answers).forEach((answer) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(button, answer));
    els.answers.appendChild(button);
  });
  if (state.timer) startTimer();
}

function renderDiagram(type) {
  if (!type) {
    els.diagramWrap.classList.add("hidden");
    els.diagramWrap.innerHTML = "";
    return;
  }
  els.diagramWrap.classList.remove("hidden");
  els.diagramWrap.innerHTML = diagrams[type] || "";
}

const diagrams = {
  gabion: `
    <svg viewBox="0 0 640 260" role="img" aria-label="Gabion baskets along a river bank">
      <rect x="0" y="0" width="640" height="260" fill="#d9f3ff"/>
      <path d="M0 185 C120 145 210 210 325 170 C440 130 520 170 640 135 L640 260 L0 260 Z" fill="#66c7df"/>
      <path d="M0 132 L640 82 L640 260 L0 260 Z" fill="#d6f5df"/>
      <g fill="#9b7a56" stroke="#17202a" stroke-width="4">
        <rect x="110" y="128" width="105" height="62" rx="4"/>
        <rect x="225" y="116" width="105" height="62" rx="4"/>
        <rect x="340" y="103" width="105" height="62" rx="4"/>
      </g>
      <g stroke="#17202a" stroke-width="2">
        <path d="M110 145 H215 M110 162 H215 M110 179 H215 M130 128 V190 M150 128 V190 M170 128 V190 M190 128 V190"/>
        <path d="M225 133 H330 M225 150 H330 M225 167 H330 M245 116 V178 M265 116 V178 M285 116 V178 M305 116 V178"/>
        <path d="M340 120 H445 M340 137 H445 M340 154 H445 M360 103 V165 M380 103 V165 M400 103 V165 M420 103 V165"/>
      </g>
      <text x="112" y="224" font-size="22" font-weight="800" fill="#17202a">Gabion baskets</text>
    </svg>
  `,
  soilSamples: `
    <svg viewBox="0 0 640 280" role="img" aria-label="Three soil samples with drained water amounts">
      <rect width="640" height="280" fill="#fffdf5"/>
      ${soilTube(95, "I", "20 cm3 of water", "#b88354")}
      ${soilTube(270, "II", "40 cm3 of water", "#d6a266")}
      ${soilTube(445, "III", "10 cm3 of water", "#8b5d3b")}
      <text x="58" y="246" font-size="18" font-weight="800" fill="#17202a">50 cm3 poured into each soil sample</text>
    </svg>
  `,
  lather: `
    <svg viewBox="0 0 640 270" role="img" aria-label="Three test tubes showing lather">
      <rect width="640" height="270" fill="#fffdf5"/>
      ${testTube(110, "I", 52)}
      ${testTube(290, "II", 20)}
      ${testTube(470, "III", 86)}
      <text x="220" y="238" font-size="22" font-weight="900" fill="#17202a">Lather</text>
    </svg>
  `,
  moonPhases: `
    <svg viewBox="0 0 640 250" role="img" aria-label="Three moon phase diagrams">
      <rect width="640" height="250" fill="#17202a"/>
      <g font-size="24" font-weight="900" text-anchor="middle">
        <circle cx="150" cy="105" r="58" fill="#fff7cf"/>
        <circle cx="320" cy="105" r="58" fill="#fff7cf"/>
        <rect x="262" y="47" width="58" height="116" fill="#17202a"/>
        <circle cx="490" cy="105" r="58" fill="#24313d"/>
        <text x="150" y="202" fill="#fffdf5">I</text>
        <text x="320" y="202" fill="#fffdf5">II</text>
        <text x="490" y="202" fill="#fffdf5">III</text>
      </g>
    </svg>
  `,
  weatherInstruments: `
    <svg viewBox="0 0 640 280" role="img" aria-label="Three weather instruments labelled I, II and III">
      <rect width="640" height="280" fill="#fffdf5"/>
      <g stroke="#17202a" stroke-width="5" fill="none" stroke-linecap="round">
        <line x1="145" y1="78" x2="145" y2="190"/>
        <circle cx="145" cy="92" r="10" fill="#17202a"/>
        <line x1="145" y1="92" x2="98" y2="68"/>
        <line x1="145" y1="92" x2="191" y2="68"/>
        <line x1="145" y1="92" x2="145" y2="145"/>
        <circle cx="93" cy="65" r="17" fill="#1fb8d5"/>
        <circle cx="197" cy="65" r="17" fill="#1fb8d5"/>
        <circle cx="145" cy="151" r="17" fill="#1fb8d5"/>
        <rect x="290" y="48" width="48" height="150" rx="24" fill="#ffffff"/>
        <line x1="314" y1="83" x2="314" y2="177"/>
        <circle cx="314" cy="185" r="26" fill="#f26b5e"/>
        <path d="M468 185 H548 M508 185 V72 M508 72 L545 105 M508 72 L471 105"/>
      </g>
      <g font-size="24" font-weight="900" text-anchor="middle" fill="#17202a">
        <text x="145" y="235">I</text>
        <text x="314" y="235">II</text>
        <text x="508" y="235">III</text>
      </g>
    </svg>
  `,
  waterCycle: `
    <svg viewBox="0 0 640 300" role="img" aria-label="Water cycle diagram with sea, land, rain, Y and Z labels">
      <rect width="640" height="300" fill="#d9f3ff"/>
      <path d="M0 205 C130 180 210 220 335 188 C465 154 540 190 640 160 L640 300 L0 300 Z" fill="#1fb8d5"/>
      <path d="M342 165 C405 130 500 118 640 138 L640 300 L342 300 Z" fill="#78c56d"/>
      <ellipse cx="210" cy="72" rx="72" ry="30" fill="#ffffff" stroke="#17202a" stroke-width="4"/>
      <ellipse cx="270" cy="70" rx="64" ry="35" fill="#ffffff" stroke="#17202a" stroke-width="4"/>
      <ellipse cx="455" cy="63" rx="54" ry="26" fill="#ffffff" stroke="#17202a" stroke-width="4"/>
      <g stroke="#17202a" stroke-width="5" fill="none" marker-end="url(#arrow)">
        <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#17202a"/></marker></defs>
        <path d="M165 190 C140 140 155 104 210 86"/>
        <path d="M310 82 C390 88 444 122 488 166"/>
        <path d="M470 88 C438 118 423 137 405 170"/>
      </g>
      <g font-size="22" font-weight="900" fill="#17202a">
        <text x="78" y="238">Sea</text>
        <text x="475" y="210">Land</text>
        <text x="145" y="146">Y</text>
        <text x="490" y="122">Z</text>
        <text x="395" y="158">Rain</text>
      </g>
    </svg>
  `
};

function soilTube(x, label, amount, color) {
  return `
    <g>
      <path d="M${x + 35} 45 L${x + 115} 45 L${x + 90} 105 L${x + 90} 184 Q${x + 75} 204 ${x + 60} 184 L${x + 60} 105 Z" fill="#ffffff" stroke="#17202a" stroke-width="4"/>
      <path d="M${x + 62} 116 L${x + 88} 116 L${x + 88} 178 Q${x + 75} 193 ${x + 62} 178 Z" fill="${color}"/>
      <rect x="${x + 47}" y="196" width="56" height="26" rx="6" fill="#d9f3ff" stroke="#17202a" stroke-width="4"/>
      <text x="${x + 75}" y="34" font-size="24" font-weight="900" text-anchor="middle" fill="#17202a">${label}</text>
      <text x="${x + 75}" y="248" font-size="16" font-weight="800" text-anchor="middle" fill="#17202a">${amount}</text>
    </g>
  `;
}

function testTube(x, label, latherHeight) {
  const y = 178 - latherHeight;
  return `
    <g>
      <path d="M${x} 42 L${x + 82} 42 L${x + 72} 190 Q${x + 41} 222 ${x + 10} 190 Z" fill="#d9f3ff" stroke="#17202a" stroke-width="4"/>
      <rect x="${x + 14}" y="${y}" width="54" height="${latherHeight}" rx="12" fill="#ffffff" stroke="#17202a" stroke-width="3"/>
      <path d="M${x + 13} 170 L${x + 69} 170 L${x + 62} 188 Q${x + 41} 208 ${x + 20} 188 Z" fill="#66c7df"/>
      <text x="${x + 41}" y="248" font-size="24" font-weight="900" text-anchor="middle" fill="#17202a">${label}</text>
    </g>
  `;
}

function startTimer() {
  timeLeft = 20;
  els.questionMeta.textContent += ` - ${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft -= 1;
    const item = state.order[state.current];
    els.questionMeta.textContent = `Mission ${state.current + 1} of ${state.order.length} - ${item.source} - ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      chooseAnswer(null, "");
    }
  }, 1000);
}

function chooseAnswer(button, answer) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(timerId);
  const item = state.order[state.current];
  const isCorrect = answer === item.correct;
  state.responses[state.current] = {
    item,
    answer: answer || "No answer",
    isCorrect
  };
  [...els.answers.children].forEach((child) => {
    child.disabled = true;
  });
  if (button) button.classList.add("saved");
  if (isCorrect) {
    state.score += 1;
    state.streak += 1;
    els.avatar.style.animationDuration = "0.7s";
  } else {
    state.streak = 0;
    els.avatar.style.animationDuration = "1.4s";
  }
  els.score.textContent = state.current + 1;
  els.streak.textContent = "At the end";
  playSound(answer ? "saved" : "skip");
  showFeedback("Answer saved", "Results will be revealed when the test is finished.");
}

function showFeedback(title, text) {
  els.feedbackTitle.textContent = title;
  els.feedbackText.textContent = text;
  els.feedback.classList.remove("hidden");
}

function nextQuestion() {
  state.current += 1;
  if (state.current >= state.order.length) {
    finishGame();
  } else {
    playSound("next");
    renderQuestion();
  }
}

function finishGame() {
  clearInterval(timerId);
  els.progressBar.style.width = "100%";
  els.gameView.classList.add("hidden");
  els.endView.classList.remove("hidden");
  const percent = Math.round((state.score / state.order.length) * 100);
  const title = percent >= 85 ? "Master Scientist" : percent >= 60 ? "Lab Explorer" : "Brave Reviewer";
  const missed = state.responses.filter((response) => !response.isCorrect);
  els.endSummary.textContent = `SC ${state.selectedYear} - ${title}: ${state.score} out of ${state.order.length}. Review ${missed.length} question${missed.length === 1 ? "" : "s"} below.`;
  els.badgeWall.innerHTML = "";
  [...new Set(state.order.map((item) => item.zone))].forEach((zone) => {
    const badge = document.createElement("span");
    badge.textContent = zone;
    els.badgeWall.appendChild(badge);
  });
  renderReview(missed);
  playSound("finish");
}

function showStartScreen() {
  clearInterval(timerId);
  els.gameView.classList.add("hidden");
  els.endView.classList.add("hidden");
  els.startView.classList.remove("hidden");
}

function renderReview(missed) {
  els.reviewList.innerHTML = "";
  const heading = document.createElement("h3");
  heading.textContent = missed.length ? "Review missed questions" : "Perfect score";
  els.reviewList.appendChild(heading);
  if (!missed.length) {
    const perfect = document.createElement("p");
    perfect.textContent = "Every answer was correct. Excellent focus.";
    els.reviewList.appendChild(perfect);
    return;
  }
  missed.forEach((response, index) => {
    const card = document.createElement("article");
    card.className = "review-card";
    card.innerHTML = `
      <span class="question-meta">Review ${index + 1} - ${response.item.zone}</span>
      ${response.item.lead ? `<p>${response.item.lead}</p>` : ""}
      <h4>${response.item.question}</h4>
      ${response.item.diagram ? `<div class="diagram-wrap review-diagram">${diagrams[response.item.diagram] || ""}</div>` : ""}
      <p><strong>Your answer:</strong> ${response.answer}</p>
      <p><strong>Correct answer:</strong> ${response.item.correct}</p>
      <p>${response.item.explain}</p>
    `;
    els.reviewList.appendChild(card);
  });
}

els.startButton.addEventListener("click", startGame);
els.playAgainButton.addEventListener("click", showStartScreen);
els.nextButton.addEventListener("click", nextQuestion);
els.skipButton.addEventListener("click", () => {
  if (!state.answered) {
    chooseAnswer(null, "");
  } else {
    nextQuestion();
  }
});
els.restartButton.addEventListener("click", showStartScreen);
els.readButton.addEventListener("click", () => {
  const item = state.order[state.current];
  speak(`${item.lead ? `${item.lead}. ` : ""}${item.question}. ${item.answers.join(". ")}`);
});

document.addEventListener("keydown", (event) => {
  const number = Number(event.key);
  if (number >= 1 && number <= 4 && !state.answered) {
    const button = els.answers.children[number - 1];
    if (button) button.click();
  }
  if (event.key === "Enter" && state.answered) {
    nextQuestion();
  }
});
