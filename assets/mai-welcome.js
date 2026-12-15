(() => {
  const widget = document.querySelector(".welcome-widget");
  const summary = widget.querySelector("summary");
  const storageKey = "maicarenow-welcome-opened";
  let openedOnPage = false;

  function wasOpened() {
    try {
      return openedOnPage || sessionStorage.getItem(storageKey) === "true";
    } catch {
      return openedOnPage;
    }
  }

  function rememberOpening() {
    openedOnPage = true;
    try {
      sessionStorage.setItem(storageKey, "true");
    } catch {
      // Keep the manual button and the one-time opening working on this page.
    }
  }

  summary.addEventListener("click", () => {
    if (!widget.open) rememberOpening();
  });

  widget.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && widget.open) {
      event.preventDefault();
      widget.open = false;
      summary.focus();
    }
  });

  function openWhenVisible() {
    if (document.hidden) return;
    document.removeEventListener("visibilitychange", openWhenVisible);
    if (wasOpened()) return;
    rememberOpening();
    widget.open = true;
  }

  if (!wasOpened()) {
    window.setTimeout(() => {
      if (wasOpened()) return;
      if (document.hidden) {
        document.addEventListener("visibilitychange", openWhenVisible);
      } else {
        openWhenVisible();
      }
    }, 60_000);
  }
})();
