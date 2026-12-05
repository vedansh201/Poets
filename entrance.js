(() => {
  const gate = document.querySelector("#entrance");
  const site = document.querySelector("#site-content");
  const options = document.querySelector("#entrance-options");
  const hint = document.querySelector("#entrance-hint");
  const storageKey = "dead-poets-entrance";

  try {
    if (window.sessionStorage.getItem(storageKey) === "yes") return;
  } catch {
    // The entrance also works when browser storage is disabled.
  }

  const choices = Array.from(options.querySelectorAll("button"));

  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }

  options.append(...choices);

  options.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !options.contains(button)) return;

    if (!("enter" in button.dataset)) {
      hint.textContent = button.dataset.clue;
      return;
    }

    gate.hidden = true;
    site.hidden = false;

    try {
      window.sessionStorage.setItem(storageKey, "yes");
    } catch {
      // The essay is already visible.
    }

    const fragment = window.location.hash.slice(1);
    const target = fragment && document.getElementById(fragment);

    document.querySelector("#title").focus({ preventScroll: Boolean(target) });
    if (target) target.scrollIntoView();
  });

  site.hidden = true;
  gate.hidden = false;
})();