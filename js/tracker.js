// ===== Progress Tracker: weight log, PRs, weekly goals — all in localStorage =====

const Tracker = (() => {
  const $ = (id) => document.getElementById(id);
  const K = { weight:"gc_weight_log", pr:"gc_pr_log", goals:"gc_weekly_goals" };

  const load = (k) => JSON.parse(localStorage.getItem(k) || "[]");
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  // ===== Weight log =====
  function logWeight() {
    const date = $("wlog-date").value || new Date().toISOString().slice(0,10);
    const w = +$("wlog-weight").value;
    if (!w) return;
    const arr = load(K.weight).filter(e => e.date !== date);
    arr.push({ date, weight: w });
    arr.sort((a,b) => a.date.localeCompare(b.date));
    save(K.weight, arr);
    $("wlog-weight").value = "";
    renderWeight();
  }

  function clearWeight() {
    if (!confirm("Xóa toàn bộ dữ liệu cân nặng?")) return;
    localStorage.removeItem(K.weight);
    renderWeight();
  }

  function renderWeight() {
    const data = load(K.weight);
    drawChart(data);
    const sum = $("weight-summary");
    if (!data.length) { sum.textContent = "Chưa có dữ liệu"; return; }
    const first = data[0], last = data[data.length-1];
    const diff = (last.weight - first.weight).toFixed(1);
    const sign = diff > 0 ? "+" : "";
    sum.innerHTML = `${data.length} bản ghi · từ <b>${first.weight}kg</b> → <b>${last.weight}kg</b> · <span style="color:${diff>=0?'#06d6a0':'#ef476f'}">${sign}${diff}kg</span>`;
  }

  function drawChart(data) {
    const canvas = $("weight-chart");
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0,0,W,H);

    if (data.length < 2) {
      ctx.fillStyle = "#9aa3b2";
      ctx.font = "14px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Cần ≥ 2 bản ghi để vẽ biểu đồ", W/2, H/2);
      return;
    }

    const pad = 30;
    const weights = data.map(d => d.weight);
    const min = Math.min(...weights) - 1;
    const max = Math.max(...weights) + 1;
    const range = max - min || 1;

    // grid
    ctx.strokeStyle = "#252b38";
    ctx.lineWidth = 1;
    for (let i=0;i<=4;i++){
      const y = pad + (H-2*pad) * i/4;
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W-pad, y); ctx.stroke();
      ctx.fillStyle = "#6b7280";
      ctx.font = "10px Inter";
      ctx.textAlign = "left";
      ctx.fillText((max - range*i/4).toFixed(1)+"kg", 2, y+3);
    }

    // line
    ctx.strokeStyle = "#ff5c35";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const points = data.map((d,i) => {
      const x = pad + (W-2*pad) * (i/(data.length-1));
      const y = pad + (H-2*pad) * (1 - (d.weight-min)/range);
      return {x,y, d};
    });
    points.forEach((p,i) => i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y));
    ctx.stroke();

    // gradient fill
    const grad = ctx.createLinearGradient(0, pad, 0, H-pad);
    grad.addColorStop(0, "rgba(255,92,53,.3)");
    grad.addColorStop(1, "rgba(255,92,53,0)");
    ctx.fillStyle = grad;
    ctx.lineTo(points[points.length-1].x, H-pad);
    ctx.lineTo(points[0].x, H-pad);
    ctx.closePath();
    ctx.fill();

    // points
    ctx.fillStyle = "#ffb545";
    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.5, 0, Math.PI*2);
      ctx.fill();
    });
  }

  // ===== PR log =====
  function logPR() {
    const ex = $("plog-ex").value.trim();
    const w = +$("plog-w").value;
    const r = +$("plog-r").value;
    if (!ex || !w || !r) return;
    const arr = load(K.pr);
    arr.unshift({ ex, w, r, date: new Date().toISOString().slice(0,10) });
    save(K.pr, arr.slice(0,50));
    $("plog-ex").value = ""; $("plog-w").value = ""; $("plog-r").value = "";
    renderPR();
  }

  function delPR(i) {
    const arr = load(K.pr);
    arr.splice(i,1);
    save(K.pr, arr);
    renderPR();
  }

  function renderPR() {
    const arr = load(K.pr);
    const ul = $("pr-list");
    if (!arr.length) { ul.innerHTML = `<li class="muted">Chưa có PR nào. Hãy ghi lại thành tích tốt nhất của bạn!</li>`; return; }
    ul.innerHTML = arr.map((p,i) => {
      const e1rm = Math.round(p.w * (1 + p.r/30));
      return `
        <li>
          <div>
            <b>${escapeHtml(p.ex)}</b> — ${p.w}kg × ${p.r} rep
            <small style="display:block">≈ 1RM ${e1rm}kg · ${p.date}</small>
          </div>
          <div class="li-actions">
            <button onclick="Tracker.delPR(${i})">✕</button>
          </div>
        </li>`;
    }).join("");
  }

  // ===== Goals =====
  function addGoal() {
    const t = $("goal-text").value.trim();
    if (!t) return;
    const arr = load(K.goals);
    arr.unshift({ t, done:false, date: new Date().toISOString().slice(0,10) });
    save(K.goals, arr.slice(0,30));
    $("goal-text").value = "";
    renderGoals();
  }

  function toggleGoal(i) {
    const arr = load(K.goals);
    arr[i].done = !arr[i].done;
    save(K.goals, arr);
    renderGoals();
  }

  function delGoal(i) {
    const arr = load(K.goals);
    arr.splice(i,1);
    save(K.goals, arr);
    renderGoals();
  }

  function renderGoals() {
    const arr = load(K.goals);
    const ul = $("goal-list");
    if (!arr.length) { ul.innerHTML = `<li class="muted">Đặt mục tiêu tuần này để giữ động lực.</li>`; return; }
    ul.innerHTML = arr.map((g,i) => `
      <li class="${g.done?'done':''}">
        <span>${escapeHtml(g.t)}</span>
        <div class="li-actions">
          <button class="done-btn" onclick="Tracker.toggleGoal(${i})">${g.done?'↩':'✓'}</button>
          <button onclick="Tracker.delGoal(${i})">✕</button>
        </div>
      </li>`).join("");
  }

  function escapeHtml(s){
    return s.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  function bind() {
    $("wlog-date").value = new Date().toISOString().slice(0,10);
    $("btn-log-weight").addEventListener("click", logWeight);
    $("btn-clear-weight").addEventListener("click", clearWeight);
    $("btn-log-pr").addEventListener("click", logPR);
    $("btn-add-goal").addEventListener("click", addGoal);
    window.addEventListener("resize", () => renderWeight());
    renderWeight();
    renderPR();
    renderGoals();
  }

  return { bind, delPR, toggleGoal, delGoal };
})();
