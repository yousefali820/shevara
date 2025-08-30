document.addEventListener("DOMContentLoaded", () => {
  const languageSwitcher = document.getElementById("languageSwitcher");
  const languageDropdown = document.querySelector(".language-dropdown");
  const currentLangSpan = document.querySelector(".current-lang span");

  const setLanguage = (lang) => {
    // Set attributes for HTML tag
    document.documentElement.lang = lang;
    document.body.className = lang === "ar" ? "rtl" : "";

    // Translate all elements with data-key
    document.querySelectorAll("[data-key]").forEach((element) => {
      const key = element.getAttribute("data-key");
      if (translations[lang] && translations[lang][key]) {
        element.innerHTML = translations[lang][key];
      }
    });

    // Translate placeholders
    document.querySelectorAll("[data-placeholder-key]").forEach((element) => {
      const key = element.getAttribute("data-placeholder-key");
      if (translations[lang] && translations[lang][key]) {
        element.placeholder = translations[lang][key];
      }
    });

    // Update language switcher display
    if (currentLangSpan) {
      currentLangSpan.textContent = translations[lang].language;
    }

    // Hide/show dropdown
    if (languageDropdown) {
      languageDropdown.classList.remove("show");
    }

    // Save preference
    localStorage.setItem("language", lang);

    // Re-render any dynamic components that need translation
    if (typeof updateCartDisplay === "function") {
      updateCartDisplay();
    }
  };

  if (languageSwitcher) {
    languageSwitcher.addEventListener("click", (e) => {
      // Toggle dropdown
      if (!e.target.closest(".language-option")) {
        languageDropdown.classList.toggle("show");
      }
    });

    document.querySelectorAll(".language-option").forEach((option) => {
      option.addEventListener("click", () => {
        const lang = option.getAttribute("data-lang");
        setLanguage(lang);
      });
    });
  }

  // Load language from storage or default to 'en'
  const savedLang = localStorage.getItem("language") || "en";
  setLanguage(savedLang);

  // Expose the translation function globally for other scripts
  window.translate = (key) => {
    const lang = localStorage.getItem("language") || "en";
    return translations[lang][key] || key;
  };
});
