const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});

const countdown = document.querySelector("#countdown");
const [countdownDay, countdownTime] = countdown.dataset.date.split("T");
const [countdownYear, countdownMonth, countdownDateOfMonth] = countdownDay.split("-").map(Number);
const [countdownHour, countdownMinute, countdownSecond = 0] = countdownTime.split(":").map(Number);
const countdownDate = new Date(countdownYear, countdownMonth - 1, countdownDateOfMonth, countdownHour, countdownMinute, countdownSecond);
const countdownParts = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

let countdownInterval;

function updateCountdown() {
  const remaining = countdownDate.getTime() - Date.now();
  if (remaining <= 0) {
    countdown.querySelector(".countdown-copy strong").textContent = "The workshops are happening now!";
    Object.values(countdownParts).forEach((part) => { part.textContent = "00"; });
    window.clearInterval(countdownInterval);
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  countdownParts.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, "0");
  countdownParts.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  countdownParts.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  countdownParts.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

updateCountdown();
countdownInterval = window.setInterval(updateCountdown, 1000);

const registrationForm = document.querySelector("#registration-form");
const successMessage = document.querySelector("#form-success");
const fields = {
  name: {
    input: document.querySelector("#student-name"),
    error: document.querySelector("#name-error"),
    message: "Please enter your name (at least 2 characters).",
  },
  email: {
    input: document.querySelector("#student-email"),
    error: document.querySelector("#email-error"),
    message: "Please enter a valid email address.",
  },
  department: {
    input: document.querySelector("#department"),
    error: document.querySelector("#department-error"),
    message: "Please choose your department.",
  },
  workshop: {
    input: document.querySelector("#workshop"),
    error: document.querySelector("#workshop-error"),
    message: "Please choose a workshop.",
  },
};

function validateField(field) {
  const isValid = field.input.checkValidity() && (field.input.name !== "name" || field.input.value.trim().length >= 2);
  field.input.setAttribute("aria-invalid", String(!isValid));
  field.error.textContent = isValid ? "" : field.message;
  return isValid;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => validateField(field));
  field.input.addEventListener("change", () => validateField(field));
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = Object.values(fields).map(validateField).every(Boolean);
  if (!isValid) {
    registrationForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const studentName = fields.name.input.value.trim();
  const workshopName = fields.workshop.input.value;
  successMessage.textContent = `You're all set, ${studentName}! Your spot for ${workshopName} is noted. This demo doesn't send or save registrations, so please contact Student Life to confirm your place.`;
  successMessage.hidden = false;
  registrationForm.reset();
  Object.values(fields).forEach((field) => {
    field.input.removeAttribute("aria-invalid");
    field.error.textContent = "";
  });
});
