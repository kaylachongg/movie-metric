const STORAGE_KEY = "movie-metric-theme";

/**
 * Runs before the page is drawn, so nobody sees a flash of the wrong version.
 * A saved choice wins. Otherwise the page follows the device's setting.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Private browsing can block storage. The switch still works for this visit.
  }
}
