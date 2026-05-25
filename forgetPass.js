const BASE_URL = "https://script.google.com/macros/s/AKfycbxHJz8H-rWBfIFCVhHBCVNB1FsIx0G4030xH4ulld8L1DlgnkE7DlHZVDr_50udnlY2oQ/exec";

let countdownInterval = null;

// ── STEP NAVIGATION ──
function goStep(n) {
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  document.getElementById("step" + n).classList.add("active");

  for (let i = 1; i <= 3; i++) {
    const dot = document.getElementById("dot" + i);
    dot.classList.remove("active", "done");
    if (i < n)        dot.classList.add("done");
    else if (i === n) dot.classList.add("active");
  }
  document.getElementById("line12").classList.toggle("done", n >= 2);
  document.getElementById("line23").classList.toggle("done", n >= 3);
}

// ── TOAST ──
function showToast(msg, type = "info") {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = type;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// ── OTP BOXES ──
document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".otp-box");

  boxes.forEach((box, idx) => {
    box.addEventListener("input", (e) => {
      const val = e.target.value.replace(/\D/g, "");
      e.target.value = val;
      if (val) {
        box.classList.add("filled");
        if (idx < boxes.length - 1) boxes[idx + 1].focus();
      } else {
        box.classList.remove("filled");
      }
    });

    box.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !box.value && idx > 0) {
        boxes[idx - 1].focus();
        boxes[idx - 1].classList.remove("filled");
      }
    });

    box.addEventListener("paste", (e) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
      pasted.split("").forEach((ch, i) => {
        if (boxes[i]) { boxes[i].value = ch; boxes[i].classList.add("filled"); }
      });
      const nextEmpty = [...boxes].findIndex(b => !b.value);
      if (nextEmpty !== -1) boxes[nextEmpty].focus(); else boxes[5].focus();
    });
  });

  const newPass = document.getElementById("newPass");
  if (newPass) newPass.addEventListener("input", updateStrength);
});

// ── STEP 1: SEND OTP ──
function sendOtp() {
  const username = document.getElementById("s1_username").value.trim();
  const email    = document.getElementById("s1_email").value.trim().toLowerCase();

  if (!username)          { showToast("Please enter your username ❗", "error"); return; }
  if (!email)             { showToast("Please enter your email ❗", "error"); return; }
  if (!isValidEmail(email)) { showToast("Invalid email format ❗", "error"); return; }

  const btn = document.getElementById("sendOtpBtn");
  setBtnLoading(btn, true);

  const formData = new FormData();
  formData.append("action",   "sendOtp");
  formData.append("username", username);
  formData.append("email",    email);

  fetch(BASE_URL, { method: "POST", body: formData })
    .then(res => res.text())
    .then(data => {
      setBtnLoading(btn, false);
      const msg = data.trim();
      if (msg.includes("not found") || msg.includes("❌")) {
        showToast(msg, "error");
        return;
      }
      localStorage.setItem("fp_email",    email);
      localStorage.setItem("fp_username", username);
      document.getElementById("emailDisplay").textContent = maskEmail(email);
      goStep(2);
      startCountdown(60);
      showToast("OTP sent to your email ✅", "success");
    })
    .catch(() => { setBtnLoading(btn, false); showToast("Network error ❌", "error"); });
}

function resendOtp() {
  const email    = localStorage.getItem("fp_email") || "";
  const username = localStorage.getItem("fp_username") || "";
  if (!email) { showToast("Session expired ❌", "error"); goStep(1); return; }

  const formData = new FormData();
  formData.append("action",   "sendOtp");
  formData.append("username", username);
  formData.append("email",    email);

  fetch(BASE_URL, { method: "POST", body: formData })
    .then(() => { startCountdown(60); showToast("OTP resent ✅", "success"); clearOtpBoxes(); })
    .catch(() => showToast("Failed to resend ❌", "error"));
}

// ── STEP 2: VERIFY OTP ──
function verifyOtp() {
  const otp   = getOtpValue();
  const email = localStorage.getItem("fp_email");

  

  if (otp.length < 6) { showToast("Enter all 6 digits ❗", "error"); return; }
  if (!email)         { showToast("Session expired ❌", "error"); return; }

  const formData = new FormData();
  formData.append("action", "verifyOtp");
  formData.append("otp",    otp);
  formData.append("email",  email);

  fetch(BASE_URL, { method: "POST", body: formData })
    .then(res => res.text())
    .then(data => {
      if (data.trim() === "verified") {
        clearInterval(countdownInterval);
        localStorage.setItem("fp_verified", "true");
        showToast("OTP Verified ✅", "success");
        goStep(3);
      } else {
        showToast("Invalid OTP ❌", "error");
        shakeOtpBoxes();
      }
    })
    .catch(() => showToast("Network error ❌", "error"));
}

// ── STEP 3: RESET PASSWORD ──
function resetPassword() {
  const isVerified  = localStorage.getItem("fp_verified");
  const email       = localStorage.getItem("fp_email");
  const newPass     = document.getElementById("newPass").value;
  const confirmPass = document.getElementById("confirmPass").value;

  if (isVerified !== "true")   { showToast("OTP verification required ❌", "error"); goStep(2); return; }
  if (!newPass)                { showToast("Enter a new password ❗", "error"); return; }
  if (newPass.length < 6)      { showToast("Password must be 6+ characters ❗", "error"); return; }
  if (newPass !== confirmPass) { showToast("Passwords do not match ❌", "error"); return; }

  const formData = new FormData();
  formData.append("action",      "resetPassword");
  formData.append("email",       email);
  formData.append("newpassword", newPass);

  fetch(BASE_URL, { method: "POST", body: formData })
    .then(res => res.text())
    .then(data => {
      if (data.includes("Updated") || data.includes("✅")) {
        localStorage.removeItem("fp_email");
        localStorage.removeItem("fp_username");
        localStorage.removeItem("fp_verified");

        document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
        document.getElementById("step4").classList.add("active");
        ["dot1","dot2","dot3"].forEach(id => {
          document.getElementById(id).classList.remove("active");
          document.getElementById(id).classList.add("done");
        });
        document.getElementById("line12").classList.add("done");
        document.getElementById("line23").classList.add("done");
      } else {
        showToast(data || "Reset failed ❌", "error");
      }
    })
    .catch(() => showToast("Network error ❌", "error"));
}

// ── UTILITIES ──
function getOtpValue() {
  let otp = "";
  ["o1","o2","o3","o4","o5","o6"].forEach(id => {
    otp += document.getElementById(id).value.toString().trim();
  });
  return otp.replace(/\s/g, "");
}

function clearOtpBoxes() {
  ["o1","o2","o3","o4","o5","o6"].forEach(id => {
    document.getElementById(id).value = "";
    document.getElementById(id).classList.remove("filled");
  });
  document.getElementById("o1").focus();
}

function shakeOtpBoxes() {
  const row = document.querySelector(".otp-row");
  row.style.animation = "none";
  row.offsetHeight;
  row.style.animation = "shake 0.4s ease";
  if (!document.getElementById("shakeStyle")) {
    const style = document.createElement("style");
    style.id = "shakeStyle";
    style.textContent = `@keyframes shake {
      0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)}
      40%{transform:translateX(8px)}  60%{transform:translateX(-6px)}
      80%{transform:translateX(6px)}
    }`;
    document.head.appendChild(style);
  }
}

function startCountdown(seconds) {
  clearInterval(countdownInterval);
  const resendBtn = document.getElementById("resendBtn");
  const timerText = document.getElementById("timerText");
  const countdown = document.getElementById("countdown");
  resendBtn.disabled = true;
  timerText.style.display = "inline";
  countdown.textContent = seconds;
  countdownInterval = setInterval(() => {
    seconds--;
    countdown.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(countdownInterval);
      timerText.style.display = "none";
      resendBtn.disabled = false;
    }
  }, 1000);
}

function setBtnLoading(btn, loading) {
  btn.disabled = loading;
  btn.querySelector(".btn-text").style.display  = loading ? "none"   : "inline";
  btn.querySelector(".btn-loader").style.display = loading ? "inline" : "none";
}

function maskEmail(email) {
  const [local, domain] = email.split("@");
  return local[0] + "*".repeat(Math.max(local.length - 2, 1)) + local.slice(-1) + "@" + domain;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function togglePass(fieldId, btn) {
  const input = document.getElementById(fieldId);
  input.type  = input.type === "password" ? "text" : "password";
  btn.textContent = input.type === "password" ? "👁" : "🙈";
}

function updateStrength() {
  const val   = document.getElementById("newPass").value;
  const fill  = document.getElementById("strengthFill");
  const label = document.getElementById("strengthLabel");
  let score = 0;
  if (val.length >= 6)  score++;
  if (val.length >= 10) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  const levels = [
    { pct: "0%",   color: "transparent", text: "" },
    { pct: "25%",  color: "#ef4444",     text: "Weak" },
    { pct: "50%",  color: "#f97316",     text: "Fair" },
    { pct: "75%",  color: "#eab308",     text: "Good" },
    { pct: "100%", color: "#22c55e",     text: "Strong ✓" },
  ];
  const lvl = levels[Math.min(score, 4)];
  fill.style.width      = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent     = lvl.text;
  label.style.color     = lvl.color;
}