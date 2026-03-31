const form = document.getElementById("scanForm");
const clearBtn = document.getElementById("clearBtn");
const voiceBtn = document.getElementById("voiceBtn");
const downloadBtn = document.getElementById("downloadBtn");
const helpBtn = document.getElementById("helpBtn");

const scanPercent = document.getElementById("scanPercent");
const scanSteps = document.getElementById("scanSteps");
const truthScore = document.getElementById("truthScore");
const stressLevel = document.getElementById("stressLevel");
const confidenceLevel = document.getElementById("confidenceLevel");
const patternResult = document.getElementById("patternResult");
const verdict = document.getElementById("verdict");
const subVerdict = document.getElementById("subVerdict");
const scanCircle = document.querySelector(".scan-circle");
const progressFill = document.getElementById("progressFill");
const warningOverlay = document.getElementById("warningOverlay");
const closeWarning = document.getElementById("closeWarning");
const verdictCard = document.getElementById("verdictCard");
const particles = document.getElementById("particles");

const bootScreen = document.getElementById("bootScreen");
const bootTerminal = document.getElementById("bootTerminal");
const bootProgressFill = document.getElementById("bootProgressFill");
const bootStatus = document.getElementById("bootStatus");

const guideOverlay = document.getElementById("guideOverlay");
const startAppBtn = document.getElementById("startAppBtn");

const lockScreen = document.getElementById("lockScreen");
const lockBox = document.getElementById("lockBox");
const accessCode = document.getElementById("accessCode");
const unlockBtn = document.getElementById("unlockBtn");
const lockMessage = document.getElementById("lockMessage");
const toggleCode = document.getElementById("toggleCode");

const SECRET_CODE = "TECHNIX";

let startTypingTime = 0;
let typingStarted = false;

const answerBox = document.getElementById("answer");

answerBox.addEventListener("focus", () => {
  if (!typingStarted) {
    startTypingTime = Date.now();
    typingStarted = true;
  }
});

function getRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getStressLabel(score) {
  if (score >= 75) return "High";
  if (score >= 45) return "Medium";
  return "Low";
}

function getConfidenceLabel(score) {
  if (score >= 75) return "Strong";
  if (score >= 45) return "Moderate";
  return "Weak";
}

function getPattern(answerLength, typingTimeSec) {
  if (answerLength < 25) return "Brief / Guarded";
  if (typingTimeSec > 15) return "Hesitant";
  if (answerLength > 120) return "Over-Explaining";
  return "Balanced";
}

function getVerdict(truth, stress, pattern) {
  if (truth >= 78 && stress < 55) {
    return {
      title: "TRUTHFUL RESPONSE DETECTED",
      sub: "Neuro-linguistic pattern alignment appears stable and consistent."
    };
  }

  if (truth >= 55 && stress >= 55) {
    return {
      title: "MIXED SIGNALS FOUND",
      sub: "Response shows partial consistency with elevated emotional interference."
    };
  }

  if (pattern === "Over-Explaining" || truth < 50) {
    return {
      title: "POSSIBLE DECEPTION DETECTED",
      sub: "Behavioral pattern suggests cognitive strain or intentional distortion."
    };
  }

  return {
    title: "INCONCLUSIVE ANALYSIS",
    sub: "The AI requires additional behavioral data for a more accurate result."
  };
}

function updateCircle(percent) {
  const degree = percent * 3.6;
  scanCircle.style.background = `conic-gradient(#22d3ee ${degree}deg, rgba(255,255,255,0.08) ${degree}deg)`;
  progressFill.style.width = `${percent}%`;
}

function playBeep() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.12);
  } catch (err) {
    console.log("Audio not supported");
  }
}

async function runScan(name, question, answer) {
  const typingTimeSec = typingStarted ? Math.floor((Date.now() - startTypingTime) / 1000) : getRandom(3, 12);
  const answerLength = answer.trim().length;

  let truth = getRandom(42, 95);
  let stress = getRandom(20, 90);

  if (typingTimeSec > 12) stress += 10;
  if (answerLength < 25) truth -= 12;
  if (answerLength > 140) stress += 8;
  if (answer.toLowerCase().includes("honestly")) stress += 7;
  if (answer.toLowerCase().includes("trust me")) truth -= 10;

  truth = Math.max(15, Math.min(truth, 98));
  stress = Math.max(10, Math.min(stress, 99));

  const confidence = 100 - Math.abs(stress - truth) + getRandom(-10, 8);
  const confidenceFixed = Math.max(18, Math.min(confidence, 96));

  const pattern = getPattern(answerLength, typingTimeSec);
  const finalVerdict = getVerdict(truth, stress, pattern);

  const steps = [
    "Scanning language structure...",
    "Detecting hesitation patterns...",
    "Evaluating confidence stability...",
    "Checking facial micro-expression map...",
    "Checking cognitive consistency...",
    "Comparing truth baseline...",
    "Finalizing neural verdict..."
  ];

  scanSteps.innerHTML = "";
  scanPercent.textContent = "0%";
  updateCircle(0);

  for (let i = 0; i < steps.length; i++) {
    const percent = Math.round(((i + 1) / steps.length) * 100);

    scanSteps.innerHTML += `<p>• ${steps[i]}</p>`;
    scanPercent.textContent = `${percent}%`;
    updateCircle(percent);
    playBeep();
    await delay(850);
  }

  truthScore.textContent = `${truth}%`;
  stressLevel.textContent = getStressLabel(stress);
  confidenceLevel.textContent = getConfidenceLabel(confidenceFixed);
  patternResult.textContent = pattern;
  verdict.textContent = finalVerdict.title;
  subVerdict.textContent = `${name}'s response to "${question}" has been analyzed. ${finalVerdict.sub}`;

  if (finalVerdict.title.includes("DECEPTION")) {
    verdictCard.classList.add("danger-mode");
  } else {
    verdictCard.classList.remove("danger-mode");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const question = document.getElementById("question").value.trim();
  const answer = document.getElementById("answer").value.trim();

  if (!name || !question || !answer) return;

  verdict.textContent = "SCANNING...";
  subVerdict.textContent = "Please wait while NeuroScan AI processes subject behavior.";
  truthScore.textContent = "--%";
  stressLevel.textContent = "--";
  confidenceLevel.textContent = "--";
  patternResult.textContent = "--";
  verdictCard.classList.remove("danger-mode");

  await runScan(name, question, answer);
});

clearBtn.addEventListener("click", () => {
  form.reset();
  typingStarted = false;
  startTypingTime = 0;
  scanPercent.textContent = "0%";
  updateCircle(0);
  scanSteps.innerHTML = "<p>Awaiting subject input...</p>";
  truthScore.textContent = "--%";
  stressLevel.textContent = "--";
  confidenceLevel.textContent = "--";
  patternResult.textContent = "--";
  verdict.textContent = "Awaiting scan...";
  subVerdict.textContent = "System idle. No deception data yet.";
  verdictCard.classList.remove("danger-mode");
});

/* VOICE INPUT */
voiceBtn.addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice input is not supported on this browser.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.start();

  voiceBtn.textContent = "🎙 Listening...";

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    answerBox.value = transcript;
    voiceBtn.textContent = "🎤 Voice Input";
  };

  recognition.onerror = () => {
    voiceBtn.textContent = "🎤 Voice Input";
  };

  recognition.onend = () => {
    voiceBtn.textContent = "🎤 Voice Input";
  };
});

/* DOWNLOAD RESULT AS IMAGE */
downloadBtn.addEventListener("click", async () => {
  const card = document.getElementById("resultCard");

  if (!window.html2canvas) {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js";
    document.body.appendChild(script);

    script.onload = () => captureCard(card);
  } else {
    captureCard(card);
  }
});

async function captureCard(card) {
  const canvas = await html2canvas(card, {
    backgroundColor: null,
    scale: 2
  });

  const link = document.createElement("a");
  link.download = "neuroscan-result.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* FLOATING PARTICLES */
function createParticles() {
  for (let i = 0; i < 28; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${6 + Math.random() * 10}s`;
    particle.style.animationDelay = `${Math.random() * 6}s`;
    particle.style.opacity = Math.random();
    particle.style.transform = `scale(${0.6 + Math.random()})`;
    particles.appendChild(particle);
  }
}
createParticles();

/* ACCESS LOCK */
function unlockSystem() {
  const enteredCode = accessCode.value.trim().toUpperCase();

  if (enteredCode === SECRET_CODE) {
    lockMessage.textContent = "ACCESS GRANTED ✔ Launching system...";
    lockMessage.style.color = "#22d3ee";
    playBeep();

    setTimeout(() => {
      lockScreen.classList.add("hide");
      setTimeout(() => {
        runBootSequence();
      }, 600);
    }, 900);
  } else {
    lockMessage.textContent = "ACCESS DENIED ✖ Invalid security code.";
    lockMessage.style.color = "#f43f5e";
    lockBox.classList.add("shake");
    playBeep();

    setTimeout(() => {
      lockBox.classList.remove("shake");
    }, 500);
  }
}

unlockBtn.addEventListener("click", unlockSystem);

accessCode.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    unlockSystem();
  }
});

toggleCode.addEventListener("click", () => {
  if (accessCode.type === "password") {
    accessCode.type = "text";
    toggleCode.textContent = "🙈";
  } else {
    accessCode.type = "password";
    toggleCode.textContent = "👁";
  }
});

/* HACKER STARTUP SCREEN */
async function runBootSequence() {
  bootScreen.style.display = "flex";

  const bootLines = [
    ">>> INITIALIZING NEURAL CORE...",
    ">>> CONNECTING TO COGNITIVE ENGINE...",
    ">>> LOADING DECEPTION MODULE...",
    ">>> ACTIVATING MICRO-EXPRESSION SCANNER...",
    ">>> CALIBRATING BEHAVIORAL METRICS...",
    ">>> LINKING QUANTUM ANALYSIS GRID...",
    ">>> ACCESS LEVEL: RESTRICTED",
    ">>> SYSTEM READY ✔"
  ];

  bootTerminal.innerHTML = "";

  for (let i = 0; i < bootLines.length; i++) {
    bootTerminal.innerHTML += `<p>${bootLines[i]}</p>`;
    bootProgressFill.style.width = `${((i + 1) / bootLines.length) * 100}%`;
    bootStatus.textContent = bootLines[i].replace(">>> ", "");
    playBeep();
    await delay(650);
  }

  await delay(500);
  bootScreen.classList.add("hide");

  setTimeout(() => {
    guideOverlay.style.display = "flex";
  }, 500);
}

/* GUIDE POPUP */
startAppBtn.addEventListener("click", () => {
  guideOverlay.style.display = "none";
});

helpBtn.addEventListener("click", () => {
  guideOverlay.style.display = "flex";
});

guideOverlay.addEventListener("click", (e) => {
  if (e.target === guideOverlay) {
    guideOverlay.style.display = "none";
  }
});

/* BASIC UI DETERRENT ONLY */
function showWarning() {
  warningOverlay.style.display = "flex";
}

document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  showWarning();
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();

  if (
    key === "f12" ||
    (e.ctrlKey && key === "u") ||
    (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(key)) ||
    (e.ctrlKey && key === "s")
  ) {
    e.preventDefault();
    showWarning();
  }
});

closeWarning.addEventListener("click", () => {
  warningOverlay.style.display = "none";
});