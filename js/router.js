/**
 * Simple hash-based router for switching active page sections.
 */
window.DiscussLearnRouter = (function () {
  const PAGES = ["home", "material", "example", "vocabulary", "quiz"];

  function route() {
    let hash = (location.hash || "#home").slice(1);
    if (!PAGES.includes(hash)) {
      hash = "home";
    }

    document.querySelectorAll(".page").forEach((page) => {
      page.classList.toggle("on", page.id === hash);
    });

    document.querySelectorAll("#links a").forEach((link) => {
      link.classList.toggle("on", link.dataset.p === hash);
    });

    window.scrollTo(0, 0);
  }

  function init() {
    window.addEventListener("hashchange", route);
    route();
  }

  return { init };
})();
