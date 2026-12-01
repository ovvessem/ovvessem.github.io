const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const themeKey = "ortwin-color-theme";
let themePreference;

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "light" || savedTheme === "dark") themePreference = savedTheme;
} catch (error) {
  if (error.name !== "SecurityError") throw error;
  console.warn("Could not read the saved color theme.", error);
}

function updateTheme() {
  if (themePreference) root.dataset.theme = themePreference;
  themeToggle.setAttribute("aria-pressed", String(themePreference ? themePreference === "dark" : systemDark.matches));
}

themeToggle.addEventListener("click", () => {
  themePreference = themeToggle.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  updateTheme();

  try {
    localStorage.setItem(themeKey, themePreference);
  } catch (error) {
    if (error.name !== "SecurityError" && error.name !== "QuotaExceededError") throw error;
    console.warn("Could not save the color theme.", error);
  }
});
systemDark.addEventListener("change", updateTheme);
updateTheme();
themeToggle.hidden = false;

const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const navigation = document.querySelector(".site-nav");
const sectionLinks = Array.from(document.querySelectorAll(".site-nav a"), link => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
let currentLink;
let positionFrame;

function updatePagePosition() {
  positionFrame = undefined;
  const scrollDistance = root.scrollHeight - window.innerHeight;
  const atBottom = scrollDistance > 0 && window.scrollY >= scrollDistance - 2;
  const readingLine = atBottom
    ? window.innerHeight
    : header.getBoundingClientRect().bottom + Math.min(140, window.innerHeight * .15);
  let nextLink;

  for (const { link, section } of sectionLinks) {
    if (section.getBoundingClientRect().top <= readingLine) nextLink = link;
  }

  if (nextLink !== currentLink) {
    currentLink?.removeAttribute("aria-current");
    nextLink?.setAttribute("aria-current", "location");
    currentLink = nextLink;
  }

  if (currentLink) {
    const navigationBounds = navigation.getBoundingClientRect();
    const linkBounds = currentLink.getBoundingClientRect();
    navigation.style.setProperty("--nav-indicator-x", `${linkBounds.left - navigationBounds.left - 1}px`);
    navigation.style.setProperty("--nav-indicator-width", `${linkBounds.width}px`);
  } else {
    navigation.style.setProperty("--nav-indicator-width", "0");
  }

  const fraction = scrollDistance > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollDistance)) : 0;
  progress.style.setProperty("--reading-progress", String(fraction));
}

function schedulePositionUpdate() {
  if (positionFrame === undefined) positionFrame = requestAnimationFrame(updatePagePosition);
}

window.addEventListener("pageshow", schedulePositionUpdate);
window.addEventListener("scroll", schedulePositionUpdate, { passive: true });
window.addEventListener("resize", schedulePositionUpdate);
schedulePositionUpdate();

const currentTimelineItem = document.querySelector(".timeline-item.current");
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  currentTimelineItem.classList.add("pulse-marker");
  observer.disconnect();
}).observe(currentTimelineItem.querySelector(".timeline-date"));
