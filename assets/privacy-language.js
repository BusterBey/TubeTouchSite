const languageSwitch = document.querySelector(".policy-language");
const languageButtons = languageSwitch.querySelectorAll("[data-set-policy-language]");
const translatedContent = document.querySelectorAll("[data-policy-language]");
const navigation = document.querySelector("[data-policy-navigation]");
const description = document.querySelector('meta[name="description"]');
const descriptions = {
  tr: description.content,
  en: "Tube Touch Android privacy policy. Learn about data use and security, how to withdraw ad consent, and your GDPR rights."
};

function showLanguage(language) {
  document.documentElement.lang = language;
  for (const item of translatedContent) {
    item.hidden = item.dataset.policyLanguage !== language;
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.setPolicyLanguage === language));
  }

  const isEnglish = language === "en";
  languageSwitch.setAttribute("aria-label", isEnglish ? "Page language" : "Sayfa dili");
  navigation.setAttribute("aria-label", isEnglish ? "Main navigation" : "Üst menü");
  const heading = document.querySelector("#politika-basligi span:not([hidden])");
  document.title = heading.textContent + " · Tube Touch";
  description.content = descriptions[language];
}

for (const button of languageButtons) {
  button.addEventListener("click", () => showLanguage(button.dataset.setPolicyLanguage));
}

languageSwitch.hidden = false;
