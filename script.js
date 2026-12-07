/* =========================================================
   TÙY CHỈNH NỘI DUNG TẠI ĐÂY (Rất dễ sửa!)
   ========================================================= */
const CONFIG = {
  // Tài khoản & mật khẩu (so sánh tài khoản không phân biệt hoa/thường để tiện nhập trên điện thoại)
  validUsername: "HuyenTram",
  validPassword: "ngoanxinhiu",

  // Nội dung bức thư
  letterContent: `Gửi bé Trâm - công chúa nhỏ của anh 🌸

Chúc mừng sinh nhật em! Cảm ơn em vì đã xuất hiện, mang theo thật nhiều nụ cười, sự dịu dàng và những khoảnh khắc ngọt ngào nhất đến với anh.

Tuổi mới chúc công chúa của anh luôn xinh đẹp rạng rỡ như những bông hoa, lúc nào cũng vui vẻ, bình an và được yêu thương thật nhiều. Mọi điều em ước mong đều sẽ thành sự thật, còn việc đồng hành, thương và chiều chuộng em thì cứ để anh lo!

Yêu em 💕`,

  // 4 lựa chọn quà (chỉ khi chọn "Cả 3" mới qua trang cuối)
  giftOptions: [
    { id: "love", emoji: "❤️", title: "1. Yêu anh", message: "Em không thương anh hả 🥺" },
    { id: "care", emoji: "🥰", title: "2. Thương anh", message: "Em không yêu anh hả 🥺" },
    { id: "secret", emoji: "🎁", title: "3. Nhận quà bí mật", message: "Dận bà chã lun 😤💔" },
    { id: "all", emoji: "💐", title: "4. Cả 3", isCorrect: true },
  ],

  // Danh sách ảnh kỷ niệm trong thư mục Ảnh/
  photos: [
    "Ảnh/1796660820965_202211411047377573_5002158276907370496_e52156950989b1a52cf79f2f9bae127b.jpg",
    "Ảnh/1796660820968_202211411047377573_5002158276907370496_34df1c8add9f7a9db6130c252d83e562.jpg",
    "Ảnh/1796660820970_202211411047377573_5002158276907370496_344c59ad7ae4ac7176d27e5801012e21.jpg",
    "Ảnh/1796660820974_202211411047377573_5002158276907370496_7f62b9eb375c1d48544b9cd4f8f2beab.jpg",
    "Ảnh/1796660965567_202211411047377573_5002158276907370496_53a8a90da8607a3febd1ece28203b7ae.jpg",
    "Ảnh/1796660965601_202211411047377573_5002158276907370496_6e8ac3d68adbcda752a1116d1c391d10.jpg",
    "Ảnh/1796660965617_202211411047377573_5002158276907370496_b87aa4974e74be616b7caba55ec7a896.jpg",
    "Ảnh/1796660965631_202211411047377573_5002158276907370496_ddb759a99b15e385b76d0db36a94faa6.jpg",
    "Ảnh/1796660965646_202211411047377573_5002158276907370496_eb93bd6e8f45ea366612e0900e26f113.jpg",
    "Ảnh/1796660965656_202211411047377573_5002158276907370496_c76e8a1bb7a45919a68e7259bb22c6ec.jpg",
    "Ảnh/1796660965664_202211411047377573_5002158276907370496_983407bb1927d5d0e4647564a2229eae.jpg",
  ],
};

/* =========================================================
   KHỞI TẠO DOM & CHUYỂN MÀN HÌNH
   ========================================================= */
const screens = {
  login: document.getElementById("screen-login"),
  cake: document.getElementById("screen-cake"),
  letter: document.getElementById("screen-letter"),
  finale: document.getElementById("screen-finale"),
};

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   HIỆU ỨNG CÁNH HOA HỒNG RƠI (PETAL CANVAS)
   ========================================================= */
const petalCanvas = document.getElementById("petal-canvas");
const petalCtx = petalCanvas.getContext("2d");
const PETAL_COLORS = ["#ff9ec4", "#ffb8d4", "#ff85b3", "#ffd1e3", "#f7a4c4"];
let petals = [];

function resizeCanvases() {
  petalCanvas.width = window.innerWidth;
  petalCanvas.height = window.innerHeight;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function createPetal(randomY = false) {
  return {
    x: Math.random() * petalCanvas.width,
    y: randomY ? Math.random() * petalCanvas.height : -20,
    size: 7 + Math.random() * 9,
    speedY: 0.7 + Math.random() * 1.1,
    speedX: -0.4 + Math.random() * 0.8,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    sway: Math.random() * Math.PI * 2,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    alpha: 0.55 + Math.random() * 0.35,
  };
}

function initPetals() {
  const count = Math.min(34, Math.max(18, Math.floor(window.innerWidth / 38)));
  petals = Array.from({ length: count }, () => createPetal(true));
}

function animatePetals() {
  petalCtx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);

  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];
    p.y += p.speedY;
    p.sway += 0.02;
    p.x += p.speedX + Math.sin(p.sway) * 0.45;
    p.angle += p.spin;

    if (p.y > petalCanvas.height + 24) {
      petals[i] = createPetal(false);
    }

    petalCtx.save();
    petalCtx.translate(p.x, p.y);
    petalCtx.rotate(p.angle);
    petalCtx.globalAlpha = p.alpha;
    petalCtx.fillStyle = p.color;

    // Vẽ cánh hoa mềm mại
    petalCtx.beginPath();
    petalCtx.moveTo(0, -p.size * 0.6);
    petalCtx.bezierCurveTo(p.size * 0.7, -p.size * 0.6, p.size * 0.8, p.size * 0.5, 0, p.size * 0.7);
    petalCtx.bezierCurveTo(-p.size * 0.8, p.size * 0.5, -p.size * 0.7, -p.size * 0.6, 0, -p.size * 0.6);
    petalCtx.fill();
    petalCtx.restore();
  }

  requestAnimationFrame(animatePetals);
}

/* =========================================================
   HIỆU ỨNG PHÁO HOA GIẤY TONE HỒNG (CONFETTI)
   ========================================================= */
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
const CONFETTI_COLORS = ["#ff6fa5", "#ffb3cf", "#ffd6e7", "#ffe082", "#ffffff", "#e85d99"];
let confettiPieces = [];
let confettiRunning = false;

function launchConfetti(amount = 90) {
  const originX = confettiCanvas.width / 2;
  const originY = confettiCanvas.height * 0.42;

  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    confettiPieces.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.5,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      life: 1,
    });
  }

  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(animateConfetti);
  }
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces = confettiPieces.filter((c) => c.life > 0.02 && c.y < confettiCanvas.height + 30);

  for (const c of confettiPieces) {
    c.x += c.vx;
    c.y += c.vy;
    c.vy += 0.18;
    c.vx *= 0.99;
    c.rotation += c.vr;
    c.life -= 0.008;

    confettiCtx.save();
    confettiCtx.translate(c.x, c.y);
    confettiCtx.rotate(c.rotation);
    confettiCtx.globalAlpha = Math.max(0, c.life);
    confettiCtx.fillStyle = c.color;
    confettiCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    confettiCtx.restore();
  }

  if (confettiPieces.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
  }
}

/* =========================================================
   NHẠC NỀN AT MY WORST (TỪ FILE at-my-worst.mp3)
   ========================================================= */
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");
const musicText = musicBtn.querySelector(".music-text");

let musicPlaying = false;
let userMuted = false;
let audioMissing = false;

function updateMusicLabel() {
  if (audioMissing) {
    musicText.textContent = "Thiếu at-my-worst.mp3";
    return;
  }
  musicText.textContent = musicPlaying ? "At My Worst: Bật" : "At My Worst: Tắt";
}

function startMusic() {
  if (userMuted || audioMissing || !bgMusic) return;

  bgMusic.volume = 0.55;
  const playPromise = bgMusic.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        musicPlaying = true;
        updateMusicLabel();
      })
      .catch(() => {
        musicPlaying = false;
        updateMusicLabel();
      });
  }
}

function stopMusic() {
  musicPlaying = false;
  if (bgMusic) bgMusic.pause();
  updateMusicLabel();
}

function toggleMusic() {
  if (audioMissing) {
    alert("Hãy đặt file nhạc tên 'at-my-worst.mp3' vào cùng thư mục với index.html để phát nhạc nhé!");
    return;
  }
  if (musicPlaying) {
    userMuted = true;
    stopMusic();
  } else {
    userMuted = false;
    startMusic();
  }
}

if (bgMusic) {
  bgMusic.addEventListener("error", () => {
    audioMissing = true;
    musicPlaying = false;
    updateMusicLabel();
  });
}

musicBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMusic();
});

// Tự động phát ngay khi mở trang hoặc ở lần chạm đầu tiên
window.addEventListener("load", () => {
  startMusic();
});

function unlockMusicOnFirstInteraction() {
  if (!userMuted && !musicPlaying && !audioMissing) {
    startMusic();
  }
}

document.addEventListener("pointerdown", unlockMusicOnFirstInteraction, { passive: true });
document.addEventListener("keydown", unlockMusicOnFirstInteraction, { passive: true });

/* =========================================================
   MÀN HÌNH 1: XỬ LÝ ĐĂNG NHẬP
   ========================================================= */
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");
const togglePwBtn = document.getElementById("toggle-pw");
const hintBtn = document.getElementById("hint-btn");
const hintText = document.getElementById("hint-text");

togglePwBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePwBtn.textContent = isPassword ? "🙈" : "👁️";
});

hintBtn.addEventListener("click", () => {
  hintText.classList.toggle("hidden");
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = usernameInput.value.trim();
  const pass = passwordInput.value.trim();

  const isUserOk = user.toLowerCase() === CONFIG.validUsername.toLowerCase();
  const isPassOk = pass === CONFIG.validPassword;

  if (!isUserOk || !isPassOk) {
    loginError.textContent = "Ủa chưa đúng rồi công chúa ơi, thử lại nha 🥺🌸";
    const card = screens.login.querySelector(".card");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    return;
  }

  loginError.textContent = "";
  if (!userMuted && !musicPlaying) {
    startMusic();
  }
  launchConfetti(85);
  showScreen("cake");
});

/* =========================================================
   MÀN HÌNH 2 (TRANG ĐẦU): THỔI NẾN SINH NHẬT
   ========================================================= */
const cakeStage = document.getElementById("cake-stage");
const blowBtn = document.getElementById("blow-btn");
const nextToLetterBtn = document.getElementById("next-to-letter-btn");
const cakeSubtitle = document.getElementById("cake-subtitle");
const candles = document.querySelectorAll(".candle");
let candlesBlown = false;

function blowOutCandles() {
  if (candlesBlown) return;
  candlesBlown = true;

  candles.forEach((candle, idx) => {
    setTimeout(() => candle.classList.add("blown"), idx * 120);
  });

  launchConfetti(120);
  cakeSubtitle.textContent = "Điều ước của công chúa đã được gửi lên bầu trời rồi ✨🌸";
  cakeSubtitle.classList.remove("hidden");
  blowBtn.classList.add("hidden");
  nextToLetterBtn.classList.remove("hidden");
}

blowBtn.addEventListener("click", blowOutCandles);
cakeStage.addEventListener("click", blowOutCandles);
cakeStage.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    blowOutCandles();
  }
});

nextToLetterBtn.addEventListener("click", () => {
  showScreen("letter");
});

const backToLoginBtn = document.getElementById("back-to-login-btn");
backToLoginBtn.addEventListener("click", () => {
  showScreen("login");
});

/* =========================================================
   MÀN HÌNH 3: MỞ THƯ & CHỌN QUÀ
   ========================================================= */
const envelope = document.getElementById("envelope");
const envelopeWrapper = document.getElementById("envelope-wrapper");
const tapHint = document.getElementById("tap-hint");
const letterPaper = document.getElementById("letter-paper");
const typedLetter = document.getElementById("typed-letter");
const letterSign = document.getElementById("letter-sign");
const giftSection = document.getElementById("gift-section");
const giftGrid = document.getElementById("gift-grid");
const giftFeedback = document.getElementById("gift-feedback");
const replayBtn = document.getElementById("replay-btn");

let letterOpened = false;
let typingTimer = null;

function renderGiftOptions() {
  giftGrid.innerHTML = "";

  CONFIG.giftOptions.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "voucher-item";
    btn.innerHTML = `
      <span class="voucher-emoji">${opt.emoji}</span>
      <div class="voucher-title">${opt.title}</div>
      <div class="voucher-status">Bấm chọn</div>
    `;

    btn.addEventListener("click", () => {
      if (opt.isCorrect) {
        giftFeedback.textContent = "";
        launchConfetti(120);
        showScreen("finale");
        startGalleryAutoPlay();
        return;
      }

      giftFeedback.textContent = opt.message;
      const card = screens.letter.querySelector(".card");
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
    });

    giftGrid.appendChild(btn);
  });
}

function typeWriter(text, index = 0) {
  if (index <= text.length) {
    typedLetter.textContent = text.slice(0, index);
    typingTimer = setTimeout(() => typeWriter(text, index + 1), 22);
  } else {
    letterSign.classList.remove("hidden");
    giftSection.classList.remove("hidden");
  }
}

function openEnvelope() {
  if (letterOpened) return;
  letterOpened = true;

  envelope.classList.add("opened");
  tapHint.textContent = "Đang mở lá thư hoa hồng... 🌹";
  launchConfetti(70);

  setTimeout(() => {
    envelopeWrapper.classList.add("hidden");
    letterPaper.classList.remove("hidden");
    renderGiftOptions();
    typeWriter(CONFIG.letterContent);
  }, 550);
}

envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openEnvelope();
  }
});

replayBtn.addEventListener("click", () => {
  candlesBlown = false;
  candles.forEach((c) => c.classList.remove("blown"));
  cakeSubtitle.textContent = "";
  cakeSubtitle.classList.add("hidden");
  blowBtn.classList.remove("hidden");
  nextToLetterBtn.classList.add("hidden");
  showScreen("cake");
});

/* =========================================================
   MÀN HÌNH 4 (TRANG CUỐI): ALBUM ẢNH KỶ NIỆM
   ========================================================= */
const galleryMainImg = document.getElementById("gallery-main-img");
const galleryCounter = document.getElementById("gallery-counter");
const galleryThumbs = document.getElementById("gallery-thumbs");
const prevPhotoBtn = document.getElementById("prev-photo-btn");
const nextPhotoBtn = document.getElementById("next-photo-btn");
const backToLetterBtn = document.getElementById("back-to-letter-btn");

let currentPhotoIndex = 0;
let galleryTimer = null;

function renderGallery() {
  if (!CONFIG.photos.length) return;
  const total = CONFIG.photos.length;
  currentPhotoIndex = ((currentPhotoIndex % total) + total) % total;

  galleryMainImg.src = encodeURI(CONFIG.photos[currentPhotoIndex]);
  galleryCounter.textContent = `${currentPhotoIndex + 1} / ${total}`;

  const thumbButtons = galleryThumbs.querySelectorAll(".gallery-thumb");
  thumbButtons.forEach((btn, idx) => {
    btn.classList.toggle("active", idx === currentPhotoIndex);
  });
}

function initGallery() {
  galleryThumbs.innerHTML = "";
  CONFIG.photos.forEach((src, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-thumb";
    btn.setAttribute("aria-label", `Xem ảnh ${idx + 1}`);
    const img = document.createElement("img");
    img.src = encodeURI(src);
    img.alt = `Kỷ niệm ${idx + 1}`;
    btn.appendChild(img);

    btn.addEventListener("click", () => {
      currentPhotoIndex = idx;
      renderGallery();
      startGalleryAutoPlay();
    });

    galleryThumbs.appendChild(btn);
  });

  renderGallery();
}

function startGalleryAutoPlay() {
  clearInterval(galleryTimer);
  galleryTimer = setInterval(() => {
    if (!screens.finale.classList.contains("active")) return;
    currentPhotoIndex += 1;
    renderGallery();
  }, 4000);
}

prevPhotoBtn.addEventListener("click", () => {
  currentPhotoIndex -= 1;
  renderGallery();
  startGalleryAutoPlay();
});

nextPhotoBtn.addEventListener("click", () => {
  currentPhotoIndex += 1;
  renderGallery();
  startGalleryAutoPlay();
});

backToLetterBtn.addEventListener("click", () => {
  clearInterval(galleryTimer);
  showScreen("letter");
});

initGallery();

/* =========================================================
   KHỞI CHẠY HIỆU ỨNG NỀN
   ========================================================= */
window.addEventListener("resize", () => {
  resizeCanvases();
  initPetals();
});

resizeCanvases();
initPetals();
animatePetals();
