(() => {
  const STORAGE_KEY = "nbc-sidebar-collapsed";
  const BUTTON_ID = "sidebar-toggle-btn";
  const ICON_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H9V5h10v14z"/>' +
    "</svg>";

  function isCollapsed() {
    return document.documentElement.dataset.sidebarCollapsed === "true";
  }

  function applyCollapsed(collapsed) {
    if (collapsed) {
      document.documentElement.dataset.sidebarCollapsed = "true";
    } else {
      delete document.documentElement.dataset.sidebarCollapsed;
    }
    try {
      localStorage.setItem(STORAGE_KEY, collapsed ? "true" : "false");
    } catch (_err) {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
  }

  function updateButtonState(btn) {
    const collapsed = isCollapsed();
    const label = collapsed ? "Show navigation sidebar" : "Hide navigation sidebar";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    btn.setAttribute("title", label);
  }

  function mountToggleButton() {
    const headerInner = document.querySelector(".md-header__inner");
    const headerTitle = document.querySelector(".md-header__title");
    if (!headerInner || !headerTitle) return;

    let btn = document.getElementById(BUTTON_ID);
    if (!btn) {
      btn = document.createElement("button");
      btn.id = BUTTON_ID;
      btn.type = "button";
      btn.className = "md-header__button sidebar-toggle-btn";
      btn.innerHTML = ICON_SVG;
      btn.addEventListener("click", () => {
        applyCollapsed(!isCollapsed());
        updateButtonState(btn);
      });
      headerInner.insertBefore(btn, headerTitle);
    }

    updateButtonState(btn);
  }

  try {
    if (localStorage.getItem(STORAGE_KEY) === "true") {
      document.documentElement.dataset.sidebarCollapsed = "true";
    }
  } catch (_err) {
    // Ignore storage errors
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(mountToggleButton);
  } else {
    document.addEventListener("DOMContentLoaded", mountToggleButton);
  }
})();
