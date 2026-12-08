(() => {
  const menu = document.querySelector(".menu");
  const nav = document.querySelector("#main-nav");
  if (!menu || !nav) return;

  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    });
  });
})();

(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const all = s => document.querySelectorAll(s);

  const bar = document.getElementById("progress");
  const links = [...all("#main-nav a")];
  addEventListener("scroll", () => {
    bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
    links.forEach(a => {
      const r = document.querySelector(a.hash).getBoundingClientRect();
      a.classList.toggle("on", r.top < 200 && r.bottom > 200);
    });
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    all(".project,.skill-card,.credential,.timeline-item,.role-list article,.hire-points>div").forEach(el => {
      el.classList.add("rv"); io.observe(el);
    });
  }

  const box = document.querySelector(".tilt");
  const input = document.getElementById("tilt");
  let touched = false;
  const show = a => {
    const m = Math.abs(a);
    box.dataset.state = m > 10 ? "alarm" : m > 5 ? "warn" : "ok";
    document.getElementById("pole").setAttribute("transform", `rotate(${a} 150 214)`);
    document.getElementById("angle").textContent = Math.round(m) + "°";
    const label = m > 10 ? "Alarm" : m > 5 ? "Warning" : "Normal";
    const state = document.getElementById("state");
    if (state.textContent !== label) state.textContent = label;
  };
  input.addEventListener("input", () => { touched = true; show(+input.value); });
  if (!still) requestAnimationFrame(function sway(t) {
    if (touched) return;
    const a = 3 * Math.sin(t / 900);
    input.value = a; show(a);
    requestAnimationFrame(sway);
  });
})();

document.querySelectorAll("[data-copy]").forEach(button => button.addEventListener("click", async () => {
  const value = button.dataset.copy === "link" ? location.href.split("#")[0] : button.dataset.copy;
  const toast = document.getElementById("toast");
  try { await navigator.clipboard.writeText(value); toast.textContent = "Copied"; }
  catch { toast.textContent = "Could not copy"; }
  setTimeout(() => toast.textContent = "", 2000);
}));
