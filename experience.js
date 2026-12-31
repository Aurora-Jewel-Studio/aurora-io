(() => {
  const button = document.getElementById("start-experience");
  const loading = document.getElementById("landing-loading");
  const landing = document.querySelector(".landing__content");
  const experience = document.getElementById("experience");
  const curtain = document.getElementById("transition-curtain");

  if (button && loading) {
    document.body.classList.add("has-loader");
    button.disabled = true;
    button.setAttribute("aria-hidden", "true");
    loading.setAttribute("aria-hidden", "false");

    window.setTimeout(() => {
      document.body.classList.add("is-ready");
      button.disabled = false;
      button.removeAttribute("aria-hidden");
      loading.setAttribute("aria-hidden", "true");
    }, 2050);
  }

  button?.addEventListener("click", () => {
    if (!experience || !landing || !curtain) return;

    button.disabled = true;
    experience.hidden = false;
    curtain.hidden = false;
    experience.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-entering");

    window.setTimeout(() => {
      document.body.classList.add("is-wiping");
      window.setTimeout(() => {
        document.body.classList.add("is-entered");
        landing.setAttribute("aria-hidden", "true");
        curtain.hidden = true;
      }, 1050);
    }, 450);
  }, { once: true });
})();
