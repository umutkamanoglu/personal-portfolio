import type { Locale } from "../content/portfolio";

const storageKey = "portfolio-language";
const isLocale = (value: unknown): value is Locale => value === "tr" || value === "en";

export function rememberLanguage(locale: Locale) {
  try {
    localStorage.setItem(storageKey, locale);
  } catch {
    // The current history entry also survives reloads when storage is unavailable.
  }
  history.replaceState(
    { ...history.state, portfolioLocale: locale },
    "",
    `/${location.search}${location.hash}`,
  );
}

export async function prepareLanguage() {
  const current: Locale = document.documentElement.lang === "en" ? "en" : "tr";
  const legacy = location.pathname.match(/^\/(tr|en)\/?$/)?.[1];
  let stored: unknown;
  try {
    stored = localStorage.getItem(storageKey);
  } catch {
    // Fall back to the history entry below.
  }
  if (!isLocale(stored)) stored = history.state?.portfolioLocale;
  const desired = isLocale(legacy) ? legacy : isLocale(stored) ? stored : current;
  rememberLanguage(desired);
  if (desired === current) return;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(`/${desired}/`, { signal: controller.signal });
    if (!response.ok) throw new Error(`Locale response: ${response.status}`);
    const page = new DOMParser().parseFromString(await response.text(), "text/html");
    const shell = page.querySelector(".portfolio-shell");
    if (!shell || page.documentElement.lang !== desired)
      throw new Error("Invalid locale document");
    // DOMParser parses noscript fallbacks as elements; they must stay inactive here.
    shell.querySelectorAll("noscript").forEach((node) => node.remove());
    document.querySelector(".portfolio-shell")!.replaceWith(shell);
    document.documentElement.lang = desired;
    document.title = page.title;
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[property="og:locale"]',
    ]) {
      const value = page.querySelector(selector)?.getAttribute("content");
      if (value) document.querySelector(selector)?.setAttribute("content", value);
    }
  } catch (error) {
    // Keep the default document usable if the saved translation cannot be loaded.
    console.error("Unable to load the saved language", error);
  } finally {
    window.clearTimeout(timeout);
  }
}
