// Runs in <head> before paint to prevent theme flash.
(function () {
  try {
    const stored = localStorage.getItem("theme");
    const theme = stored === "konel" || stored === "washi" ? stored : "washi";
    document.documentElement.setAttribute("data-theme", theme);
  } catch {
    document.documentElement.setAttribute("data-theme", "washi");
  }
})();
