document.getElementById("year").textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!prefersReducedMotion) {
  const art = document.querySelector(".hero-art");
  const portrait = document.querySelector(".portrait-frame");

  window.addEventListener("mousemove", (event) => {
    if (!art || window.innerWidth < 900) return;

    const x = (event.clientX / window.innerWidth - 0.5) * 12;
    const y = (event.clientY / window.innerHeight - 0.5) * 12;
    portrait.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px) rotate(${2 + x * 0.04}deg)`;
  });
}
