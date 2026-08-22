function setupReveal() {
  document.querySelectorAll(".reveal").forEach((node, index) => {
    node.style.setProperty("--reveal-delay", `${index * 70}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible", "glow-in");
        setTimeout(() => entry.target.classList.remove("glow-in"), 900);
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

function setupChipReveal() {
  const chips = document.querySelectorAll(".chip-pop");
  if (!chips.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const chip = entry.target;
        const index = Number(chip.getAttribute("data-chip-index") || 0);
        setTimeout(() => chip.classList.add("visible"), index * 45);
        obs.unobserve(chip);
      });
    },
    { threshold: 0.3 }
  );

  chips.forEach((chip, index) => {
    chip.setAttribute("data-chip-index", String(index % 12));
    observer.observe(chip);
  });
}

function setupScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function init() {
  setupReveal();
  setupChipReveal();
  setupScrollProgress();
  const yearNode = document.getElementById("year");
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());
}

init();
