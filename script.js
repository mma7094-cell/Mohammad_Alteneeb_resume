// dark mode button
const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }
});

// fill the skill bars when page loads
window.addEventListener("load", function () {
  const bars = document.querySelectorAll(".bar-fill");
  bars.forEach(function (bar) {
    bar.style.width = bar.dataset.level + "%";
  });
});

// popup message when you click on the timeline
const toast = document.getElementById("toast");
let timer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

document.querySelectorAll(".job-entry").forEach(function (entry) {
  entry.addEventListener("click", function () {
    showToast("Learn more about my role at " + entry.dataset.company);
  });
});

// download pdf (uses html2pdf)
document.getElementById("download-pdf").addEventListener("click", function () {
  const page = document.getElementById("resume");
  html2pdf().set({
    margin: 0.5,
    filename: "Moe_Resume.pdf",
    html2canvas: { scale: 2 }
  }).from(page).save();
});

// check the contact form
const form = document.getElementById("contact-form");
const errorMsg = document.getElementById("form-error");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "") {
    errorMsg.textContent = "Please enter your name.";
  } else if (!emailCheck.test(email)) {
    errorMsg.textContent = "Please enter a valid email.";
  } else if (message.length < 10) {
    errorMsg.textContent = "Message must be at least 10 characters.";
  } else {
    errorMsg.textContent = "";
    alert("Message sent successfully!");
    form.reset();
  }
});
