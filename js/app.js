// ===== App bootstrap =====
(function() {
  // Tabs
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });

  // Hamburger
  const ham = document.getElementById("hamburger");
  const menu = document.getElementById("menu");
  ham.addEventListener("click", () => menu.classList.toggle("open"));
  menu.addEventListener("click", e => {
    if (e.target.tagName === "A") menu.classList.remove("open");
  });

  // Year
  document.getElementById("yr").textContent = new Date().getFullYear();

  // Fake live counter (for engagement)
  const statEl = document.getElementById("stat-users");
  const target = 800 + Math.floor(Math.random() * 400);
  let n = 0;
  const step = Math.ceil(target / 60);
  const t = setInterval(() => {
    n = Math.min(target, n + step);
    statEl.textContent = n.toLocaleString("vi-VN");
    if (n >= target) clearInterval(t);
  }, 30);

  // Init modules
  Calc.bind();
  Workout.bind();
  Tracker.bind();

  // Smooth scroll highlight active nav
  const sections = ["home","calculators","schedules","volume","exercises","nutrition","tracker","tips"];
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll(".menu a").forEach(a => {
          a.style.color = a.getAttribute("href") === "#" + e.target.id ? "var(--text)" : "";
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
})();
