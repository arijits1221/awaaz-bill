/**
 * Awaaz Bill — Voice-first Electricity Bill Assistant (Glass UI)
 * Includes Hero Welcome, Signup/OTP Login, Voice Connection Verification,
 * Multiple Connections, Profile Management, and Hindi/English Switch.
 */

(function () {
  "use strict";

  const connections = window.MOCK_CONNECTIONS;
  const STORAGE_KEY = "bijli_sahayak_account_v1";

  // --- DOM Elements ---
  const backBtn = document.getElementById("backBtn");
  const headerLogo = document.getElementById("headerLogo");
  const headerTitle = document.getElementById("headerTitle");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const switchMeterBtn = document.getElementById("switchMeterBtn");
  const switchMeterLabel = document.getElementById("switchMeterLabel");
  const muteBtn = document.getElementById("muteBtn");
  const muteIconOn = document.getElementById("muteIconOn");
  const muteIconOff = document.getElementById("muteIconOff");
  const profileAvatarBtn = document.getElementById("profileAvatarBtn");

  const statusBanner = document.getElementById("statusBanner");
  const statusHi = document.getElementById("statusHi");
  const statusEn = document.getElementById("statusEn");

  // Screens
  const langScreen = document.getElementById("langScreen");
  const heroScreen = document.getElementById("heroScreen");
  const authScreen = document.getElementById("authScreen");
  const profileScreen = document.getElementById("profileScreen");
  const homeScreen = document.getElementById("homeScreen");
  const listeningScreen = document.getElementById("listeningScreen");
  const responseScreen = document.getElementById("responseScreen");

  // Hero elements
  const heroPurpose = document.getElementById("heroPurpose");
  const heroSub = document.getElementById("heroSub");
  const startBtn = document.getElementById("startBtn");
  const heroLoginLink = document.getElementById("heroLoginLink");

  // Auth elements
  const tabSignup = document.getElementById("tabSignup");
  const tabLogin = document.getElementById("tabLogin");
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const signupName = document.getElementById("signupName");
  const signupMobile = document.getElementById("signupMobile");
  const signupConn = document.getElementById("signupConn");
  const connHelpBtn = document.getElementById("connHelpBtn");
  const connHelpBox = document.getElementById("connHelpBox");
  const voiceConnBtn = document.getElementById("voiceConnBtn");
  const verifyConnBtn = document.getElementById("verifyConnBtn");
  const verifyResultBox = document.getElementById("verifyResultBox");
  const verifyBillName = document.getElementById("verifyBillName");
  const verifyBillMeta = document.getElementById("verifyBillMeta");
  const loginMobile = document.getElementById("loginMobile");
  const loginOtp = document.getElementById("loginOtp");
  const sendOtpBtn = document.getElementById("sendOtpBtn");

  // Profile elements
  const profileNameDisplay = document.getElementById("profileNameDisplay");
  const profileMobileDisplay = document.getElementById("profileMobileDisplay");
  const changeMobileInput = document.getElementById("changeMobileInput");
  const saveMobileBtn = document.getElementById("saveMobileBtn");
  const profileMetersList = document.getElementById("profileMetersList");
  const addMeterConn = document.getElementById("addMeterConn");
  const voiceAddMeterBtn = document.getElementById("voiceAddMeterBtn");
  const addMeterVerifyBox = document.getElementById("addMeterVerifyBox");
  const addMeterVerifyName = document.getElementById("addMeterVerifyName");
  const addMeterBtn = document.getElementById("addMeterBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  // Home elements
  const greetText = document.getElementById("greetText");
  const greetSubText = document.getElementById("greetSubText");
  const homeBillLabel = document.getElementById("homeBillLabel");
  const homeAmount = document.getElementById("homeAmount");
  const homeConn = document.getElementById("homeConn");
  const homeDuePill = document.getElementById("homeDuePill");
  const homeDueDate = document.getElementById("homeDueDate");
  const homeReminderPill = document.getElementById("homeReminderPill");
  const tileExplain = document.getElementById("tileExplain");
  const tileReminder = document.getElementById("tileReminder");
  const tileHistory = document.getElementById("tileHistory");
  const micCaptionMain = document.getElementById("micCaptionMain");
  const micCaptionSub = document.getElementById("micCaptionSub");

  const micBtn = document.getElementById("micBtn");
  const responseMicBtn = document.getElementById("responseMicBtn");
  const transcriptPreview = document.getElementById("transcriptPreview");
  const listenCloseBtn = document.getElementById("listenCloseBtn");

  const chatLog = document.getElementById("chatLog");
  const userBubble = document.getElementById("userBubble");
  const answerText = document.getElementById("answerText");
  const successCheckWrap = document.getElementById("successCheckWrap");
  const detailCard = document.getElementById("detailCard");
  const detailHead = document.getElementById("detailHead");
  const detailLabel = document.getElementById("detailLabel");
  const detailAmount = document.getElementById("detailAmount");
  const detailPill = document.getElementById("detailPill");
  const detailRows = document.getElementById("detailRows");

  const compareCard = document.getElementById("compareCard");
  const prevBarFill = document.getElementById("prevBarFill");
  const nowBarFill = document.getElementById("nowBarFill");
  const prevBarVal = document.getElementById("prevBarVal");
  const nowBarVal = document.getElementById("nowBarVal");

  const walkthroughList = document.getElementById("walkthroughList");
  const historyList = document.getElementById("historyList");
  const tipBox = document.getElementById("tipBox");
  const simTag = document.getElementById("simTag");
  const followUpBubble = document.getElementById("followUpBubble");

  const extraActions = document.getElementById("extraActions");
  const helplineLink = document.getElementById("helplineLink");
  const shareReceiptBtn = document.getElementById("shareReceiptBtn");
  const walkthroughBtn = document.getElementById("walkthroughBtn");
  const fallbackBtns = document.getElementById("fallbackBtns");

  const actionRow = document.getElementById("actionRow");
  const primaryActionBtn = document.getElementById("primaryActionBtn");
  const secondaryActionBtn = document.getElementById("secondaryActionBtn");
  const replayBtn = document.getElementById("replayBtn");

  const toggleTextLink = document.getElementById("toggleTextLink");
  const toggleTextLink2 = document.getElementById("toggleTextLink2");
  const textForm = document.getElementById("textForm");
  const textInput = document.getElementById("textInput");
  const actionTiles = document.querySelectorAll(".action");
  const quickBtns = document.querySelectorAll(".quick-btn");

  const langCardBtns = document.querySelectorAll(".lang-card-btn");
  const langMiniBtns = document.querySelectorAll(".lang-mini-btn");
  const lblProfileLang = document.getElementById("lblProfileLang");

  // --- Application State ---
  const state = {
    lang: null, // null (not chosen yet) | "hi" | "en" | "hinglish"
    screen: "lang", // "lang" | "hero" | "auth" | "profile" | "home" | "listening" | "response"
    loggedIn: false,
    userName: "Kartik Singh",
    userMobile: "9876543210",
    savedMeters: ["home"], // ["home"] or ["home", "shop"]
    connectionKey: "home",
    isListening: false,
    isMuted: false,
    awaitingConfirmation: null,
    awaitingInput: null,
    reminderSet: { home: false, shop: false },
    lastTxnId: null,
    lastSpokenText: "",
    lastUserQuery: "",
    walkthroughRunId: 0,
    chatHistory: [], // [{user, bot}] all past turns
  };

  async function apiCall(method, url, body) {
    try {
      const res = await fetch(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (_e) {
      return null; // Graceful fallback when hosted statically without Node backend
    }
  }

  async function syncWithBackend() {
    const res = await apiCall("GET", "/api/connections");
    if (!res || !res.ok || !res.connections) return;
    Object.assign(connections, res.connections);
    if (res.reminders) {
      state.reminderSet = { ...state.reminderSet, ...res.reminders };
    }
    if (state.screen === "home") renderHome();
  }

  function saveAccount() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          loggedIn: state.loggedIn,
          userName: state.userName,
          userMobile: state.userMobile,
          savedMeters: state.savedMeters,
          connectionKey: state.connectionKey,
          lang: state.lang,
        })
      );
    } catch (_e) {}
  }

  function loadAccount() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.lang) {
        state.lang = parsed.lang;
      }
      if (parsed && parsed.loggedIn) {
        state.loggedIn = true;
        state.userName = parsed.userName || "Kartik Singh";
        state.userMobile = parsed.userMobile || "9876543210";
        state.savedMeters =
          Array.isArray(parsed.savedMeters) && parsed.savedMeters.length
            ? parsed.savedMeters
            : ["home"];
        state.connectionKey = parsed.connectionKey || state.savedMeters[0];
      }
    } catch (_e) {}
  }

  function getActiveData() {
    return connections[state.connectionKey] || connections.home;
  }

  function lookupConnectionByNumber(rawConn) {
    const digits = rawConn.replace(/\D/g, "");
    if (digits === "4417908112" || digits.endsWith("908112") || digits.includes("908")) {
      return connections.shop;
    }
    return connections.home;
  }

  function formatConnDigits(digits) {
    if (digits.length === 10) {
      return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
    }
    return digits;
  }

  // --- Language Switch (Hindi / English / Hinglish) ---
  const I18N = {
    hi: {
      pill: "हिन्दी",
      back: "← वापस",
      heroPurpose: "बिजली का बिल, बोलकर समझिए",
      heroSub: "अपने घर या दुकान का बिजली बिल आसान हिन्दी में सुनें, रिमाइंडर लगाएं और भुगतान करें।",
      startBtn: "शुरू करें",
      heroLogin: "पहले से खाता है? लॉगिन करें",
      greetSub: "आपका बिल एक नज़र में",
      billLabel: "इस महीने का बिल",
      explainTile: "क्यों बढ़ा?",
      reminderTile: "रिमाइंडर",
      historyTile: "इतिहास",
      micMain: "बोलकर पूछिए",
      micSub: "बोलने के लिए दबाएं",
      typeLink: "लिखकर पूछिए",
      profileLang: "भाषा (Language)",
      tabSignup: "नया खाता (Signup)",
      tabLogin: "लॉगिन (OTP)",
    },
    en: {
      pill: "English",
      back: "← Back",
      heroPurpose: "Understand your electricity bill by speaking",
      heroSub: "Hear your home or shop electricity bill aloud, set reminders, and pay safely.",
      startBtn: "Get Started",
      heroLogin: "Already have an account? Login",
      greetSub: "Your bill at a glance",
      billLabel: "This month's bill",
      explainTile: "Why up?",
      reminderTile: "Reminder",
      historyTile: "History",
      micMain: "Ask by speaking",
      micSub: "Tap to speak",
      typeLink: "Type instead",
      profileLang: "Language",
      tabSignup: "New Account (Signup)",
      tabLogin: "Login (OTP)",
    },
    hinglish: {
      pill: "Hinglish",
      back: "← Wapas",
      heroPurpose: "Bijli ka bill, bolkar samjhiye",
      heroSub: "Apne ghar ya dukaan ka bijli bill aasaan Hindi mein sunein, reminder lagayein aur pay karein.",
      startBtn: "Shuru karein",
      heroLogin: "Pehle se account hai? Login",
      greetSub: "Aapka bill ek nazar mein",
      billLabel: "Is mahine ka bill",
      explainTile: "Kyun badha?",
      reminderTile: "Reminder",
      historyTile: "Itihaas",
      micMain: "Bolkar poochiye",
      micSub: "Tap karke bolein",
      typeLink: "Likh kar poochiye (Type instead)",
      profileLang: "Bhasha (Language)",
      tabSignup: "Naya Account (Signup)",
      tabLogin: "Login (OTP)",
    },
  };

  function getLang() {
    return state.lang || "hinglish";
  }

  function applyLanguage() {
    const lang = getLang();
    const t = I18N[lang] || I18N.hinglish;
    langToggleBtn.textContent = t.pill;
    backBtn.textContent = t.back;

    heroPurpose.textContent = t.heroPurpose;
    heroSub.textContent = t.heroSub;
    startBtn.textContent = t.startBtn;
    heroLoginLink.textContent = t.heroLogin;

    greetSubText.textContent = t.greetSub;
    homeBillLabel.textContent = t.billLabel;
    tileExplain.textContent = t.explainTile;
    tileReminder.textContent = t.reminderTile;
    tileHistory.textContent = t.historyTile;
    micCaptionMain.textContent = t.micMain;
    micCaptionSub.textContent = t.micSub;
    toggleTextLink.textContent = t.typeLink;
    if (lblProfileLang) lblProfileLang.textContent = t.profileLang;
    tabSignup.textContent = t.tabSignup;
    tabLogin.textContent = t.tabLogin;

    langMiniBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  // --- Date & Digit Helpers ---
  function addDays(baseDate, days) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
    d.setDate(d.getDate() + days);
    return d;
  }

  function formatDisplayDate(date) {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function formatHindiSpeechDate(date) {
    return date.toLocaleDateString("hi-IN", {
      day: "numeric",
      month: "long",
    });
  }

  function getDates() {
    const data = getActiveData();
    const today = new Date();
    const dueDate = addDays(today, data.dueInDays);
    const reminderDaysFromToday = Math.max(1, data.dueInDays - 2);
    const reminderDate = addDays(today, reminderDaysFromToday);
    return {
      dueDisplay: formatDisplayDate(dueDate),
      dueSpeech: formatHindiSpeechDate(dueDate),
      reminderDisplay: formatDisplayDate(reminderDate),
      reminderSpeech: formatHindiSpeechDate(reminderDate),
      todayDisplay: formatDisplayDate(today),
      reminderDaysFromToday,
    };
  }

  function extractDigits(raw) {
    const wordMap = {
      zero: "0", shunya: "0", "०": "0",
      one: "1", ek: "1", "एक": "1", "१": "1",
      two: "2", do: "2", "दो": "2", "२": "2",
      three: "3", teen: "3", "तीन": "3", "३": "3",
      four: "4", chaar: "4", char: "4", "चार": "4", "४": "4",
      five: "5", paanch: "5", panch: "5", "पांच": "5", "५": "5",
      six: "6", chhah: "6", che: "6", "छह": "6", "६": "6",
      seven: "7", saat: "7", "सात": "7", "७": "7",
      eight: "8", aath: "8", "आठ": "8", "८": "8",
      nine: "9", nau: "9", "नौ": "9", "९": "9",
    };
    let normalized = raw.toLowerCase();
    Object.keys(wordMap).forEach((w) => {
      normalized = normalized.replace(new RegExp(w, "g"), wordMap[w]);
    });
    return normalized.replace(/\D/g, "");
  }

  // --- Speech Synthesis (TTS, hi-IN) ---
  let selectedVoice = null;

  function loadHindiVoice() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    selectedVoice =
      voices.find((v) => v.lang.toLowerCase() === "hi-in") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("hi")) ||
      null;
  }

  if ("speechSynthesis" in window) {
    loadHindiVoice();
    window.speechSynthesis.onvoiceschanged = loadHindiVoice;
  }

  function stopSpeaking() {
    state.walkthroughRunId += 1;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speak(text, onEndCallback, autoListenAfter) {
    state.lastSpokenText = text;
    if (state.isMuted || !("speechSynthesis" in window)) {
      if (onEndCallback) onEndCallback();
      else if (autoListenAfter && recognitionSupported) {
        setTimeout(startListening, 250);
      }
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const isEn = getLang() === "en";
    utterance.lang = isEn ? "en-IN" : "hi-IN";
    utterance.rate = 0.96;
    if (!isEn && selectedVoice) utterance.voice = selectedVoice;
    utterance.onend = function () {
      if (onEndCallback) onEndCallback();
      else if (autoListenAfter && recognitionSupported && state.screen === "response") {
        setTimeout(startListening, 280);
      }
    };
    utterance.onerror = function () {
      if (onEndCallback) onEndCallback();
    };
    window.speechSynthesis.speak(utterance);
  }

  // --- Siri-style Web Audio Chime & Live Mic Waveform ---
  let audioCtx = null;
  let micStream = null;
  let rafId = null;

  function playChime(type) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const freqs = type === "start" ? [523.25, 659.25] : [659.25, 783.99];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        gain.gain.setValueAtTime(0.001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.16);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.18);
      });
    } catch (_e) {}
  }

  function stopLiveVisualizer() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
  }

  function startLiveVisualizer() {
    const bars = listeningScreen.querySelectorAll(".wave span");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !bars.length) return;
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        if (!state.isListening) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        micStream = stream;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        const src = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        src.connect(analyser);
        const dataArr = new Uint8Array(analyser.frequencyBinCount);

        function tick() {
          if (!state.isListening) return;
          analyser.getByteFrequencyData(dataArr);
          bars.forEach((bar, i) => {
            const val = dataArr[i + 1] || 0;
            const h = Math.max(14, Math.min(62, Math.round((val / 255) * 62) + 14));
            bar.style.height = `${h}px`;
            bar.style.animation = "none";
          });
          rafId = requestAnimationFrame(tick);
        }
        tick();
      })
      .catch(() => {});
  }

  // --- Speech Recognition (STT, Siri-like fast endpointing) ---
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let latestTranscript = "";
  let handledCurrentUtterance = false;
  let silenceTimer = null;
  const recognitionSupported = Boolean(SpeechRecognition);

  function clearSilenceTimer() {
    if (silenceTimer) {
      clearTimeout(silenceTimer);
      silenceTimer = null;
    }
  }

  function commitTranscript(text) {
    const clean = (text || "").trim();
    if (!clean || handledCurrentUtterance) return;
    handledCurrentUtterance = true;
    clearSilenceTimer();
    stopListening();
    playChime("done");
    handleUserInput(clean);
  }

  function showStatusBanner(hiMsg, enMsg) {
    statusHi.textContent = hiMsg;
    statusEn.textContent = enMsg;
    statusBanner.classList.remove("hidden");
  }

  function hideStatusBanner() {
    statusBanner.classList.add("hidden");
  }

  function hideAllScreens() {
    [langScreen, heroScreen, authScreen, profileScreen, homeScreen, listeningScreen, responseScreen].forEach(
      (el) => el.classList.add("hidden")
    );
  }

  function updateHeaderControls(showBack, titleText) {
    backBtn.classList.toggle("hidden", !showBack);
    headerLogo.classList.toggle("hidden", showBack || state.screen === "lang");
    headerTitle.textContent = titleText;
    const showAccountUI =
      state.loggedIn && state.screen !== "lang" && state.screen !== "hero" && state.screen !== "auth";
    langToggleBtn.classList.toggle("hidden", state.screen !== "hero");
    profileAvatarBtn.classList.toggle("hidden", !showAccountUI);
    switchMeterBtn.classList.toggle("hidden", !showAccountUI || state.savedMeters.length < 2);
    if (showAccountUI) {
      const parts = state.userName.trim().split(/\s+/);
      profileAvatarBtn.textContent =
        parts.length >= 2
          ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
          : state.userName.slice(0, 2).toUpperCase();
    }
  }

  function showLangScreen() {
    stopListening();
    stopSpeaking();
    state.screen = "lang";
    hideAllScreens();
    langScreen.classList.remove("hidden");
    updateHeaderControls(false, "Awaaz Bill");
  }

  function showHeroScreen() {
    stopListening();
    stopSpeaking();
    state.screen = "hero";
    hideAllScreens();
    heroScreen.classList.remove("hidden");
    updateHeaderControls(false, "Awaaz Bill");
    applyLanguage();
  }

  function showAuthScreen(mode) {
    stopListening();
    stopSpeaking();
    state.screen = "auth";
    hideAllScreens();
    authScreen.classList.remove("hidden");
    updateHeaderControls(true, mode === "login" ? "Login" : "Naya Account");
    const isLogin = mode === "login";
    tabSignup.classList.toggle("active", !isLogin);
    tabLogin.classList.toggle("active", isLogin);
    signupForm.classList.toggle("hidden", isLogin);
    loginForm.classList.toggle("hidden", !isLogin);
  }

  function showProfileScreen() {
    stopListening();
    stopSpeaking();
    state.screen = "profile";
    hideAllScreens();
    profileScreen.classList.remove("hidden");
    updateHeaderControls(true, "Profile");
    profileNameDisplay.textContent = state.userName;
    profileMobileDisplay.textContent = `Mobile: ${state.userMobile}`;
    changeMobileInput.value = state.userMobile;

    profileMetersList.innerHTML = "";
    state.savedMeters.forEach((key) => {
      const m = connections[key];
      const li = document.createElement("li");
      li.className = "history-item";
      li.innerHTML = `<div><div>${m.labelHi}</div><div class="small">${m.connectionNumber} • ${m.area}</div></div><b>Rs ${m.thisMonth.amountDue}</b>`;
      profileMetersList.appendChild(li);
    });
  }

  function showListeningScreen() {
    state.prevScreen = state.screen; // remember where we came from
    state.screen = "listening";
    hideAllScreens();
    listeningScreen.classList.remove("hidden");
    updateHeaderControls(true, "Sun raha hoon");
    transcriptPreview.textContent = '"Boliye..."';
  }

  function captureVoiceToField(inputEl, onDone) {
    if (!recognitionSupported) {
      showStatusBanner(
        "Voice is browser mein uplabdh nahi hai. Kripya number type karein.",
        "Voice recognition isn't available here. Please type the number."
      );
      return;
    }
    stopSpeaking();
    const rec = new SpeechRecognition();
    rec.lang = "hi-IN";
    rec.interimResults = false;
    rec.onresult = function (event) {
      const spoken = event.results[0][0].transcript;
      const digits = extractDigits(spoken);
      if (digits) {
        inputEl.value = formatConnDigits(digits);
        if (onDone) onDone(inputEl.value);
      }
    };
    rec.onerror = function () {
      showStatusBanner(
        "Number samajh nahi aaya. Dobara bolein ya type karein.",
        "Could not catch the number. Please try again or type it."
      );
    };
    rec.start();
  }

  function initRecognition() {
    if (!recognitionSupported) return null;
    const rec = new SpeechRecognition();
    rec.lang = getLang() === "en" ? "en-IN" : "hi-IN";
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = true;

    rec.onstart = function () {
      state.isListening = true;
      latestTranscript = "";
      handledCurrentUtterance = false;
      clearSilenceTimer();
      hideStatusBanner();
      showListeningScreen();
      playChime("start");
      startLiveVisualizer();
    };

    rec.onresult = function (event) {
      let interim = "";
      let finalText = "";
      for (let i = 0; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += " " + chunk;
        else interim += " " + chunk;
      }
      const combined = (finalText + " " + interim).trim();
      if (combined) {
        latestTranscript = combined;
        transcriptPreview.textContent = `"${combined}"`;
      }

      if (finalText.trim()) {
        commitTranscript(finalText.trim());
        return;
      }

      // Fast Siri-like endpointing: if user pauses 1.2s after speaking, process immediately
      if (combined) {
        clearSilenceTimer();
        silenceTimer = setTimeout(() => {
          if (latestTranscript && !handledCurrentUtterance) {
            commitTranscript(latestTranscript);
          }
        }, 1200);
      }
    };

    rec.onerror = function (event) {
      state.isListening = false;
      clearSilenceTimer();
      stopLiveVisualizer();
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        showStatusBanner(
          "Mic ki anumati nahi mili. Neeche diye buttons dabayein.",
          "Microphone access denied. Please tap a button below."
        );
      } else if (event.error === "no-speech") {
        speak("Maaf kijiye, samajh nahi aaya. Phir se boliye.");
        transcriptPreview.textContent = "Maaf kijiye, phir se boliye.";
      } else if (event.error !== "aborted") {
        showStatusBanner(
          "Awaaz pehchanne mein dikkat aayi. Neeche diye buttons dabayein.",
          "Voice recognition failed. Please tap a button below."
        );
      }
    };

    rec.onend = function () {
      state.isListening = false;
      clearSilenceTimer();
      stopLiveVisualizer();
      if (latestTranscript && !handledCurrentUtterance) {
        commitTranscript(latestTranscript);
        return; // commitTranscript will call handleUserInput → showResponseView
      }
      // Only show listening screen again if we're STILL on the listening screen
      // (don't override a response/home screen that was just rendered)
      if (state.screen === "listening") {
        showListeningScreen();
      }
    };

    return rec;
  }

  function startListening() {
    if (!recognitionSupported) {
      showListeningScreen();
      transcriptPreview.textContent = "Voice is browser mein uplabdh nahi hai";
      showStatusBanner(
        "Awaaz pehchanne ki suvidha is browser mein nahi hai. Neeche diye buttons se poochiye.",
        "Voice recognition isn't available in this browser. Please use the buttons below."
      );
      return;
    }

    if (state.isListening && recognition) {
      recognition.stop();
      state.isListening = false;
      return;
    }

    stopSpeaking();
    try {
      recognition = initRecognition();
      recognition.start();
    } catch (_err) {
      state.isListening = false;
      showListeningScreen();
    }
  }

  function stopListening() {
    clearSilenceTimer();
    stopLiveVisualizer();
    if (recognition && state.isListening) {
      try {
        recognition.abort();
      } catch (_e) {}
    }
    state.isListening = false;
  }

  // --- Intent Recognition (Hindi + Awadhi + Bhojpuri + Hinglish) ---
  function parseIntent(raw) {
    const text = raw.toLowerCase().trim();

    const cancelTerms = [
      "nahi", "nahin", "naahi", "cancel", "stop", "wapas", "back",
      "band kar", "chhod da", "ruko", "mat", "don't", "dont", "no need", "rehne do",
      "नहीं", "नाहीं", "रद्द", "कैंसल", "वापस", "रुको", "मत", "रहने दो",
    ];
    // Specific negative commands for reminder / payment: e.g. "mat set karo reminder", "reminder mat lagao"
    const isNegativePhrase =
      text.includes("mat ") ||
      text.includes(" mat") ||
      text.includes("nahi") ||
      text.includes("nahin") ||
      text.includes("don't") ||
      text.includes("dont") ||
      text.includes("no ");

    if (
      text === "no" ||
      text === "na" ||
      text === "ना" ||
      (isNegativePhrase && (text.includes("reminder") || text.includes("pay") || text.includes("set"))) ||
      cancelTerms.some((t) => text === t || text.startsWith(t + " ") || text.endsWith(" " + t))
    ) {
      return "cancel";
    }

    const safetyTerms = [
      "spark", "chingari", "jalne", "smell", "boo", "dhuan", "smoke",
      "wire", "taar", "shock", "karant", "current", "aag", "fire",
      "चिंगारी", "जलने", "धुआं", "तार", "करंट", "आग",
    ];
    if (safetyTerms.some((t) => text.includes(t))) return "safety_alert";

    const receiptTerms = ["receipt", "rasid", "raseed", "whatsapp", "share", "bhejo", "bhej da", "रसीद", "व्हाट्सएप", "भेजो"];
    if (receiptTerms.some((t) => text.includes(t))) return "share_receipt";

    if (["dukaan", "dukan", "shop", "दुकान", "शॉप"].some((t) => text.includes(t))) return "switch_shop";
    if (["ghar", "home", "makaan", "घर", "होम"].some((t) => text.includes(t))) return "switch_home";

    const outageTerms = ["kab aayegi", "kab aai", "power cut", "outage", "light chali", "light kat", "batti", "bijli gayi", "bijli kab", "कब आएगी", "कब आई", "लाइट", "बत्ती"];
    if (outageTerms.some((t) => text.includes(t))) return "power_cut";

    if (["reading", "meter reading", "रीडिंग", "मीटर रीडिंग"].some((t) => text.includes(t))) return "meter_reading";
    if (["sahi hai", "sahi ba", "galat", "accuracy", "check karo", "सही है", "गलत"].some((t) => text.includes(t))) return "bill_accuracy";
    if (["subsidy", "free unit", "muft", "maafi", "chhoot", "choot", "yojana", "सब्सिडी", "मुफ्त", "माफी"].some((t) => text.includes(t))) return "subsidy_info";
    if (["samjhao", "pura bill", "poora bill", "walkthrough", "line by line", "padho", "समझाओ", "पूरा बिल", "पढ़ो"].some((t) => text.includes(t))) return "walkthrough";
    if (["alert", "warning", "savdhani", "khapat", "अलर्ट", "चेतावनी", "सावधानी"].some((t) => text.includes(t))) return "usage_alert";

    // ── Bill comparison / trend (MUST come before explain_charge and bill_amount) ──
    const compareTrend = [
      "pichhali bar se", "pichli bar se", "pichle se", "pichle mahine se", "pichle bill se",
      "last bar se", "last mahine se", "pichhle se", "pichhale se",
      "last month", "last bar", "last mahine", "pichle mahine ka", "last ka bill",
      "increase hua", "decrease hua", "badh gaya", "kam hua", "badha hai kya",
      "compare karo", "compare kar", "tulna karo", "तुलना करो", "pichle se kitna",
      "kitna badha", "kitna kam", "jyaada hai kya", "zyada hai kya",
      "कितना बढ़ा", "पिछले से", "पिछली बार से", "पिछले महीने से",
    ];
    if (compareTrend.some((t) => text.includes(t))) return "bill_compare";

    // Specific month name query (e.g. "June ka bill", "अक्टूबर का बिल")
    if (extractSpecificMonth(text)) return "bill_month";

    // bill_history: explicit history/record or N-months request (e.g. "पिछले चार महीने का बिल बताओ")
    const hasMonthWord = ["mahine", "mahina", "month", "months", "महीने", "महीना", "महीनों"].some((w) => text.includes(w));
    const reqMonths = extractRequestedMonths(text);
    if (
      (hasMonthWord && (reqMonths > 0 || text.includes("pichle") || text.includes("pichhle") || text.includes("last") || text.includes("पिछले") || text.includes("पिछला"))) ||
      ["history", "itihaas", "purana bill", "record", "इतिहास", "पुराना बिल", "पिछले बिल"].some((t) => text.includes(t))
    ) {
      return "bill_history";
    }

    const explainTerms = ["kyun", "kyu", "kahe", "badha", "badh gail", "zyada", "jyada", "etana", "increase", "explain", "wajah", "क्यों", "काहे", "बढ़ा", "ज्यादा"];
    if (explainTerms.some((t) => text.includes(t))) return "explain_charge";

    const payTerms = ["pay", "payment", "bhar do", "bhar da", "bharo", "bhugtan", "jama", "पे", "पेमेंट", "भुगतान", "भर दो", "जमा"];
    if (payTerms.some((t) => text.includes(t))) return "pay";

    if (["reminder", "remind", "yaad", "alarm", "lagao", "रिमाइंडर", "याद", "लगाओ"].some((t) => text.includes(t))) return "reminder";

    // dueTerms: "last" removed — too ambiguous (hits "last month" etc). Use specific due-date phrases only.
    const dueTerms = ["kab tak", "kab le", "due date", "due kab", "last date", "jama karna", "tarikh", "tareekh", "aakhiri date", "akhiri date", "aakhiri din", "कब तक", "तारीख", "अंतिम", "आखिरी"];
    if (dueTerms.some((t) => text.includes(t))) return "due_date";

    // "kab" alone → due_date, but only if no compare keyword already matched above
    if (text.includes("kab") && !text.includes("month") && !text.includes("mahine") && !text.includes("bar")) return "due_date";

    const billTerms = ["bill", "bijli", "kitna", "kitne", "ketna", "kaatna", "aail", "bhail", "amount", "rupaye", "unit", "बिल", "बिजली", "कितना", "केतना", "रुपये", "यूनिट"];
    if (billTerms.some((t) => text.includes(t))) return "bill_amount";

    const confirmTerms = ["haan", "han", "haau", "yes", "ji", "ok", "okay", "theek", "thik ba", "kar do", "kar da", "हाँ", "हां", "हाऊ", "जी", "ठीक", "कर दो"];
    if (text === "ha" || text === "हा" || confirmTerms.some((t) => text.includes(t))) return "confirm";

    return "unknown";
  }

  // --- Home & Response Views ---
  function renderHome() {
    const data = getActiveData();
    const dates = getDates();
    const firstName = state.userName.trim().split(/\s+/)[0] || "Kartik";
    greetText.textContent =
      state.connectionKey === "home"
        ? `Namaste, ${firstName} ji`
        : `${data.labelHi}`;
    homeAmount.textContent = `Rs ${data.thisMonth.amountDue.toLocaleString("en-IN")}`;
    homeConn.textContent = `Connection ${data.connectionNumber}`;
    homeDuePill.textContent = `${data.dueInDays} din baaki`;
    homeDueDate.textContent = `Due: ${dates.dueDisplay}`;
    switchMeterLabel.textContent = data.id === "home" ? "Ghar" : "Dukaan";
    homeReminderPill.classList.toggle("hidden", !state.reminderSet[state.connectionKey]);
    applyLanguage();
  }

  // --- Chat History Log ---
  function pushToChatLog(userText, botText) {
    if (!userText && !botText) return;
    state.chatHistory.push({ user: userText || "", bot: botText || "" });
  }

  function renderChatLog() {
    if (!chatLog) return;
    chatLog.innerHTML = "";
    if (state.chatHistory.length === 0) return;
    // Show all history turns except the current one (last item rendered live)
    const toShow = state.chatHistory.slice(0, -1); // last item is current turn
    toShow.forEach(({ user, bot }) => {
      const pair = document.createElement("div");
      pair.className = "log-pair";
      if (user) {
        const u = document.createElement("div");
        u.className = "bubble user";
        u.textContent = user;
        pair.appendChild(u);
      }
      if (bot) {
        const b = document.createElement("div");
        b.className = "glass bubble bot";
        const who = document.createElement("div");
        who.className = "who";
        who.textContent = "Awaaz Bill";
        b.appendChild(who);
        b.appendChild(document.createTextNode(bot));
        pair.appendChild(b);
      }
      chatLog.appendChild(pair);
    });
    // Scroll to bottom so newest history is visible
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function goHome(spokenFeedback) {
    stopListening();
    stopSpeaking();
    if (!state.loggedIn) {
      showHeroScreen();
      return;
    }
    // Clear chat history when returning to home (fresh session)
    state.chatHistory = [];
    state.screen = "home";
    state.awaitingConfirmation = null;
    state.awaitingInput = null;

    hideAllScreens();
    homeScreen.classList.remove("hidden");
    updateHeaderControls(false, "Awaaz Bill");
    hideStatusBanner();
    renderHome();

    if (spokenFeedback) speak(spokenFeedback);
  }

  function showResponseView(options) {
    stopSpeaking();
    const data = getActiveData();

    // Push previous turn into chat history before overwriting the current view
    if (state.screen === "response" && state.lastUserQuery) {
      const prevBotText = answerText ? answerText.textContent : "";
      pushToChatLog(state.lastUserQuery, prevBotText);
    }

    state.screen = "response";
    hideAllScreens();
    responseScreen.classList.remove("hidden");
    updateHeaderControls(true, options.title || data.labelHi);
    switchMeterLabel.textContent = data.id === "home" ? "Ghar" : "Dukaan";

    // Render history of past turns
    renderChatLog();

    if (state.lastUserQuery) {
      userBubble.textContent = state.lastUserQuery;
      userBubble.classList.remove("hidden");
    } else {
      userBubble.classList.add("hidden");
    }

    answerText.textContent = options.answerHi;
    successCheckWrap.classList.toggle("hidden", !options.isSuccessScreen);

    const hasRows = options.rows && options.rows.length > 0;
    const hasAmountHead = Boolean(options.detailAmount);
    if (hasRows || hasAmountHead) {
      detailCard.classList.remove("hidden");
      if (hasAmountHead) {
        detailHead.classList.remove("hidden");
        detailLabel.textContent = options.detailLabel || "Amount";
        detailAmount.textContent = options.detailAmount;
        if (options.detailPill) {
          detailPill.textContent = options.detailPill;
          detailPill.classList.remove("hidden");
        } else {
          detailPill.classList.add("hidden");
        }
      } else {
        detailHead.classList.add("hidden");
      }

      detailRows.innerHTML = "";
      if (hasRows) {
        options.rows.forEach((r) => {
          const div = document.createElement("div");
          div.className = "row";
          const valStyle = r.warn ? ' style="color:var(--warn);"' : "";
          div.innerHTML = `<span>${r.label}</span><b${valStyle}>${r.value}</b>`;
          detailRows.appendChild(div);
        });
      }
    } else {
      detailCard.classList.add("hidden");
    }

    if (options.compare) {
      const maxU = Math.max(data.thisMonth.units, data.lastMonth.units, 1);
      prevBarVal.textContent = String(data.lastMonth.units);
      nowBarVal.textContent = String(data.thisMonth.units);
      prevBarFill.style.width = `${Math.round((data.lastMonth.units / maxU) * 100)}%`;
      nowBarFill.style.width = `${Math.round((data.thisMonth.units / maxU) * 100)}%`;
      compareCard.classList.remove("hidden");
    } else {
      compareCard.classList.add("hidden");
    }

    if (options.walkthroughSteps) {
      walkthroughList.innerHTML = "";
      options.walkthroughSteps.forEach((s, idx) => {
        const li = document.createElement("li");
        li.className = "walkthrough-item";
        li.dataset.stepIndex = String(idx);
        li.innerHTML = `<span>${s.label}</span><b>${s.value}</b>`;
        walkthroughList.appendChild(li);
      });
      walkthroughList.classList.remove("hidden");
    } else {
      walkthroughList.classList.add("hidden");
    }

    if (options.historyItems) {
      historyList.innerHTML = "";
      options.historyItems.forEach((h) => {
        const li = document.createElement("li");
        li.className = "history-item";
        li.innerHTML = `<div><div>${h.month}</div><div class="small">${h.units} units · Paid ${h.paidDate}</div></div><b>Rs ${h.amount.toLocaleString("en-IN")}</b>`;
        historyList.appendChild(li);
      });
      historyList.classList.remove("hidden");
    } else {
      historyList.classList.add("hidden");
    }

    if (options.tip) {
      tipBox.textContent = options.tip;
      tipBox.classList.remove("hidden");
    } else {
      tipBox.classList.add("hidden");
    }
    simTag.classList.toggle("hidden", !options.showSimTag);

    if (options.followUpHi) {
      followUpBubble.textContent = options.followUpHi;
      followUpBubble.classList.remove("hidden");
    } else {
      followUpBubble.classList.add("hidden");
    }

    const showH = Boolean(options.showHelpline);
    const showS = Boolean(options.showShareReceipt);
    const showW = Boolean(options.showWalkthroughBtn);
    helplineLink.classList.toggle("hidden", !showH);
    shareReceiptBtn.classList.toggle("hidden", !showS);
    walkthroughBtn.classList.toggle("hidden", !showW);
    extraActions.classList.toggle("hidden", !showH && !showS && !showW);
    fallbackBtns.classList.toggle("hidden", !options.showFallback);

    if (options.primaryLabel) {
      primaryActionBtn.textContent = options.primaryLabel;
      secondaryActionBtn.textContent = options.secondaryLabel || "Nahi";
      secondaryActionBtn.classList.toggle("hidden", options.hideSecondary === true);
      primaryActionBtn.onclick = options.onPrimary;
      secondaryActionBtn.onclick = options.onSecondary || function () { handleUserInput("nahi"); };
      actionRow.classList.remove("hidden");
    } else {
      actionRow.classList.add("hidden");
    }

    if (!options.skipAutoSpeak) {
      const fullSpeech = options.followUpSpeech
        ? `${options.speechHi} ${options.followUpSpeech}`
        : options.speechHi;
      const shouldAutoListen = Boolean(options.followUpSpeech || options.autoListen);
      speak(fullSpeech, null, shouldAutoListen);
    }
  }

  // --- Feature Handlers ---
  function handleBillAmount() {
    const data = getActiveData();
    const dates = getDates();
    const lang = getLang();
    state.awaitingConfirmation = "reminder";
    state.awaitingInput = null;
    const amt = data.thisMonth.amountDue;

    const copy = {
      hi: {
        title: "आपका बिल",
        answer: `आपका बिजली बिल ₹${amt.toLocaleString("en-IN")} है। ${data.dueInDays} दिन में (${dates.dueDisplay} तक) भरना है।`,
        speech: `${state.userName} जी, इस महीने आपका बिजली बिल ${amt} रुपये है, और आखिरी तारीख ${dates.dueSpeech} है।`,
        followUp: "क्या मैं रिमाइंडर सेट कर दूँ?",
        primary: "हाँ, रिमाइंडर",
        secondary: "नहीं",
      },
      en: {
        title: "Your Bill",
        answer: `Your electricity bill is Rs ${amt.toLocaleString("en-IN")}. It is due in ${data.dueInDays} days (${dates.dueDisplay}).`,
        speech: `${state.userName}, your electricity bill this month is ${amt} rupees, due on ${dates.dueDisplay}.`,
        followUp: "Should I set a reminder for you?",
        primary: "Yes, remind me",
        secondary: "No",
      },
      hinglish: {
        title: "Aapka bill",
        answer: `Aapka bill Rs ${amt.toLocaleString("en-IN")} hai. ${data.dueInDays} din mein dena hai, ${dates.dueDisplay} tak.`,
        speech: `${state.userName} ji, is mahine aapka bijli bill ${amt} rupaye hai, aur aakhiri tareekh ${dates.dueSpeech} hai.`,
        followUp: "Reminder lagaun? Ya bill ka kaaran sunein?",
        primary: "Haan, reminder",
        secondary: "Nahi",
      },
    }[lang];

    showResponseView({
      title: copy.title,
      answerHi: copy.answer,
      speechHi: copy.speech,
      compare: true,
      showWalkthroughBtn: true,
      followUpHi: copy.followUp,
      followUpSpeech: copy.followUp,
      primaryLabel: copy.primary,
      secondaryLabel: copy.secondary,
      onPrimary: () => handleUserInput("haan"),
    });
  }

  function handleDueDate() {
    const data = getActiveData();
    const dates = getDates();
    state.awaitingConfirmation = "reminder";
    state.awaitingInput = null;
    showResponseView({
      title: "Aakhiri tareekh",
      answerHi: `Aapka bill ${data.dueInDays} din mein, yani ${dates.dueDisplay} tak bharna hai.`,
      speechHi: `Aapka bill ${data.dueInDays} din mein, yani ${dates.dueSpeech} tak bharna hai.`,
      detailLabel: "Due Date",
      detailAmount: dates.dueDisplay,
      detailPill: `${data.dueInDays} din baaki`,
      rows: [
        { label: "Connection", value: data.connectionNumber },
        { label: "Amount", value: `Rs ${data.thisMonth.amountDue.toLocaleString("en-IN")}` },
      ],
      followUpHi: "Kya main 2 din pehle ka reminder set kar doon?",
      followUpSpeech: "Kya main 2 din pehle ka reminder set kar doon?",
      primaryLabel: "Haan, reminder",
      secondaryLabel: "Nahi",
      onPrimary: () => handleUserInput("haan"),
    });
  }

  function askReminderConfirm() {
    // Ask before setting — user must say "Haan" to confirm
    const dates = getDates();
    state.awaitingConfirmation = "reminder";
    state.awaitingInput = null;
    showResponseView({
      title: "Reminder lagaun?",
      answerHi: `${dates.dueDisplay} se 2 din pehle (${dates.reminderDisplay}) ko reminder lagaun?`,
      speechHi: `${dates.reminderSpeech} se do din pehle reminder lagaun?`,
      detailLabel: "Reminder Date",
      detailAmount: dates.reminderDisplay,
      detailPill: "2 din pehle",
      rows: [
        { label: "Bill Due Date", value: dates.dueDisplay },
      ],
      followUpHi: "Haan bolein reminder lagane ke liye.",
      primaryLabel: "Haan, lagao",
      secondaryLabel: "Nahi",
      onPrimary: () => handleSetReminder(),
    });
  }

  function handleSetReminder() {
    const dates = getDates();
    state.reminderSet[state.connectionKey] = true;
    state.awaitingConfirmation = "pay_offer";
    state.awaitingInput = null;
    apiCall("POST", "/api/reminders", { connectionKey: state.connectionKey, enabled: true });
    showResponseView({
      title: "Reminder set ✓",
      answerHi: `Reminder set: 2 din pehle. ${dates.reminderDisplay} ko aapko yaad dilaya jayega.`,
      speechHi: `Theek hai, ${dates.reminderSpeech} ka reminder set ho gaya hai. Ye aakhiri tareekh se 2 din pehle hai.`,
      detailLabel: "Reminder Date",
      detailAmount: dates.reminderDisplay,
      detailPill: "2 din pehle",
      rows: [
        { label: "Bill Due Date", value: dates.dueDisplay },
        { label: "Status", value: "Reminder set (simulated)" },
      ],
      followUpHi: "Kya aap abhi bill pay karna chahengi?",
      followUpSpeech: "Kya aap abhi bill pay karna chahengi?",
      primaryLabel: "Haan, pay karein",
      secondaryLabel: "Nahi",
      onPrimary: () => handleUserInput("haan"),
    });
  }

  function handleExplainCharge() {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    const diff = data.thisMonth.units - data.lastMonth.units;
    showResponseView({
      title: "Bill kyun badha?",
      answerHi: `Is mahine ${diff} units zyada use hue. ${data.explanationNoteHi}`,
      speechHi: `Is mahine ${diff} units zyada use hue. ${data.explanationNoteHi}`,
      rows: [
        { label: "Pichle mahine", value: `${data.lastMonth.units} units · Rs ${data.lastMonth.amountDue}` },
        { label: "Is mahine", value: `${data.thisMonth.units} units · Rs ${data.thisMonth.amountDue}` },
        { label: "Farq", value: `+${diff} units`, warn: true },
      ],
      tip: `Tip: ${data.usageAlert.messageHi}`,
      primaryLabel: "Pay karein",
      secondaryLabel: "Cancel",
      onPrimary: () => handlePayRequest(),
    });
  }

  function handleBillCompare() {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = null;

    // Build month-by-month trend: history oldest→newest + current
    const all = [...data.history].reverse(); // oldest first
    const current = { month: "Is mahine", units: data.thisMonth.units, amount: data.thisMonth.amountDue };
    all.push(current);

    const prev = data.history[0]; // most recent past month
    const unitDiff = data.thisMonth.units - prev.units;
    const amtDiff  = data.thisMonth.amountDue - prev.amount;
    const pct      = Math.abs(Math.round((unitDiff / prev.units) * 100));
    const trend    = unitDiff > 0 ? "↑ Badh raha hai" : unitDiff < 0 ? "↓ Kam hua hai" : "→ Same hai";
    const trendSpeech = unitDiff > 0
      ? `Haan, bill badha hai. Pichli baar se ${Math.abs(unitDiff)} units aur ${Math.abs(amtDiff)} rupaye zyada hai.`
      : unitDiff < 0
        ? `Nahi, bill kam hua hai. Pichli baar se ${Math.abs(unitDiff)} units aur ${Math.abs(amtDiff)} rupaye kam hai.`
        : "Bill pichle mahine jaisa hi hai.";

    const whyNote = unitDiff > 15
      ? `Itna badha isliye: ${data.explanationNoteHi}`
      : unitDiff < -10
        ? "Usage kaafi theek raha, is mahine kharcha kam hua."
        : "Usage normal range mein hai.";

    const rows = all.map((h) => ({
      label: h.month,
      value: `${h.units} units · Rs ${h.amount}`,
      warn: h === current && unitDiff > 0,
    }));
    rows.push({ label: "Trend", value: trend });
    rows.push({ label: "Pichli baar se farq", value: `${unitDiff > 0 ? "+" : ""}${unitDiff} units  |  Rs ${amtDiff > 0 ? "+" : ""}${amtDiff}`, warn: amtDiff > 0 });

    showResponseView({
      title: `Bill ${unitDiff >= 0 ? "Badha" : "Kam Hua"} (${pct}%)`,
      answerHi: `${trendSpeech} ${whyNote}`,
      speechHi: `${trendSpeech} ${whyNote}`,
      rows,
      tip: `Avg (${data.history.length} mahine): ${Math.round(data.history.reduce((s, h) => s + h.units, 0) / data.history.length)} units per mahine`,
      primaryLabel: "Bill kyun badha?",
      secondaryLabel: "Pay karein",
      onPrimary: () => handleExplainCharge(),
      onSecondary: () => handlePayRequest(),
    });
  }

  function handleWalkthrough() {
    const data = getActiveData();
    const dates = getDates();
    state.awaitingConfirmation = "reminder";
    state.awaitingInput = null;
    const steps = [
      { label: "1. Meter", value: data.labelHi, speech: `Pehli line: Ye ${data.labelHi} ka bill hai.` },
      { label: "2. Khapat", value: `${data.thisMonth.units} units`, speech: `Doosri line: Is mahine ${data.thisMonth.units} units bijli chali.` },
      { label: "3. Unit charge", value: `Rs ${data.thisMonth.energyCharge}`, speech: `Teesri line: Units ka kharch ${data.thisMonth.energyCharge} rupaye hai.` },
      { label: "4. Fixed charge", value: `Rs ${data.thisMonth.fixedCharge}`, speech: `Chauthi line: Meter kiraya ${data.thisMonth.fixedCharge} rupaye hai.` },
      { label: "5. Kul bill", value: `Rs ${data.thisMonth.amountDue}`, speech: `Aakhiri line: Kul bill ${data.thisMonth.amountDue} rupaye hai, ${dates.dueSpeech} tak bharna hai.` },
    ];

    showResponseView({
      title: "Pura bill",
      answerHi: "Har line ek-ek karke suniye.",
      walkthroughSteps: steps,
      followUpHi: "Kya main reminder set kar doon?",
      primaryLabel: "Haan, reminder",
      secondaryLabel: "Nahi",
      onPrimary: () => handleUserInput("haan"),
      skipAutoSpeak: true,
    });

    const runId = ++state.walkthroughRunId;
    const items = walkthroughList.querySelectorAll(".walkthrough-item");
    function playStep(i) {
      if (runId !== state.walkthroughRunId) return;
      items.forEach((el, idx) => el.classList.toggle("active-step", idx === i));
      if (i >= steps.length) {
        speak("Kya main reminder set kar doon?");
        return;
      }
      speak(steps[i].speech, () => {
        if (runId === state.walkthroughRunId) playStep(i + 1);
      });
    }
    playStep(0);
  }

  function extractRequestedMonths(raw) {
    const text = (raw || "").toLowerCase();
    const digitMatch = text.match(/(?:^|[^\d])([1-6])(?:[^\d]|$)/);
    if (digitMatch) return parseInt(digitMatch[1], 10);
    const hasWord = (w) => new RegExp(`(^|[\\s,।.])${w}($|[\\s,।.])`, "i").test(text);
    const wordMap = [
      [["ek", "one", "एक", "१"], 1],
      [["do", "two", "दो", "२"], 2],
      [["teen", "tin", "three", "तीन", "३"], 3],
      [["char", "chaar", "four", "चार", "४"], 4],
      [["paanch", "panch", "five", "पांच", "पाँच", "५"], 5],
      [["chhah", "che", "chhe", "six", "छह", "छे", "६"], 6],
    ];
    for (const [words, num] of wordMap) {
      if (words.some((w) => hasWord(w))) return num;
    }
    return 0;
  }

  function extractSpecificMonth(raw) {
    const text = (raw || "").toLowerCase();
    const months = [
      { key: "October", terms: ["october", "oct", "अक्टूबर"] },
      { key: "September", terms: ["september", "sep", "sept", "सितंबर", "सितम्बर"] },
      { key: "August", terms: ["august", "aug", "अगस्त"] },
      { key: "July", terms: ["july", "jul", "जुलाई"] },
      { key: "June", terms: ["june", "jun", "जून"] },
      { key: "May", terms: ["may", "मई"] },
    ];
    for (const m of months) {
      if (m.terms.some((t) => text.includes(t))) return m.key;
    }
    return null;
  }

  function handleBillHistory(rawText) {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    const requested = extractRequestedMonths(rawText);
    const count = requested > 0 ? Math.min(requested, data.history.length) : data.history.length;
    const items = data.history.slice(0, count);
    const parts = items.map((h) => `${h.month} mein ${h.amount} rupaye`);
    showResponseView({
      title: `Pichle ${count} mahine`,
      answerHi: `Pichle ${count} mahine ka bill record (${data.labelHi}):`,
      speechHi: `Pichle ${count} mahine ka bill: ${parts.join(", ")}.`,
      historyItems: items,
      primaryLabel: "Home par jayein",
      hideSecondary: true,
      onPrimary: () => goHome(),
    });
  }

  function handleSpecificMonthBill(rawText) {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    const monthName = extractSpecificMonth(rawText);
    const entry = data.history.find((h) => h.month === monthName);
    if (!entry) {
      handleBillHistory("");
      return;
    }
    showResponseView({
      title: `${entry.month} ka bill`,
      answerHi: `${entry.month} mein ${data.labelHi} ka bill Rs ${entry.amount.toLocaleString("en-IN")} tha (${entry.units} units).`,
      speechHi: `${entry.month} mein aapka bill ${entry.amount} rupaye tha, kul ${entry.units} units kharch hue the.`,
      detailLabel: `${entry.month} Bill`,
      detailAmount: `Rs ${entry.amount.toLocaleString("en-IN")}`,
      detailPill: "Paid",
      rows: [
        { label: "Connection", value: data.connectionNumber },
        { label: "Units", value: `${entry.units} units` },
        { label: "Paid Date", value: entry.paidDate },
      ],
      primaryLabel: "Pura 6-month record",
      secondaryLabel: "Home",
      onPrimary: () => handleBillHistory(""),
      onSecondary: () => goHome(),
    });
  }

  function handleUsageAlert() {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    showResponseView({
      title: "Usage Alert",
      answerHi: data.usageAlert.messageHi,
      speechHi: data.usageAlert.speechHi,
      detailLabel: data.usageAlert.titleHi,
      detailAmount: `+${data.usageAlert.percentRise}%`,
      primaryLabel: "Home par jayein",
      hideSecondary: true,
      onPrimary: () => goHome(),
    });
  }

  function handleMeterReading(rawText) {
    const data = getActiveData();
    const digits = extractDigits(rawText);
    const prev = data.previousMeterReading;
    if (!digits || digits.length < 3) {
      state.awaitingInput = "meter_reading";
      showResponseView({
        title: "Meter Reading",
        answerHi: `Pichli reading ${prev} thi. Apne meter par dikh raha naya number bolein (jaise ${prev + 186}).`,
        speechHi: `Pichli reading ${prev} thi. Meter ka naya number bolein.`,
        rows: [{ label: "Pichli reading", value: String(prev) }],
        autoListen: true,
      });
      return;
    }
    const newVal = parseInt(digits, 10);
    if (newVal < prev) {
      state.awaitingInput = "meter_reading";
      showResponseView({
        title: "Meter Reading",
        answerHi: `${newVal} pichli reading (${prev}) se kam hai. Sahi number dobara bolein.`,
        speechHi: "Ye number pichli reading se kam hai. Sahi number bolein.",
      });
      return;
    }
    state.awaitingInput = null;
    const used = newVal - prev;
    apiCall("POST", "/api/meter-reading", { connectionKey: state.connectionKey, reading: newVal });
    showResponseView({
      title: "Reading Submitted",
      answerHi: `Reading ${newVal} darj ho gayi (simulated). Is baar ${used} units kharch hui hain.`,
      speechHi: `Dhanyavaad! Nayi reading ${newVal} darj ho gayi hai. Kul ${used} units kharch hui hain.`,
      detailLabel: "Nayi Reading",
      detailAmount: String(newVal),
      rows: [
        { label: "Pichli reading", value: String(prev) },
        { label: "Kul units", value: `${used} units` },
      ],
      primaryLabel: "Home par jayein",
      hideSecondary: true,
      onPrimary: () => goHome(),
    });
  }

  function handlePowerCut() {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    showResponseView({
      title: "Bijli Status",
      answerHi: `${data.area} mein ${data.outage.statusHi}. Bijli ${data.outage.restoreTimeHi} aane ki ummeed hai.`,
      speechHi: `${data.area} mein marammat chal rahi hai. Bijli ${data.outage.restoreTimeHi} aane ki ummeed hai.`,
      detailLabel: "Expected Restore",
      detailAmount: data.outage.restoreTimeHi,
      rows: [{ label: "Area", value: data.area }],
      showHelpline: true,
    });
  }

  function handleBillAccuracy() {
    const data = getActiveData();
    const billed = data.thisMonth.units;
    const usual = data.usualUnitsAvg;
    const pct = Math.round(((billed - usual) / usual) * 100);
    const high = pct >= 25;
    showResponseView({
      title: "Bill Jaanch",
      answerHi: high
        ? `Aapka bill aam khapat (${usual} units) se ${pct}% zyada hai (${billed} units). Agar zyada bijli nahi chali to 1912 par shikayat karein.`
        : `Aapka bill (${billed} units) aam khapat (${usual} units) ke paas hai aur sahi lagta hai.`,
      speechHi: high
        ? `Ye bill aam khapat se ${pct} pratishat zyada hai. Zaroorat ho to 1912 par shikayat kar sakti hain.`
        : "Aapka bill sahi lagta hai.",
      rows: [
        { label: "Aam khapat", value: `${usual} units` },
        { label: "Is mahine", value: `${billed} units`, warn: high },
      ],
      showHelpline: high,
    });
  }

  function handleSubsidyInfo() {
    const data = getActiveData();
    state.awaitingConfirmation = "subsidy_check";
    showResponseView({
      title: "Subsidy Jankari",
      answerHi: `Gharelu meter par 200 units se kam khapat par subsidy mil sakti hai. Aapke ghar ki khapat ${data.thisMonth.units} units hai.`,
      speechHi: "Gharelu meter par 200 units se kam khapat par subsidy mil sakti hai. Kya main iska tarika bataoon?",
      followUpHi: "Kya main aavedan ka tarika bataoon?",
      followUpSpeech: "Kya main aavedan ka tarika bataoon?",
      primaryLabel: "Haan, batayein",
      secondaryLabel: "Nahi",
      onPrimary: () => handleUserInput("haan"),
    });
  }

  function handleSubsidyProcess() {
    state.awaitingConfirmation = null;
    showResponseView({
      title: "Subsidy Tarika",
      answerHi: "Apna Aadhaar card aur purana bijli bill lekar nazdeeki Bijli Kendra ya Jan Seva Kendra par form bharein.",
      speechHi: "Apna Aadhaar card aur purana bill lekar nazdeeki Bijli Kendra par jayein aur gharelu subsidy form bharein.",
      showHelpline: true,
    });
  }

  function handleShareReceipt() {
    const data = getActiveData();
    const txn = state.lastTxnId || "SIM-88231";
    showResponseView({
      title: "Receipt Bheji Gayi",
      answerHi: `Parivar / WhatsApp par receipt bhej di gayi hai (Simulated): ${state.userName}, Rs ${data.thisMonth.amountDue}, ID ${txn}.`,
      speechHi: "Aapki payment ki receipt parivar ke WhatsApp par bhej di gayi hai.",
      primaryLabel: "Home par jayein",
      hideSecondary: true,
      onPrimary: () => goHome(),
    });
  }

  function handleSafetyAlert() {
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    showResponseView({
      title: "Suraksha Alert",
      answerHi: "1. Turant main switch band karein. 2. Paani bilkul na daalein. 3. Taar ko haath na lagaayein aur ghar se bahar aa jayein.",
      speechHi: "Savdhaan! Turant main switch band karein. Paani bilkul na daalein aur taar ko haath na lagaayein. 1912 par call karein.",
      showHelpline: true,
    });
  }

  function handlePayRequest() {
    const data = getActiveData();
    const dates = getDates();
    state.awaitingConfirmation = "pay";
    state.awaitingInput = null;
    const amt = data.thisMonth.amountDue;
    showResponseView({
      title: "Payment",
      answerHi: `Kya main Rs ${amt.toLocaleString("en-IN")} pay kar doon?`,
      speechHi: `Aapka bill ${amt} rupaye hai. Kya main ye amount pay kar doon?`,
      detailLabel: "Amount",
      detailAmount: `Rs ${amt.toLocaleString("en-IN")}`,
      rows: [
        { label: "Connection", value: data.connectionNumber },
        { label: "Tareekh", value: dates.todayDisplay },
      ],
      tip: 'Aapke "Haan" bolne ya button dabane ke baad hi payment hoga.',
      primaryLabel: "Haan, pay karein",
      secondaryLabel: "Nahi",
      onPrimary: () => handleUserInput("haan"),
    });
  }

  function handlePayPinPrompt() {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = "pay_pin";
    showResponseView({
      title: "Voice PIN",
      answerHi: `Suraksha ke liye apna 4 number ka PIN bolein ya likhein. (Demo PIN: ${data.demoPin})`,
      speechHi: "Suraksha ke liye apna chaar number ka pin bolein.",
      detailLabel: "Demo PIN",
      detailAmount: data.demoPin,
      autoListen: true,
    });
  }

  function handlePayPinCheck(rawText) {
    const data = getActiveData();
    const digits = extractDigits(rawText);
    if (digits === data.demoPin) {
      state.awaitingInput = null;
      apiCall("POST", "/api/payments", { connectionKey: state.connectionKey, pin: digits }).then((res) => {
        if (res && res.transaction && res.transaction.txnId) {
          state.lastTxnId = res.transaction.txnId;
        }
      });
      handlePaySuccess();
    } else {
      state.awaitingInput = "pay_pin";
      showResponseView({
        title: "PIN Galat",
        answerHi: `PIN sahi nahi hai. Kripya ${data.demoPin} bolein ya 'Nahi' bolkar radd karein.`,
        speechHi: "Pin galat hai. Kripya sahi pin dobara bolein.",
      });
    }
  }

  function handlePaySuccess() {
    const data = getActiveData();
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    const amt = data.thisMonth.amountDue;
    const fakeTxn = "SIM-" + Math.floor(10000 + Math.random() * 90000);
    state.lastTxnId = fakeTxn;
    showResponseView({
      title: "Ho gaya",
      isSuccessScreen: true,
      answerHi: "Aapka bill safaltapoorvak bhar diya gaya hai.",
      speechHi: "Payment ho gaya hai. Dhanyavaad. Ye sirf ek demo payment hai.",
      rows: [
        { label: "Amount", value: `Rs ${amt.toLocaleString("en-IN")}` },
        { label: "Transaction ID", value: fakeTxn },
        { label: "Reminder", value: state.reminderSet[state.connectionKey] ? "Set (simulated)" : "Optional" },
      ],
      showSimTag: true,
      showShareReceipt: true,
      primaryLabel: "Home par jayein",
      hideSecondary: true,
      onPrimary: () => goHome(),
    });
  }

  function handleConfirm() {
    if (state.awaitingConfirmation === "reminder") handleSetReminder();
    else if (state.awaitingConfirmation === "pay_offer") handlePayRequest();
    else if (state.awaitingConfirmation === "pay") handlePayPinPrompt();
    else if (state.awaitingConfirmation === "subsidy_check") handleSubsidyProcess();
    else {
      showResponseView({
        title: "Sahayata",
        answerHi: "Kripya batayein aap kya jaanna chahti hain? Jaise: Bill kitna hai, Bijli kab aayegi, ya Pay kar do.",
        speechHi: "Kripya batayein aap kya jaanna chahti hain?",
        showFallback: true,
      });
    }
  }

  function handleUnknown() {
    state.awaitingConfirmation = null;
    state.awaitingInput = null;
    showResponseView({
      title: "Phir se bolein",
      answerHi: "Maaf kijiye, samajh nahi aaya. Phir se boliye, ya neeche diye buttons dabayein.",
      speechHi: "Maaf kijiye, samajh nahi aaya. Phir se boliye.",
      showFallback: true,
    });
  }

  function handleUserInput(rawText) {
    const clean = rawText.trim();
    if (!clean) return;
    state.lastUserQuery = clean;
    hideStatusBanner();

    const intent = parseIntent(clean);
    if (intent === "cancel") {
      const isDecliningFollowup = state.screen === "response" && state.awaitingConfirmation;
      state.awaitingConfirmation = null;
      if (isDecliningFollowup) {
        showResponseView({
          title: "Theek hai",
          answerHi: "Theek hai, kuch nahi kiya gaya. Kuch aur poochhein ya home par jayein.",
          speechHi: "Theek hai, kuch nahi kiya gaya.",
          primaryLabel: "Home par jayein",
          hideSecondary: true,
          onPrimary: () => goHome(),
        });
      } else {
        goHome("Theek hai.");
      }
      return;
    }
    if (intent === "safety_alert") {
      handleSafetyAlert();
      return;
    }
    if (state.awaitingInput === "pay_pin") {
      handlePayPinCheck(clean);
      return;
    }
    if (state.awaitingInput === "meter_reading") {
      handleMeterReading(clean);
      return;
    }

    switch (intent) {
      case "share_receipt": handleShareReceipt(); break;
      case "switch_shop":
        if (!state.savedMeters.includes("shop")) state.savedMeters.push("shop");
        state.connectionKey = "shop";
        saveAccount();
        handleBillAmount();
        break;
      case "switch_home":
        state.connectionKey = "home";
        saveAccount();
        handleBillAmount();
        break;
      case "power_cut": handlePowerCut(); break;
      case "meter_reading": handleMeterReading(clean); break;
      case "bill_accuracy": handleBillAccuracy(); break;
      case "subsidy_info": handleSubsidyInfo(); break;
      case "walkthrough": handleWalkthrough(); break;
      case "bill_history": handleBillHistory(clean); break;
      case "bill_month": handleSpecificMonthBill(clean); break;
      case "usage_alert": handleUsageAlert(); break;
      case "confirm": handleConfirm(); break;
      case "bill_amount": handleBillAmount(); break;
      case "bill_compare": handleBillCompare(); break;
      case "due_date": handleDueDate(); break;
      case "reminder": askReminderConfirm(); break;
      case "explain_charge": handleExplainCharge(); break;
      case "pay": handlePayRequest(); break;
      default: handleUnknown(); break;
    }
  }

  // --- Hero, Auth & Profile Listeners ---
  langCardBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang") || "hinglish";
      saveAccount();
      showHeroScreen();
    });
  });

  langMiniBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang") || "hinglish";
      saveAccount();
      applyLanguage();
    });
  });

  langToggleBtn.addEventListener("click", () => {
    const order = ["hi", "en", "hinglish"];
    const nextIdx = (order.indexOf(getLang()) + 1) % order.length;
    state.lang = order[nextIdx];
    saveAccount();
    applyLanguage();
  });

  startBtn.addEventListener("click", () => showAuthScreen("signup"));
  heroLoginLink.addEventListener("click", () => showAuthScreen("login"));
  tabSignup.addEventListener("click", () => showAuthScreen("signup"));
  tabLogin.addEventListener("click", () => showAuthScreen("login"));

  connHelpBtn.addEventListener("click", () => {
    const isHidden = connHelpBox.classList.contains("hidden");
    connHelpBox.classList.toggle("hidden", !isHidden);
    connHelpBtn.setAttribute("aria-expanded", String(isHidden));
    if (isHidden) {
      speak(
        "Aapka connection number purane bijli bill ke upar Account ID ya Consumer Number ke paas likha hota hai. Ye das se barah anko ka hota hai."
      );
    } else {
      stopSpeaking();
    }
  });

  voiceConnBtn.addEventListener("click", () => {
    captureVoiceToField(signupConn, () => {
      verifyConnBtn.click();
    });
  });

  verifyConnBtn.addEventListener("click", () => {
    const matched = lookupConnectionByNumber(signupConn.value);
    verifyBillName.textContent = matched.consumerName;
    verifyBillMeta.textContent = `${matched.labelHi} • ${matched.area}`;
    verifyResultBox.classList.remove("hidden");
    speak(`Connection verify ho gaya. Bill par naam ${matched.consumerName} hai.`);
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const matched = lookupConnectionByNumber(signupConn.value);
    state.userName = signupName.value.trim() || matched.consumerName;
    state.userMobile = signupMobile.value.trim() || "9876543210";
    state.savedMeters = [matched.id];
    state.connectionKey = matched.id;
    state.loggedIn = true;
    saveAccount();
    apiCall("POST", "/api/auth/signup", {
      name: state.userName,
      mobile: state.userMobile,
      connectionNumber: signupConn.value,
      lang: state.lang,
    });
    goHome(`Namaste ${state.userName} ji. Aapka account ban gaya hai.`);
  });

  sendOtpBtn.addEventListener("click", () => {
    loginOtp.value = "1234";
    apiCall("POST", "/api/auth/send-otp", { mobile: loginMobile.value.trim() || "9876543210" });
    showStatusBanner("Demo OTP: 1234 bhej diya gaya hai.", "Demo OTP: 1234 pre-filled.");
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (loginOtp.value.trim() !== "1234") {
      showStatusBanner("Galat OTP. Demo code 1234 daalein.", "Invalid OTP. Please enter demo code 1234.");
      return;
    }
    state.userMobile = loginMobile.value.trim() || "9876543210";
    state.loggedIn = true;
    if (!state.savedMeters.length) state.savedMeters = ["home"];
    saveAccount();
    apiCall("POST", "/api/auth/login", { mobile: state.userMobile, otp: loginOtp.value.trim() });
    goHome(`Namaste ${state.userName} ji.`);
  });

  profileAvatarBtn.addEventListener("click", showProfileScreen);

  saveMobileBtn.addEventListener("click", () => {
    const nextMob = changeMobileInput.value.trim();
    if (nextMob.length < 10) {
      showStatusBanner("Sahi 10-digit mobile number daalein.", "Please enter a valid 10-digit mobile number.");
      return;
    }
    state.userMobile = nextMob;
    saveAccount();
    apiCall("PATCH", "/api/profile", { mobile: nextMob });
    profileMobileDisplay.textContent = `Mobile: ${state.userMobile}`;
    showStatusBanner("Mobile number badal diya gaya.", "Mobile number updated.");
  });

  voiceAddMeterBtn.addEventListener("click", () => {
    captureVoiceToField(addMeterConn);
  });

  addMeterBtn.addEventListener("click", () => {
    const rawConn = addMeterConn.value.trim();
    if (!rawConn) {
      showStatusBanner(
        "Kripya meter number daalein ya mic se bolein.",
        "Please enter or speak a meter number first."
      );
      return;
    }
    const matched = lookupConnectionByNumber(rawConn);
    addMeterVerifyName.textContent = `${matched.consumerName} (${matched.labelHi})`;
    addMeterVerifyBox.classList.remove("hidden");
    if (!state.savedMeters.includes(matched.id)) {
      state.savedMeters.push(matched.id);
    }
    state.connectionKey = matched.id;
    addMeterConn.value = "";
    saveAccount();
    apiCall("POST", "/api/connections/add", { connectionNumber: rawConn });
    showProfileScreen();
    showStatusBanner(
      `${matched.labelHi} meter joda gaya.`,
      `${matched.labelHi} connection verified & added.`
    );
  });

  logoutBtn.addEventListener("click", () => {
    state.loggedIn = false;
    state.lang = null;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_e) {}
    showLangScreen();
  });

  // --- Core App Listeners ---
  micBtn.addEventListener("click", startListening);
  responseMicBtn.addEventListener("click", startListening);
  backBtn.addEventListener("click", () => {
    if (state.screen === "auth") showHeroScreen();
    else goHome();
  });

  switchMeterBtn.addEventListener("click", () => {
    if (state.savedMeters.length < 2) return;
    const idx = state.savedMeters.indexOf(state.connectionKey);
    state.connectionKey = state.savedMeters[(idx + 1) % state.savedMeters.length];
    saveAccount();
    if (state.screen === "home") renderHome();
    else handleBillAmount();
  });

  muteBtn.addEventListener("click", () => {
    state.isMuted = !state.isMuted;
    muteBtn.setAttribute("aria-pressed", String(state.isMuted));
    muteIconOn.classList.toggle("hidden", state.isMuted);
    muteIconOff.classList.toggle("hidden", !state.isMuted);
    if (state.isMuted) stopSpeaking();
  });

  replayBtn.addEventListener("click", () => {
    if (state.lastSpokenText) speak(state.lastSpokenText);
  });

  walkthroughBtn.addEventListener("click", handleWalkthrough);
  shareReceiptBtn.addEventListener("click", handleShareReceipt);

  // ✕ Close button on listening screen → go back (home or last response)
  listenCloseBtn.addEventListener("click", () => {
    stopListening();
    stopSpeaking();
    if (state.prevScreen === "response") {
      // Re-show the response screen (already rendered, just switch back)
      state.screen = "response";
      hideAllScreens();
      responseScreen.classList.remove("hidden");
    } else {
      goHome("Sunna rok diya.");
    }
  });

  actionTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const q = tile.getAttribute("data-query");
      if (q) handleUserInput(q);
    });
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.getAttribute("data-query");
      if (q) handleUserInput(q);
    });
  });

  function toggleTextDrawer() {
    const isHidden = textForm.classList.contains("hidden");
    textForm.classList.toggle("hidden", !isHidden);
    if (isHidden) textInput.focus();
  }

  toggleTextLink.addEventListener("click", toggleTextDrawer);
  toggleTextLink2.addEventListener("click", toggleTextDrawer);

  textForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = textInput.value.trim();
    if (!val) return;
    textInput.value = "";
    textForm.classList.add("hidden");
    handleUserInput(val);
  });

  // --- Boot ---
  loadAccount();
  syncWithBackend();
  if (state.loggedIn) {
    goHome();
  } else if (state.lang) {
    showHeroScreen();
  } else {
    showLangScreen();
  }
})();
