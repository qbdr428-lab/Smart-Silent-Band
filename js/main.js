/* Dark / Light Mode */
const toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

/* Language Handling */
const texts = document.querySelectorAll("[data-en]");

/* FUNCTION to apply language */
function applyLanguage(lang) {
  texts.forEach(el => {
    el.textContent = el.dataset[lang];
  });
}

/* Apply default language on page load */
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage("en"); // 👈 هنا اللغة الافتراضية
});

/* لو عندك language switcher */
const langSwitcher = document.getElementById("languageSwitcher");
if (langSwitcher) {
  langSwitcher.addEventListener("change", () => {
    applyLanguage(langSwitcher.value);
  });
}

/* Scroll Animation */
const animated = document.querySelectorAll(".animate");
window.addEventListener("scroll", () => {
  animated.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});
