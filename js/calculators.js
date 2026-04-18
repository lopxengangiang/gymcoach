// ===== Calculators: BMR/TDEE, BMI, Macro, 1RM, Body Fat, Water =====

const Calc = (() => {
  const $ = (id) => document.getElementById(id);

  // === Input getters (shared) ===
  function getBasics() {
    return {
      sex: $("sex").value,
      age: +$("age").value || 25,
      height: +$("height").value || 170,
      weight: +$("weight").value || 65,
      activity: +$("activity").value || 1.55,
      goal: $("goal").value,
    };
  }

  // === BMR (Mifflin-St Jeor) & TDEE ===
  function bmr({sex, age, height, weight}) {
    const base = 10*weight + 6.25*height - 5*age;
    return Math.round(sex === "male" ? base + 5 : base - 161);
  }

  function tdee() {
    const b = getBasics();
    const bmrVal = bmr(b);
    const tdeeVal = Math.round(bmrVal * b.activity);
    const adj = { cut:-500, maintain:0, bulk:300, aggressive_bulk:500 }[b.goal];
    const goalCal = tdeeVal + adj;

    $("out-bmr").textContent = bmrVal.toLocaleString("vi-VN");
    $("out-tdee").textContent = tdeeVal.toLocaleString("vi-VN");
    $("out-goal").textContent = goalCal.toLocaleString("vi-VN");
    $("out-goal-note").textContent = {
      cut:"Giảm mỡ bền vững (~0.5kg/tuần)",
      maintain:"Duy trì cân nặng hiện tại",
      bulk:"Tăng cơ lean (~0.25kg/tuần)",
      aggressive_bulk:"Bulk mạnh (0.4-0.5kg/tuần, dễ lên mỡ)",
    }[b.goal];

    const tip = $("tdee-tip");
    tip.classList.remove("hidden");
    if (b.goal === "cut") {
      tip.innerHTML = "💡 Cut thành công khi thâm hụt 15-25% TDEE. Dưới mức này cơ thể vào chế độ tiết kiệm (adaptive thermogenesis) và mất cơ nhiều.";
    } else if (b.goal.includes("bulk")) {
      tip.innerHTML = "💡 Bulk hiệu quả: dư 10-20% TDEE. Đủ để xây cơ, ít lên mỡ dư thừa. Kiểm tra mỗi 2 tuần, điều chỉnh theo cân.";
    } else {
      tip.innerHTML = "💡 Duy trì — lý tưởng cho giai đoạn recomposition (tăng cơ + giảm mỡ đồng thời) khi bạn mới tập hoặc quay lại sau nghỉ.";
    }

    // lưu để các tab khác dùng
    window.__basics = { ...b, bmr:bmrVal, tdee:tdeeVal, goalCal };
  }

  // === BMI ===
  function bmi() {
    const b = getBasics();
    const h = b.height / 100;
    const val = b.weight / (h*h);
    let cat, color;
    if (val < 18.5) { cat = "Gầy (cần tăng cân/cơ)"; color="#4cc9f0"; }
    else if (val < 23) { cat = "Bình thường (lý tưởng)"; color="#06d6a0"; }
    else if (val < 25) { cat = "Thừa cân nhẹ"; color="#ffd166"; }
    else if (val < 30) { cat = "Thừa cân"; color="#ff9f1c"; }
    else { cat = "Béo phì — nên giảm cân"; color="#ef476f"; }

    $("out-bmi").textContent = val.toFixed(1);
    const catEl = $("out-bmi-cat");
    catEl.textContent = cat;
    catEl.style.color = color;

    // Cân nặng lý tưởng — Devine
    const inches = (b.height - 152.4) / 2.54;
    const ideal = b.sex === "male" ? 50 + 2.3*inches : 45.5 + 2.3*inches;
    $("out-ideal").textContent = Math.max(40, ideal).toFixed(1) + " kg";

    const tip = $("bmi-tip");
    tip.classList.remove("hidden");
    tip.innerHTML = val < 18.5
      ? "💡 BMI thấp: ưu tiên tăng calo + đạm, tập tạ compound — tránh cardio quá nhiều."
      : val < 23
      ? "💡 Duy trì lối sống hiện tại. Có thể tập trung recomp (giảm mỡ + tăng cơ)."
      : "💡 Giảm cân an toàn 0.5-1% thể trọng/tuần. Không nhịn đói — kết hợp tập tạ để giữ cơ.";
  }

  // === Macro ===
  function macro() {
    const b = window.__basics || (tdee(), window.__basics);
    const goalCal = b.goalCal;
    const proteinRatio = +$("protein-ratio").value;
    const fatPct = +$("fat-ratio").value;

    const proteinG = Math.round(proteinRatio * b.weight);
    const fatG = Math.round((goalCal * (fatPct/100)) / 9);
    const carbCal = goalCal - proteinG*4 - fatG*9;
    const carbG = Math.max(0, Math.round(carbCal / 4));

    $("out-protein").textContent = proteinG;
    $("out-fat").textContent = fatG;
    $("out-carb").textContent = carbG;

    const total = proteinG*4 + fatG*9 + carbG*4;
    $("mb-p").style.width = (proteinG*4/total*100) + "%";
    $("mb-f").style.width = (fatG*9/total*100) + "%";
    $("mb-c").style.width = (carbG*4/total*100) + "%";

    const tip = $("macro-tip");
    tip.classList.remove("hidden");
    tip.innerHTML = `💡 Đạm ${proteinG}g · Béo ${fatG}g · Tinh bột ${carbG}g = ${Math.round(total)} kcal. Chia đều 4-5 bữa, mỗi bữa 30-40g đạm.`;
  }

  // === 1RM (Epley) ===
  function oneRM() {
    const w = +$("rm-weight").value;
    const r = +$("rm-reps").value;
    if (!w || !r) return;
    const val = Math.round(w * (1 + r/30));
    $("out-1rm").textContent = val;

    const targets = [
      { pct:95, reps:2, use:"Test sức mạnh tối đa" },
      { pct:90, reps:3, use:"Sức mạnh (strength)" },
      { pct:85, reps:5, use:"Sức mạnh + cơ (power-build)" },
      { pct:80, reps:6, use:"Hypertrophy nặng" },
      { pct:75, reps:8, use:"Hypertrophy chuẩn" },
      { pct:70, reps:10, use:"Hypertrophy + endurance" },
      { pct:65, reps:12, use:"Volume training / pump" },
      { pct:60, reps:15, use:"Endurance / warm-up" },
    ];
    const tb = $("rm-table-body");
    tb.innerHTML = targets.map(t =>
      `<tr><td><b>${t.pct}%</b></td><td>${t.reps}</td><td>${t.use}</td><td><b>${Math.round(val*t.pct/100)}</b> kg</td></tr>`
    ).join("");
  }

  // === Body Fat (US Navy) ===
  function bodyFat() {
    const b = getBasics();
    const neck = +$("bf-neck").value;
    const waist = +$("bf-waist").value;
    const hip = +$("bf-hip").value;
    const h = b.height;
    let bf;
    if (b.sex === "male") {
      bf = 495 / (1.0324 - 0.19077*Math.log10(waist - neck) + 0.15456*Math.log10(h)) - 450;
    } else {
      bf = 495 / (1.29579 - 0.35004*Math.log10(waist + hip - neck) + 0.22100*Math.log10(h)) - 450;
    }
    bf = Math.max(3, Math.min(60, bf));
    const lbm = b.weight * (1 - bf/100);
    const fatMass = b.weight - lbm;

    $("out-bf").textContent = bf.toFixed(1) + "%";
    $("out-lbm").textContent = lbm.toFixed(1);
    $("out-fatmass").textContent = fatMass.toFixed(1);

    let cat;
    if (b.sex === "male") {
      if (bf < 6) cat = "Cực thấp (vận động viên thi đấu)";
      else if (bf < 14) cat = "Fit (6 múi rõ)";
      else if (bf < 18) cat = "Lean (khỏe mạnh)";
      else if (bf < 25) cat = "Trung bình";
      else cat = "Cao — nên giảm mỡ";
    } else {
      if (bf < 14) cat = "Cực thấp (VĐV)";
      else if (bf < 21) cat = "Fit";
      else if (bf < 25) cat = "Lean";
      else if (bf < 32) cat = "Trung bình";
      else cat = "Cao";
    }
    $("out-bf-cat").textContent = cat;
  }

  // === Water ===
  function water() {
    const b = getBasics();
    const hours = +$("w-hours").value || 0;
    const climate = +$("w-climate").value || 1;
    // 35 ml/kg + 500ml/giờ tập, nhân climate
    const liters = (b.weight * 35 + hours * 500) * climate / 1000;
    $("out-water").textContent = liters.toFixed(1);
    $("out-bottle").textContent = Math.ceil(liters*1000/500);
  }

  // === Bind events ===
  function bind() {
    $("btn-tdee").addEventListener("click", tdee);
    $("btn-bmi").addEventListener("click", bmi);
    $("btn-macro").addEventListener("click", macro);
    $("btn-rm").addEventListener("click", oneRM);
    $("btn-bf").addEventListener("click", bodyFat);
    $("btn-water").addEventListener("click", water);

    // Show/hide hip for female
    $("sex").addEventListener("change", () => {
      $("bf-hip-wrap").classList.toggle("hidden", $("sex").value === "male");
    });

    // Range updates
    const pr = $("protein-ratio");
    const fr = $("fat-ratio");
    pr.addEventListener("input", () => $("protein-val").textContent = pr.value + " g/kg");
    fr.addEventListener("input", () => $("fat-val").textContent = fr.value + "%");

    // Init UI state theo giới tính mặc định
    $("bf-hip-wrap").classList.toggle("hidden", $("sex").value === "male");

    // Trigger TDEE on load
    tdee();
  }

  return { bind };
})();
