const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const globalNav = document.querySelector("#global-nav");
const backToTop = document.querySelector(".back-to-top");
const demoToast = document.querySelector(".demo-toast");
const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroDots = [...document.querySelectorAll("[data-hero-slide]")];
const heroImage = document.querySelector(".hero-image");
let heroIndex = 0;

const updateScrollState = () => {
  const isScrolled = window.scrollY > 24;
  header?.classList.toggle("scrolled", isScrolled);
  backToTop?.classList.toggle("is-visible", window.scrollY > 500);
};

updateScrollState();
window.addEventListener("scroll", updateScrollState, { passive: true });

const closeMenu = () => {
  if (!menuToggle || !globalNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "メニューを開く");
  globalNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
  globalNav?.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

globalNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 820) closeMenu();
});

const showHeroSlide = (nextIndex) => {
  if (!heroSlides.length) return;
  heroIndex = (nextIndex + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, index) => slide.classList.toggle("is-active", index === heroIndex));
  heroDots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index === heroIndex);
    dot.setAttribute("aria-current", index === heroIndex ? "true" : "false");
  });
};

document.querySelector("[data-hero-prev]")?.addEventListener("click", () => showHeroSlide(heroIndex - 1));
document.querySelector("[data-hero-next]")?.addEventListener("click", () => showHeroSlide(heroIndex + 1));
heroDots.forEach((dot) => {
  dot.addEventListener("click", () => showHeroSlide(Number(dot.dataset.heroSlide)));
});
if (heroSlides.length > 1) {
  window.setInterval(() => {
    if (!document.hidden && !heroImage?.classList.contains("is-paused")) showHeroSlide(heroIndex + 1);
  }, 6500);
}
heroImage?.addEventListener("mouseenter", () => heroImage.classList.add("is-paused"));
heroImage?.addEventListener("mouseleave", () => heroImage.classList.remove("is-paused"));

document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const answerId = question.getAttribute("aria-controls");
    const answer = answerId ? document.getElementById(answerId) : null;
    const icon = question.querySelector("i");
    const willOpen = question.getAttribute("aria-expanded") !== "true";

    document.querySelectorAll(".faq-question").forEach((otherQuestion) => {
      const otherAnswerId = otherQuestion.getAttribute("aria-controls");
      const otherAnswer = otherAnswerId ? document.getElementById(otherAnswerId) : null;
      const otherIcon = otherQuestion.querySelector("i");
      otherQuestion.setAttribute("aria-expanded", "false");
      if (otherAnswer) otherAnswer.hidden = true;
      otherIcon?.classList.remove("ph-minus");
      otherIcon?.classList.add("ph-plus");
    });

    if (willOpen && answer) {
      question.setAttribute("aria-expanded", "true");
      answer.hidden = false;
      icon?.classList.remove("ph-plus");
      icon?.classList.add("ph-minus");
    }
  });
});

let toastTimer;
document.querySelectorAll("[data-demo-action]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!demoToast) return;
    demoToast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      demoToast.hidden = true;
    }, 2600);
  });
});

backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
