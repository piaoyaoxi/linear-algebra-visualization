/* Locale is fixed for one page load; switching keeps the section and its progress. */
(() => {
  "use strict";
  const key = "la-visual-language";
  const productionDefault = "en";
  const supported = (value) => value === "en" || value === "zh";
  const url = new URL(location.href);
  const explicit = url.searchParams.get("lang");
  let saved;
  try { saved = localStorage.getItem(key); } catch { /* Storage is optional. */ }
  const locale = supported(explicit) ? explicit : supported(saved) ? saved : productionDefault;
  const english = locale === "en";
  const pick = (zh, en) => english ? en : zh;
  const withLocale = (href, target = locale) => {
    const next = new URL(href, location.href);
    next.searchParams.set("lang", target);
    return next.href;
  };
  document.documentElement.lang = english ? "en" : "zh-CN";
  document.documentElement.dataset.locale = locale;
  window.LAI18n = Object.freeze({ locale, english, pick, withLocale });

  document.addEventListener("DOMContentLoaded", () => {
    if (english) {
      for (const element of document.querySelectorAll("[data-la-en]")) element.textContent = element.dataset.laEn;
      for (const attr of ["aria-label", "title", "placeholder", "content"]) {
        for (const element of document.querySelectorAll(`[data-la-en-${attr}]`)) {
          element.setAttribute(attr, element.getAttribute(`data-la-en-${attr}`));
        }
      }
    }
    for (const link of document.querySelectorAll("[data-la-keep-locale]")) link.href = withLocale(link.href);
    for (const link of document.querySelectorAll("[data-la-language-switch]")) {
      const target = english ? "zh" : "en";
      const label = english ? "Switch to Chinese" : "Switch to English";
      link.textContent = english ? "中文" : "English";
      link.lang = english ? "zh-CN" : "en";
      link.setAttribute("aria-label", english ? label : "切换到英文");
      link.href = withLocale(location.href, target);
      const update = () => { link.href = withLocale(location.href, target); };
      window.addEventListener("hashchange", update);
      link.addEventListener("click", (event) => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        try { localStorage.setItem(key, target); } catch { /* Keep the explicit URL. */ }
      });
    }
  });
})();
