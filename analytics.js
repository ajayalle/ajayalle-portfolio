
  // Optional interaction analytics. These events appear in GoatCounter
  // separately from normal page views.
  window.addEventListener("load", () => {
    const track = (eventName) => {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({
          path: eventName,
          event: true
        });
      }
    };

    document.querySelectorAll("[data-ai-project]").forEach((button) => {
      button.addEventListener("click", () => {
        track("event/ask-ai/" + button.dataset.aiProject);
      });
    });

    document.getElementById("aiLauncher")?.addEventListener("click", () => {
      track("event/ajay-ai");
    });

    document.getElementById("devTrigger")?.addEventListener("click", () => {
      track("event/dev-mode");
    });

    document.querySelectorAll('a[href*="linkedin.com"]').forEach((link) => {
      link.addEventListener("click", () => track("event/linkedin"));
    });

    document.querySelectorAll('a[href*="github.com"]').forEach((link) => {
      link.addEventListener("click", () => track("event/github"));
    });
  });
