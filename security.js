(() => {
  if (window.self !== window.top) {
    document.documentElement.style.display = "none";

    try {
      window.top.location.replace(window.self.location.href);
    } catch (error) {
      window.stop();
    }
  }
})();
