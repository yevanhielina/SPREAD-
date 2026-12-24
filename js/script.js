/* ===== 1. BURGER MENU ===== */
const burger = document.getElementById("burger");
const header = document.getElementById("header");

if (burger && header) {
  burger.addEventListener("click", () => {
    header.classList.toggle("nav-open");
    const spans = burger.querySelectorAll("span");
    const isOpen = header.classList.contains("nav-open");
    spans[0].style.transform = isOpen
      ? "rotate(45deg) translate(5px, 5px)"
      : "";
    spans[1].style.opacity = isOpen ? "0" : "1";
    spans[2].style.transform = isOpen
      ? "rotate(-45deg) translate(5px, -5px)"
      : "";
  });

  document.querySelectorAll(".header__link, .header__btn").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("nav-open");
      const spans = burger.querySelectorAll("span");
      spans[0].style.transform = "";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "";
    });
  });
}

/* ===== 2. SUBSCRIBE FORM ===== */
const form = document.getElementById("subscribeForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    const btn = form.querySelector("button");
    const email = input.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      form.style.animation = "shake 0.4s ease";
      setTimeout(() => (form.style.animation = ""), 400);
      return;
    }

    btn.textContent = "✓ Subscribed";
    btn.style.background = "#4caf50";
    btn.style.color = "#fff";
    input.value = "";
    input.disabled = true;
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = "Subscribe";
      btn.style.background = "";
      btn.style.color = "";
      input.disabled = false;
      btn.disabled = false;
    }, 2500);
  });
}

/* ===== 3. SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

document
  .querySelectorAll(
    ".issue, .banner__img, .banner__title, .connect__wrap, .contact__inner",
  )
  .forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = i * 0.05 + "s";
    revealObserver.observe(el);
  });

/* ===== 4. HEADER SHADOW ON SCROLL ===== */
window.addEventListener("scroll", () => {
  if (header) {
    header.style.boxShadow =
      window.scrollY > 50 ? "0 2px 20px rgba(0,0,0,0.08)" : "none";
  }
});

/* ===== SHAKE ANIMATION (для ошибки в форме) ===== */
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25%      { transform: translateX(-8px); }
    75%      { transform: translateX(8px); }
  }
`;
document.head.appendChild(shakeStyle);
