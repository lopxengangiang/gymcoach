// ===== Render Schedule, Volume, Exercise library =====

const Workout = (() => {
  const $ = (id) => document.getElementById(id);
  const state = {
    sex:"female",
    level:"beginner",
    pgoal:"muscle",
    vlevel:"beginner",
    vdays:4,
  };

  // Tách tên bài tập gốc khỏi phần chú thích trong ngoặc để search Google Images chính xác hơn
  function exLink(name) {
    const clean = name.replace(/\s*\([^)]*\)/g, "").trim();
    const q = encodeURIComponent(clean + " exercise how to");
    const safe = name.replace(/"/g, "&quot;");
    return `<a class="ex-link" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${q}" title="Xem hình minh họa: ${safe}">${safe}</a>`;
  }

  // ===== Schedule =====
  function renderSchedule() {
    const s = (SCHEDULES[state.sex]?.[state.level]?.[state.pgoal]);
    const out = $("schedule-output");
    if (!s) {
      out.innerHTML = `<div class="card"><p class="muted">Giáo án này đang được biên soạn. Thử kết hợp khác nhé.</p></div>`;
      return;
    }
    const days = s.plan.map(d => {
      const rest = d.rest ? "rest" : "";
      const items = d.items.map(i => `
        <li>
          <span class="ex-name">${exLink(i.ex)}</span>
          <span class="ex-sets">${i.sets}</span>
        </li>`).join("");
      const note = d.note ? `<div class="day-note">💡 ${d.note}</div>` : "";
      return `
        <div class="day-card ${rest}">
          <div class="day-title">
            <h4>${d.name}</h4>
            <span>${d.tag}</span>
          </div>
          <ul class="exercise-list">${items}</ul>
          ${note}
        </div>`;
    }).join("");

    out.innerHTML = `
      <div class="schedule-header">
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="schedule-meta">
          <div>Tần suất<b>${s.days}</b></div>
          <div>Thời lượng<b>${s.duration}</b></div>
          <div>Mục tiêu<b>${s.goal}</b></div>
        </div>
      </div>
      <div class="day-grid">${days}</div>`;
  }

  // ===== Volume =====
  function renderVolume() {
    const level = state.vlevel;
    const days = +state.vdays;
    const grid = $("volume-grid");
    grid.innerHTML = VOLUME_LANDMARKS.map(m => {
      const [mev, mrv] = m[level];
      const perDay = ((mev + mrv)/2 / days).toFixed(1);
      const maxPct = Math.min(100, (mrv/22)*100);
      return `
        <div class="vol-card">
          <h4><span class="emoji">${m.emoji}</span> ${m.name}</h4>
          <div class="vol-row"><span>Tối thiểu (MEV)</span><b>${mev} sets</b></div>
          <div class="vol-row"><span>Tối đa (MRV)</span><b>${mrv} sets</b></div>
          <div class="vol-bar"><div style="width:${maxPct}%"></div></div>
          <div class="vol-per-day">≈ ${perDay} set / buổi (${days} buổi/tuần)</div>
        </div>`;
    }).join("");
  }

  // ===== Exercises =====
  function renderMuscles() {
    const grid = $("muscle-grid");
    grid.innerHTML = MUSCLE_LIBRARY.map(m => `
      <div class="muscle-card">
        <h3><span class="emoji">${m.emoji}</span> ${m.name}</h3>
        <p>${m.desc}</p>
        ${m.groups.map(g => `
          <div class="ex-group">
            <h5>${g.label}</h5>
            <ul>${g.items.map(i => `<li>${exLink(i)}</li>`).join("")}</ul>
          </div>`).join("")}
      </div>`).join("");
  }

  // ===== Chip handler =====
  function bindChips() {
    document.querySelectorAll(".chip-group").forEach(group => {
      const name = group.dataset.name;
      group.addEventListener("click", e => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        group.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        state[name] = btn.dataset.val;
        if (["sex","level","pgoal"].includes(name)) renderSchedule();
        if (["vlevel","vdays"].includes(name)) renderVolume();
      });
    });
  }

  function bind() {
    bindChips();
    renderSchedule();
    renderVolume();
    renderMuscles();
  }

  return { bind };
})();
