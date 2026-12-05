const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-year]").forEach(element => {
  element.textContent = new Date().getFullYear();
});

if (!reducedMotion && "IntersectionObserver" in window) {
  document.body.classList.add("motion-ready");
  const hearts = document.querySelector(".ambient-hearts");
  if (hearts) {
    for (let index = 0; index < 8; index += 1) {
      const heart = document.createElement("span");
      heart.className = "ambient-heart";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = index % 3 === 0 ? "✦" : "♡";
      heart.style.setProperty("--heart-left", `${8 + ((index * 17) % 87)}%`);
      heart.style.setProperty("--heart-delay", `${(index % 5) * -2.4}s`);
      heart.style.setProperty("--heart-duration", `${16 + (index % 4) * 2}s`);
      hearts.append(heart);
    }
  }

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach(element => revealObserver.observe(element));
} else {
  document.querySelectorAll("[data-reveal]").forEach(element => element.classList.add("is-visible"));
}

document.querySelectorAll(".heart-bloom").forEach(button => {
  button.addEventListener("click", () => {
    const section = button.closest("section") || button.parentElement;
    let status = section.querySelector(".action-message");
    if (!status) {
      status = document.createElement("p");
      status.className = "action-message";
      status.setAttribute("aria-live", "polite");
      button.insertAdjacentElement("afterend", status);
    }
    status.textContent = button.dataset.heartMessage || "A little love, sent your way.";

    if (!reducedMotion) {
      const bounds = button.getBoundingClientRect();
      for (let index = 0; index < 7; index += 1) {
        const heart = document.createElement("span");
        heart.className = "heart-particle";
        heart.setAttribute("aria-hidden", "true");
        heart.textContent = index % 2 ? "♡" : "♥";
        heart.style.left = `${bounds.left + bounds.width / 2 + (Math.random() - 0.5) * 64}px`;
        heart.style.top = `${bounds.top}px`;
        heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 110}px`);
        document.body.append(heart);
        window.setTimeout(() => heart.remove(), 1500);
      }
    }
  });
});

const surpriseLines = {
  "letter-button": {
    target: "letter-surprise",
    messages: [
      "I hope you feel seen, cherished, and completely yourself.",
      "Your laugh has a way of making a day feel lighter.",
      "I am grateful for the little moments we get to share.",
      "You deserve a love that feels kind, patient, and safe."
    ]
  },
  "future-button": {
    target: "future-surprise",
    messages: [
      "May you feel proud of how far you've come.",
      "May laughter find you in an unexpected little moment.",
      "May you always remember how deeply worthy of care you are.",
      "May today leave you with one reason to smile."
    ]
  }
};

for (const [buttonId, surprise] of Object.entries(surpriseLines)) {
  const button = document.getElementById(buttonId);
  const line = document.getElementById(surprise.target);
  if (!button || !line) continue;
  button.addEventListener("click", () => {
    const choices = surprise.messages.filter(message => message !== line.textContent);
    line.textContent = choices[Math.floor(Math.random() * choices.length)];
  });
}
