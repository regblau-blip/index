// Keep the navigation responsive and reveal the fixed header when scrolling upward.
(() => {
  const nav = document.getElementById("mainNav");
  if (!nav) return;

  let previousScroll = window.scrollY;
  const desktop = window.matchMedia("(min-width: 992px)");

  const updateNav = () => {
    if (!desktop.matches) {
      nav.classList.remove("is-fixed", "is-visible");
      return;
    }

    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      nav.classList.add("is-fixed");
      nav.classList.toggle("is-visible", currentScroll < previousScroll);
    } else {
      nav.classList.remove("is-fixed", "is-visible");
    }
    previousScroll = currentScroll;
  };

  window.addEventListener("scroll", updateNav, { passive: true });
  desktop.addEventListener("change", updateNav);
  updateNav();
})();
