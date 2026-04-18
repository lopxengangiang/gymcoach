// ===== Dữ liệu lịch tập, volume, bài tập =====

const SCHEDULES = {
  // ====== NAM ======
  male: {
    beginner: {
      muscle: {
        title: "Full Body 3 buổi/tuần — Nam mới bắt đầu",
        desc: "Giáo án Full Body giúp người mới xây nền tảng sức mạnh toàn thân, học kỹ thuật compound lifts cơ bản.",
        days: "3 buổi / tuần (T2-T4-T6)",
        duration: "45-60 phút/buổi",
        goal: "Tăng cơ & học kỹ thuật",
        plan: [
          { name: "Ngày 1 — Full Body A", tag: "Push/Pull/Leg", items: [
            { ex: "Squat (Barbell/Smith/Goblet)", sets: "3×8-10" },
            { ex: "Bench Press (Barbell/Dumbbell)", sets: "3×8-10" },
            { ex: "Pull-up / Lat Pulldown", sets: "3×8-10" },
            { ex: "Overhead Press (DB/Barbell)", sets: "3×10" },
            { ex: "Plank", sets: "3×30-45s" },
          ], note: "Nghỉ 90-120s giữa các set. Tập trung form hơn tạ."},
          { name: "Ngày 2 — Nghỉ", tag: "Rest", rest:true, items:[
            { ex:"Đi bộ nhẹ / giãn cơ", sets:"20-30 phút" }
          ]},
          { name: "Ngày 3 — Full Body B", tag: "Hinge/Row", items:[
            { ex: "Deadlift (Romanian/Conventional)", sets: "3×6-8" },
            { ex: "Incline Press (DB/Barbell)", sets: "3×10" },
            { ex: "Barbell / Dumbbell Row", sets: "3×10" },
            { ex: "Leg Press / Lunge", sets: "3×12" },
            { ex: "Bicep Curl + Tricep Extension (superset)", sets: "3×12" },
          ], note:"Deadlift giữ lưng thẳng, đẩy bằng chân/mông."},
          { name: "Ngày 4 — Nghỉ", tag: "Rest", rest:true, items:[
            { ex:"Nghỉ hoàn toàn hoặc đi bộ", sets:"—" }
          ]},
          { name: "Ngày 5 — Full Body C", tag: "Compound mix", items:[
            { ex: "Front Squat / Leg Extension", sets: "3×10" },
            { ex: "Dip / Cable Chest Fly", sets: "3×10-12" },
            { ex: "Seated Cable Row", sets: "3×10" },
            { ex: "Lateral Raise (Dumbbell/Cable)", sets: "3×12-15" },
            { ex: "Hanging Leg Raise / Crunch", sets: "3×12" },
          ], note:"Cuối tuần tập nhẹ hơn chút nếu mệt."},
          { name: "Ngày 6-7 — Nghỉ", tag: "Rest", rest:true, items:[
            { ex:"Cardio nhẹ hoặc thể thao yêu thích", sets:"30-45 phút" }
          ]},
        ]
      },
      fatloss: {
        title: "Full Body + Cardio — Giảm mỡ cho Nam mới",
        desc: "Kết hợp tập tạ toàn thân và HIIT / cardio để tối ưu đốt mỡ, giữ cơ.",
        days: "4 buổi / tuần", duration: "60 phút/buổi", goal: "Giảm mỡ",
        plan: [
          { name:"Ngày 1 — Full Body + HIIT", tag:"Mix", items:[
            { ex:"Squat", sets:"3×12" },
            { ex:"Bench Press", sets:"3×12" },
            { ex:"Row", sets:"3×12" },
            { ex:"HIIT (30s sprint / 30s nghỉ)", sets:"8 vòng" },
          ]},
          { name:"Ngày 2 — Cardio LISS", tag:"Cardio", items:[
            { ex:"Đi bộ nghiêng / xe đạp / elliptical", sets:"40-45 phút, 120-140 bpm" },
          ], note:"LISS giúp đốt mỡ mà không gây stress cho hệ thần kinh."},
          { name:"Ngày 3 — Full Body + Core", tag:"Mix", items:[
            { ex:"Deadlift", sets:"3×8" },
            { ex:"OHP", sets:"3×10" },
            { ex:"Lat Pulldown", sets:"3×12" },
            { ex:"Plank + Russian Twist", sets:"3 vòng" },
          ]},
          { name:"Ngày 4 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Foam roll, giãn cơ",sets:"20'"}]},
          { name:"Ngày 5 — Full Body + HIIT", tag:"Mix", items:[
            { ex:"Leg Press / Lunge", sets:"3×12" },
            { ex:"Incline Press", sets:"3×12" },
            { ex:"Seated Row", sets:"3×12" },
            { ex:"Burpees + Mountain climbers", sets:"4 vòng" },
          ]},
          { name:"Ngày 6 — Cardio vui", tag:"Cardio", items:[
            { ex:"Bóng đá / cầu lông / bơi", sets:"45-60 phút"}
          ]},
          { name:"Ngày 7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ hoàn toàn",sets:"—"}]},
        ]
      },
      strength: {
        title: "StrongLifts 5x5 — Nền tảng sức mạnh",
        desc: "Phương pháp kinh điển cho người mới muốn xây sức mạnh. Chỉ 5 bài compound, tăng tạ mỗi buổi.",
        days: "3 buổi / tuần", duration: "45-60 phút/buổi", goal:"Tăng sức mạnh",
        plan:[
          { name:"Buổi A", tag:"Compound", items:[
            { ex:"Squat", sets:"5×5" },
            { ex:"Bench Press", sets:"5×5" },
            { ex:"Barbell Row", sets:"5×5" },
          ], note:"Mỗi buổi thành công tăng 2.5kg (bench/row) hoặc 5kg (squat)."},
          { name:"Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ 48h", sets:"—"}]},
          { name:"Buổi B", tag:"Compound", items:[
            { ex:"Squat", sets:"5×5" },
            { ex:"Overhead Press", sets:"5×5" },
            { ex:"Deadlift", sets:"1×5" },
          ]},
          { name:"Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ 48h",sets:"—"}]},
          { name:"Buổi A (lặp)", tag:"Compound", items:[
            { ex:"Squat", sets:"5×5" },
            { ex:"Bench Press", sets:"5×5" },
            { ex:"Barbell Row", sets:"5×5" },
          ]},
          { name:"Cuối tuần — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ hoàn toàn",sets:"—"}]},
        ]
      }
    },
    intermediate: {
      muscle: {
        title: "Push / Pull / Legs — 6 buổi/tuần",
        desc: "Chia buổi đẩy / kéo / chân, tối ưu phục hồi và volume cao cho tăng cơ.",
        days:"6 buổi / tuần", duration:"60-75 phút/buổi", goal:"Tăng cơ",
        plan:[
          { name:"Ngày 1 — Push (Ngực/Vai/Tay sau)", tag:"Push", items:[
            { ex:"Bench Press", sets:"4×6-8" },
            { ex:"Incline Dumbbell Press", sets:"4×8-10" },
            { ex:"Shoulder Press (DB/Barbell)", sets:"3×8-10" },
            { ex:"Lateral Raise", sets:"4×12-15" },
            { ex:"Cable Tricep Pushdown", sets:"3×12" },
            { ex:"Overhead Tricep Extension", sets:"3×12" },
          ]},
          { name:"Ngày 2 — Pull (Lưng/Tay trước)", tag:"Pull", items:[
            { ex:"Deadlift / Rack Pull", sets:"4×5-6" },
            { ex:"Pull-up / Lat Pulldown", sets:"4×8-10" },
            { ex:"Barbell / T-Bar Row", sets:"4×8-10" },
            { ex:"Face Pull", sets:"3×15" },
            { ex:"Barbell / EZ Bar Curl", sets:"3×10" },
            { ex:"Hammer Curl", sets:"3×12" },
          ]},
          { name:"Ngày 3 — Legs", tag:"Legs", items:[
            { ex:"Squat (Back/Front)", sets:"4×6-8" },
            { ex:"Romanian Deadlift", sets:"3×8-10" },
            { ex:"Leg Press", sets:"3×12" },
            { ex:"Leg Curl", sets:"3×12" },
            { ex:"Calf Raise", sets:"4×15" },
            { ex:"Hanging Leg Raise", sets:"3×12" },
          ]},
          { name:"Ngày 4 — Push (nhẹ hơn, vai chính)", tag:"Push", items:[
            { ex:"Overhead Press", sets:"4×6-8" },
            { ex:"Dumbbell Bench Press", sets:"3×10" },
            { ex:"Cable Chest Fly", sets:"3×12-15" },
            { ex:"Rear Delt Fly", sets:"3×15" },
            { ex:"Close-grip Bench", sets:"3×10" },
          ]},
          { name:"Ngày 5 — Pull (nhẹ hơn, lưng rộng)", tag:"Pull", items:[
            { ex:"Pull-up (weighted)", sets:"4×6-8" },
            { ex:"Seated Cable Row", sets:"3×10" },
            { ex:"Pullover / Straight-arm Pulldown", sets:"3×12" },
            { ex:"Shrug", sets:"3×12" },
            { ex:"Incline Dumbbell Curl", sets:"3×10" },
          ]},
          { name:"Ngày 6 — Legs (tập trung mông/đùi sau)", tag:"Legs", items:[
            { ex:"Deadlift", sets:"4×5" },
            { ex:"Bulgarian Split Squat", sets:"3×10/chân" },
            { ex:"Hip Thrust", sets:"3×10" },
            { ex:"Leg Extension", sets:"3×12" },
            { ex:"Standing Calf Raise", sets:"4×12" },
          ]},
          { name:"Ngày 7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Đi bộ / giãn cơ",sets:"30'"}]},
        ]
      },
      fatloss: {
        title: "Upper / Lower + Cardio — Trung cấp giảm mỡ",
        desc: "4 buổi tạ + 2 buổi cardio, giữ cơ bắp khi thâm hụt calo.",
        days:"6 buổi / tuần", duration:"50-70 phút", goal:"Giảm mỡ",
        plan:[
          { name:"Ngày 1 — Upper A", tag:"Upper", items:[
            { ex:"Bench Press", sets:"4×8" },
            { ex:"Barbell Row", sets:"4×8" },
            { ex:"Overhead Press", sets:"3×10" },
            { ex:"Lat Pulldown", sets:"3×10" },
            { ex:"Tricep + Bicep (superset)", sets:"3×12" },
          ]},
          { name:"Ngày 2 — Lower A", tag:"Lower", items:[
            { ex:"Squat", sets:"4×8" },
            { ex:"Romanian Deadlift", sets:"3×10" },
            { ex:"Walking Lunge", sets:"3×12" },
            { ex:"Leg Curl", sets:"3×12" },
            { ex:"Ab circuit", sets:"3 vòng" },
          ]},
          { name:"Ngày 3 — Cardio HIIT", tag:"Cardio", items:[
            { ex:"HIIT (bike/row/sprint)", sets:"20 phút" },
            { ex:"Core", sets:"10 phút" },
          ]},
          { name:"Ngày 4 — Upper B", tag:"Upper", items:[
            { ex:"Incline DB Press", sets:"4×10" },
            { ex:"Pull-up / Assisted", sets:"4×8" },
            { ex:"Lateral Raise", sets:"4×12" },
            { ex:"Seated Row", sets:"3×10" },
            { ex:"Cable Curl + Pushdown", sets:"3×12" },
          ]},
          { name:"Ngày 5 — Lower B", tag:"Lower", items:[
            { ex:"Deadlift", sets:"4×6" },
            { ex:"Leg Press", sets:"3×12" },
            { ex:"Hip Thrust", sets:"3×10" },
            { ex:"Calf Raise", sets:"4×15" },
            { ex:"Hanging Leg Raise", sets:"3×12" },
          ]},
          { name:"Ngày 6 — Cardio LISS", tag:"Cardio", items:[
            { ex:"Đi bộ / bơi / đạp xe", sets:"45-60 phút" },
          ]},
          { name:"Ngày 7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ hoàn toàn",sets:"—"}]},
        ]
      },
      strength: {
        title: "5/3/1 — Chu kỳ tăng sức mạnh bền vững",
        desc: "Mỗi tuần tập trung 1 compound chính (Squat/Bench/DL/OHP) theo % 1RM, tăng nhẹ mỗi chu kỳ.",
        days:"4 buổi / tuần", duration:"60-75 phút", goal:"Sức mạnh",
        plan:[
          { name:"Tuần 1: 65/75/85% × 5/5/5+", tag:"%", items:[
            { ex:"Squat (main)", sets:"5/5/5+" },
            { ex:"Front Squat / Lunge (accessory)", sets:"5×10" },
            { ex:"Leg Curl", sets:"4×10" },
          ]},
          { name:"Buổi 2 — Bench ngày", tag:"%", items:[
            { ex:"Bench Press (main)", sets:"5/5/5+" },
            { ex:"DB Bench", sets:"5×10" },
            { ex:"Row", sets:"5×10" },
          ]},
          { name:"Buổi 3 — Deadlift ngày", tag:"%", items:[
            { ex:"Deadlift (main)", sets:"5/5/5+" },
            { ex:"Pull-up", sets:"5×8" },
            { ex:"Hanging Leg Raise", sets:"3×12" },
          ]},
          { name:"Buổi 4 — OHP ngày", tag:"%", items:[
            { ex:"Overhead Press (main)", sets:"5/5/5+" },
            { ex:"Dip", sets:"5×10" },
            { ex:"Curl", sets:"5×10" },
          ]},
          { name:"Cuối tuần — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Cardio nhẹ, nghỉ",sets:"—"}]},
        ]
      }
    },
    advanced: {
      muscle: {
        title:"Bro split 5 ngày — Tách nhóm cơ",
        desc:"Phù hợp người đã tập 2+ năm, cần volume cao tập trung từng nhóm cơ.",
        days:"5 buổi / tuần", duration:"75-90 phút", goal:"Tăng cơ tối đa",
        plan:[
          { name:"Ngày 1 — Ngực", tag:"Chest", items:[
            { ex:"Bench Press", sets:"4×6-8" },
            { ex:"Incline DB Press", sets:"4×8-10" },
            { ex:"Decline Press / Dip", sets:"3×10" },
            { ex:"Cable Fly", sets:"4×12-15" },
            { ex:"Pec Deck", sets:"3×15" },
          ]},
          { name:"Ngày 2 — Lưng", tag:"Back", items:[
            { ex:"Deadlift", sets:"4×5" },
            { ex:"Weighted Pull-up", sets:"4×6-8" },
            { ex:"Barbell Row", sets:"4×8-10" },
            { ex:"T-Bar / Seated Row", sets:"3×10" },
            { ex:"Lat Pulldown", sets:"3×12" },
            { ex:"Shrug", sets:"3×12" },
          ]},
          { name:"Ngày 3 — Chân", tag:"Legs", items:[
            { ex:"Back Squat", sets:"4×6-8" },
            { ex:"RDL", sets:"4×8-10" },
            { ex:"Leg Press", sets:"3×12" },
            { ex:"Leg Extension", sets:"3×15" },
            { ex:"Leg Curl", sets:"3×12" },
            { ex:"Calf Raise", sets:"5×12" },
          ]},
          { name:"Ngày 4 — Vai", tag:"Shoulders", items:[
            { ex:"OHP / Seated DB Press", sets:"4×6-8" },
            { ex:"Arnold Press", sets:"3×10" },
            { ex:"Lateral Raise", sets:"5×12-15" },
            { ex:"Rear Delt Fly / Reverse Pec Deck", sets:"4×15" },
            { ex:"Face Pull", sets:"3×15" },
            { ex:"Shrug", sets:"3×12" },
          ]},
          { name:"Ngày 5 — Tay + Abs", tag:"Arms", items:[
            { ex:"Close-grip Bench", sets:"4×8" },
            { ex:"Skullcrusher", sets:"3×10" },
            { ex:"Cable Pushdown", sets:"3×12" },
            { ex:"Barbell Curl", sets:"4×8" },
            { ex:"Incline DB Curl", sets:"3×10" },
            { ex:"Hammer Curl", sets:"3×12" },
            { ex:"Ab circuit", sets:"4 vòng" },
          ]},
          { name:"Ngày 6-7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Hồi phục, cardio nhẹ",sets:"—"}]},
        ]
      },
      fatloss: {
        title:"PPL + Cardio — Nâng cao giảm mỡ (6 buổi)",
        desc:"Volume cao giữ cơ trong giai đoạn cutting, kết hợp HIIT + LISS.",
        days:"6 buổi / tuần", duration:"60-75 phút", goal:"Cut giữ cơ",
        plan:[
          { name:"Ngày 1 — Push", tag:"Push", items:[
            { ex:"Bench Press", sets:"4×8" },
            { ex:"OHP", sets:"3×10" },
            { ex:"Incline DB", sets:"3×10" },
            { ex:"Lateral Raise", sets:"4×15" },
            { ex:"Tricep Pushdown + Dip", sets:"3×12" },
            { ex:"HIIT kết buổi", sets:"10 phút" },
          ]},
          { name:"Ngày 2 — Pull", tag:"Pull", items:[
            { ex:"Pull-up", sets:"4×8" },
            { ex:"Row", sets:"4×10" },
            { ex:"Lat Pulldown", sets:"3×12" },
            { ex:"Face Pull", sets:"3×15" },
            { ex:"Curl + Hammer", sets:"3×12" },
            { ex:"LISS 20 phút", sets:"1" },
          ]},
          { name:"Ngày 3 — Legs", tag:"Legs", items:[
            { ex:"Squat", sets:"4×8" },
            { ex:"RDL", sets:"3×10" },
            { ex:"Lunge", sets:"3×12" },
            { ex:"Leg Curl", sets:"3×12" },
            { ex:"Calf Raise", sets:"4×15" },
          ]},
          { name:"Ngày 4-6 — Lặp lại Push/Pull/Legs (khác bài)", tag:"Mix", items:[
            { ex:"Biến thể compound + isolation khác", sets:"Tương tự" },
          ]},
          { name:"Ngày 7 — Active rest", tag:"Rest", rest:true, items:[{ex:"Đi bộ 10k bước",sets:"—"}]},
        ]
      },
      strength: {
        title:"Conjugate / Westside style",
        desc:"Xen kẽ ngày Max Effort và Dynamic Effort cho ngực/lưng và hông/đùi. Dành cho powerlifter nâng cao.",
        days:"4 buổi / tuần", duration:"75-90 phút", goal:"Sức mạnh đỉnh",
        plan:[
          { name:"T2 — ME Lower", tag:"Max", items:[
            { ex:"Variant Squat/DL lên tới 1-3RM", sets:"Làm tới max ngày đó" },
            { ex:"Good Morning / GHR", sets:"4×8" },
            { ex:"Weighted Plank", sets:"3×30s" },
          ]},
          { name:"T4 — ME Upper", tag:"Max", items:[
            { ex:"Variant Bench lên tới 1-3RM", sets:"Làm tới max" },
            { ex:"Heavy Row", sets:"4×6" },
            { ex:"Tricep heavy", sets:"3×8" },
          ]},
          { name:"T6 — DE Lower", tag:"Dynamic", items:[
            { ex:"Speed Squat @ 50-60%", sets:"10×2" },
            { ex:"Speed Pull @ 50%", sets:"6×1" },
            { ex:"Single leg work", sets:"3×10" },
          ]},
          { name:"CN — DE Upper", tag:"Dynamic", items:[
            { ex:"Speed Bench @ 50-60%", sets:"9×3" },
            { ex:"Pull-up weighted", sets:"5×5" },
            { ex:"Shoulder + arm accessory", sets:"3×10-15" },
          ]},
        ]
      }
    }
  },

  // ====== NỮ ======
  female: {
    beginner: {
      muscle: {
        title:"Full Body + Glute focus — Nữ mới tập",
        desc:"Giáo án tập trung toàn thân, nhấn mạnh vòng 3 (mông) và eo, học kỹ thuật cơ bản.",
        days:"3-4 buổi / tuần", duration:"45-60 phút", goal:"Tăng cơ & định hình",
        plan:[
          { name:"Ngày 1 — Full Body + Mông", tag:"Glute", items:[
            { ex:"Goblet Squat / Smith Squat", sets:"3×10-12" },
            { ex:"Hip Thrust / Glute Bridge", sets:"4×10-12" },
            { ex:"Lat Pulldown", sets:"3×10" },
            { ex:"Dumbbell Bench / Push-up", sets:"3×10" },
            { ex:"Plank", sets:"3×30-45s" },
          ], note:"Hip thrust nặng dần, đỉnh siết mông 1s."},
          { name:"Ngày 2 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Giãn cơ, đi bộ",sets:"20'"}]},
          { name:"Ngày 3 — Upper + Core", tag:"Upper", items:[
            { ex:"Overhead Press (DB)", sets:"3×10" },
            { ex:"Seated Row / One-arm Row", sets:"3×10" },
            { ex:"DB Curl + Tricep Kickback", sets:"3×12" },
            { ex:"Side Plank + Crunch", sets:"3 vòng" },
          ]},
          { name:"Ngày 4 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Yoga / đi bộ",sets:"30'"}]},
          { name:"Ngày 5 — Lower + Glute", tag:"Glute", items:[
            { ex:"Romanian Deadlift (DB/Barbell)", sets:"3×10" },
            { ex:"Bulgarian Split Squat", sets:"3×10/chân" },
            { ex:"Cable / Machine Glute Kickback", sets:"3×15" },
            { ex:"Abductor Machine", sets:"3×15" },
            { ex:"Calf Raise", sets:"3×15" },
          ], note:"Ưu tiên cảm nhận cơ mông co bóp hơn là nâng nặng."},
          { name:"Ngày 6-7 — Nghỉ / Cardio nhẹ", tag:"Rest", rest:true, items:[{ex:"Đi bộ / pilates",sets:"30-45 phút"}]},
        ]
      },
      fatloss: {
        title:"Full Body + HIIT — Nữ giảm mỡ mới bắt đầu",
        desc:"Kết hợp tập tạ toàn thân với HIIT ngắn, giảm mỡ mà không mất cơ.",
        days:"4 buổi / tuần", duration:"45-60 phút", goal:"Giảm mỡ, săn chắc",
        plan:[
          { name:"Ngày 1 — Full Body + HIIT", tag:"Mix", items:[
            { ex:"Goblet Squat", sets:"3×12" },
            { ex:"DB Row", sets:"3×12" },
            { ex:"Hip Thrust", sets:"3×12" },
            { ex:"HIIT (20s nhanh / 40s nghỉ)", sets:"6 vòng" },
          ]},
          { name:"Ngày 2 — Cardio LISS", tag:"Cardio", items:[
            { ex:"Đi bộ nghiêng 10-12% dốc", sets:"30-45 phút" },
          ], note:"Đi bộ dốc đốt mỡ đùi/mông hiệu quả."},
          { name:"Ngày 3 — Upper + Core", tag:"Upper", items:[
            { ex:"Lat Pulldown", sets:"3×12" },
            { ex:"DB Shoulder Press", sets:"3×10" },
            { ex:"Push-up (knee ok)", sets:"3×AMRAP" },
            { ex:"Plank + Mountain Climber", sets:"3 vòng" },
          ]},
          { name:"Ngày 4 — Nghỉ",tag:"Rest",rest:true,items:[{ex:"Yoga / giãn cơ",sets:"30'"}]},
          { name:"Ngày 5 — Lower + Glute + HIIT", tag:"Glute", items:[
            { ex:"RDL", sets:"3×10" },
            { ex:"Walking Lunge", sets:"3×20" },
            { ex:"Glute Kickback", sets:"3×15" },
            { ex:"HIIT bike/jump rope", sets:"10 phút" },
          ]},
          { name:"Ngày 6 — Cardio vui", tag:"Cardio", items:[{ex:"Zumba / bơi / đạp xe",sets:"45'"}]},
          { name:"Ngày 7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ hoàn toàn",sets:"—"}]},
        ]
      },
      strength: {
        title:"Strength Basics nữ mới tập",
        desc:"Học 5 compound cơ bản, tăng tạ đều đặn — nền tảng cho mọi mục tiêu về sau.",
        days:"3 buổi / tuần", duration:"50-60 phút", goal:"Sức mạnh nền",
        plan:[
          { name:"Buổi A", tag:"Compound", items:[
            { ex:"Goblet Squat → Back Squat", sets:"3×8" },
            { ex:"DB Bench / Push-up", sets:"3×8" },
            { ex:"Seated Row", sets:"3×10" },
            { ex:"Plank", sets:"3×45s" },
          ]},
          { name:"Nghỉ", tag:"Rest",rest:true, items:[{ex:"Nghỉ 48h",sets:"—"}]},
          { name:"Buổi B", tag:"Compound", items:[
            { ex:"Romanian Deadlift", sets:"3×8" },
            { ex:"OHP (DB)", sets:"3×8" },
            { ex:"Lat Pulldown", sets:"3×10" },
            { ex:"Hanging Knee Raise", sets:"3×10" },
          ]},
          { name:"Nghỉ", tag:"Rest",rest:true, items:[{ex:"Nghỉ",sets:"—"}]},
          { name:"Buổi A (lặp)", tag:"Compound", items:[
            { ex:"Lặp Buổi A, tăng 1-2.5kg nếu hoàn thành tốt", sets:"—" }
          ]},
          { name:"Cuối tuần", tag:"Rest",rest:true, items:[{ex:"Nghỉ / cardio nhẹ",sets:"—"}]},
        ]
      }
    },
    intermediate: {
      muscle: {
        title:"Lower focus split — Nữ trung cấp (Glute-focused)",
        desc:"3 ngày chân/mông + 2 ngày upper. Phát triển vòng 3 tối đa.",
        days:"5 buổi / tuần", duration:"60-75 phút", goal:"Tăng cơ mông/đùi",
        plan:[
          { name:"Ngày 1 — Glute-focused Leg", tag:"Glute", items:[
            { ex:"Hip Thrust", sets:"4×8-10" },
            { ex:"Sumo Deadlift / RDL", sets:"4×8-10" },
            { ex:"Cable Kickback", sets:"4×12" },
            { ex:"Abductor Machine", sets:"4×15" },
            { ex:"Glute-Ham Raise / Reverse Hyper", sets:"3×10" },
          ]},
          { name:"Ngày 2 — Upper A", tag:"Upper", items:[
            { ex:"Lat Pulldown / Pull-up", sets:"4×8-10" },
            { ex:"DB Shoulder Press", sets:"3×10" },
            { ex:"Seated Row", sets:"3×10" },
            { ex:"Lateral Raise", sets:"3×15" },
            { ex:"Tricep + Bicep", sets:"3×12" },
          ]},
          { name:"Ngày 3 — Quad-focused Leg", tag:"Legs", items:[
            { ex:"Back Squat / Front Squat", sets:"4×8" },
            { ex:"Leg Press", sets:"4×10-12" },
            { ex:"Leg Extension", sets:"3×15" },
            { ex:"Walking Lunge", sets:"3×20" },
            { ex:"Calf Raise", sets:"4×15" },
          ]},
          { name:"Ngày 4 — Upper B + Core", tag:"Upper", items:[
            { ex:"DB Bench / Incline Press", sets:"4×10" },
            { ex:"One-arm Row", sets:"3×10" },
            { ex:"Face Pull", sets:"3×15" },
            { ex:"Ab circuit", sets:"4 vòng" },
          ]},
          { name:"Ngày 5 — Glute Pump (high rep)", tag:"Glute", items:[
            { ex:"Hip Thrust (high rep)", sets:"4×15" },
            { ex:"Cable Hip Abduction", sets:"4×20" },
            { ex:"Frog Pump", sets:"3×20" },
            { ex:"Step-up", sets:"3×12" },
          ]},
          { name:"Ngày 6-7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Đi bộ, yoga",sets:"—"}]},
        ]
      },
      fatloss: {
        title:"Upper/Lower + Cardio — Nữ giảm mỡ trung cấp",
        desc:"4 buổi tạ + 2 cardio. Tập trung giữ mông/ngực/vai khi giảm mỡ.",
        days:"6 buổi / tuần", duration:"60 phút", goal:"Cut + giữ mông",
        plan:[
          { name:"Ngày 1 — Lower (glute)", tag:"Glute", items:[
            { ex:"Hip Thrust", sets:"4×10" },
            { ex:"RDL", sets:"3×10" },
            { ex:"Bulgarian Split Squat", sets:"3×12/chân" },
            { ex:"Cable Kickback", sets:"3×15" },
          ]},
          { name:"Ngày 2 — Upper", tag:"Upper", items:[
            { ex:"Lat Pulldown", sets:"4×10" },
            { ex:"DB Press", sets:"3×10" },
            { ex:"Row", sets:"3×10" },
            { ex:"Tricep + Bicep", sets:"3×12" },
          ]},
          { name:"Ngày 3 — HIIT + Core", tag:"Cardio", items:[
            { ex:"HIIT 20 phút", sets:"1" },
            { ex:"Ab circuit", sets:"4 vòng" },
          ]},
          { name:"Ngày 4 — Lower (quad)", tag:"Legs", items:[
            { ex:"Squat", sets:"4×10" },
            { ex:"Leg Press", sets:"3×12" },
            { ex:"Walking Lunge", sets:"3×20" },
          ]},
          { name:"Ngày 5 — Upper B", tag:"Upper", items:[
            { ex:"Incline DB Press", sets:"4×10" },
            { ex:"Seated Row", sets:"3×12" },
            { ex:"Lateral Raise", sets:"4×15" },
            { ex:"Plank + Side Plank", sets:"3 vòng" },
          ]},
          { name:"Ngày 6 — LISS", tag:"Cardio", items:[{ex:"Đi bộ 60 phút",sets:"—"}]},
          { name:"Ngày 7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ",sets:"—"}]},
        ]
      },
      strength: {
        title:"Powerbuilding — Nữ trung cấp mạnh hơn & săn chắc",
        desc:"Kết hợp compound heavy với isolation hypertrophy.",
        days:"4 buổi / tuần", duration:"60-75 phút", goal:"Sức mạnh + thẩm mỹ",
        plan:[
          { name:"Ngày 1 — Squat + Lower", tag:"Lower", items:[
            { ex:"Back Squat", sets:"5×5" },
            { ex:"RDL", sets:"3×8" },
            { ex:"Hip Thrust", sets:"3×10" },
            { ex:"Leg Curl", sets:"3×12" },
          ]},
          { name:"Ngày 2 — Bench + Upper", tag:"Upper", items:[
            { ex:"Bench Press", sets:"5×5" },
            { ex:"Row", sets:"4×8" },
            { ex:"OHP", sets:"3×8" },
            { ex:"Curl + Tricep", sets:"3×10" },
          ]},
          { name:"Ngày 3 — Nghỉ/Cardio", tag:"Rest", rest:true, items:[{ex:"Cardio nhẹ",sets:"30'"}]},
          { name:"Ngày 4 — Deadlift + Glute", tag:"Lower", items:[
            { ex:"Deadlift", sets:"5×5" },
            { ex:"Hip Thrust heavy", sets:"3×8" },
            { ex:"Bulgarian Split Squat", sets:"3×10" },
            { ex:"Glute Kickback", sets:"3×15" },
          ]},
          { name:"Ngày 5 — Press + Upper", tag:"Upper", items:[
            { ex:"OHP", sets:"5×5" },
            { ex:"Pull-up assisted", sets:"4×8" },
            { ex:"DB Lateral", sets:"4×12" },
            { ex:"Ab circuit", sets:"3 vòng" },
          ]},
          { name:"Ngày 6-7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Nghỉ / yoga",sets:"—"}]},
        ]
      }
    },
    advanced: {
      muscle: {
        title:"Specialization split — Nữ nâng cao",
        desc:"2 ngày Glute heavy, 1 Quad, 2 Upper — tối đa hóa phát triển mông cho người đã tập lâu.",
        days:"5-6 buổi / tuần", duration:"75 phút", goal:"Tăng mông nâng cao",
        plan:[
          { name:"Ngày 1 — Glute heavy", tag:"Glute", items:[
            { ex:"Hip Thrust", sets:"5×6-8 (heavy)" },
            { ex:"Sumo Deadlift", sets:"4×6" },
            { ex:"Walking Lunge weighted", sets:"4×12" },
            { ex:"Glute-Ham Raise", sets:"3×10" },
          ]},
          { name:"Ngày 2 — Upper (push focus)", tag:"Upper", items:[
            { ex:"DB Bench", sets:"4×10" },
            { ex:"OHP", sets:"4×8" },
            { ex:"Lateral Raise", sets:"5×12" },
            { ex:"Tricep work", sets:"3×12" },
          ]},
          { name:"Ngày 3 — Quad focus", tag:"Legs", items:[
            { ex:"Front Squat", sets:"4×8" },
            { ex:"Leg Press narrow", sets:"4×10" },
            { ex:"Leg Extension", sets:"4×15" },
            { ex:"Adductor Machine", sets:"3×15" },
          ]},
          { name:"Ngày 4 — Upper (pull)", tag:"Upper", items:[
            { ex:"Pull-up weighted", sets:"4×6" },
            { ex:"Row", sets:"4×8" },
            { ex:"Face Pull", sets:"4×15" },
            { ex:"Curl + Hammer", sets:"3×10" },
          ]},
          { name:"Ngày 5 — Glute pump", tag:"Glute", items:[
            { ex:"Hip Thrust high rep", sets:"4×15" },
            { ex:"Cable Kickback", sets:"4×15 mỗi bên" },
            { ex:"Frog Pump + Abduction", sets:"4 vòng" },
            { ex:"Step-up", sets:"3×12" },
          ]},
          { name:"Ngày 6 — Core + Cardio", tag:"Cardio", items:[
            { ex:"Ab circuit 20 phút", sets:"—" },
            { ex:"LISS 30 phút", sets:"—" },
          ]},
          { name:"Ngày 7 — Nghỉ", tag:"Rest", rest:true, items:[{ex:"Phục hồi",sets:"—"}]},
        ]
      },
      fatloss: {
        title:"Cut nâng cao — Nữ thể thao",
        desc:"Volume cao, deficit vừa, giữ mông & ngực tối đa, đẩy hiệu quả bằng HIIT.",
        days:"6 buổi / tuần", duration:"60-75 phút", goal:"Cut thẩm mỹ",
        plan:[
          { name:"Ngày 1 — Lower (glute)", tag:"Glute", items:[
            { ex:"Hip Thrust", sets:"4×10" },
            { ex:"RDL", sets:"4×10" },
            { ex:"Cable Kickback", sets:"4×15" },
            { ex:"HIIT 10 phút", sets:"—" },
          ]},
          { name:"Ngày 2 — Upper", tag:"Upper", items:[
            { ex:"DB Press", sets:"4×10" },
            { ex:"Row", sets:"4×10" },
            { ex:"Lateral Raise", sets:"4×15" },
            { ex:"Curl + Tricep", sets:"3×12" },
          ]},
          { name:"Ngày 3 — HIIT + Core", tag:"Cardio", items:[{ex:"HIIT 20' + Ab",sets:"—"}]},
          { name:"Ngày 4 — Lower (quad)", tag:"Legs", items:[
            { ex:"Squat", sets:"4×10" },
            { ex:"Leg Press", sets:"4×12" },
            { ex:"Bulgarian Split", sets:"3×10" },
          ]},
          { name:"Ngày 5 — Upper B", tag:"Upper", items:[
            { ex:"Incline Press", sets:"4×10" },
            { ex:"Pull-up assisted", sets:"4×8" },
            { ex:"Ab circuit", sets:"4 vòng" },
          ]},
          { name:"Ngày 6 — LISS", tag:"Cardio", items:[{ex:"Đi bộ dốc 60 phút",sets:"—"}]},
          { name:"Ngày 7 — Nghỉ", tag:"Rest",rest:true, items:[{ex:"Nghỉ",sets:"—"}]},
        ]
      },
      strength: {
        title:"Nâng cao sức mạnh nữ",
        desc:"Chu kỳ hóa: 4 tuần heavy, 1 tuần deload. Compound lifts là trung tâm.",
        days:"4 buổi / tuần", duration:"75 phút", goal:"PR big 3",
        plan:[
          { name:"Ngày 1 — Squat ngày", tag:"Squat", items:[
            { ex:"Back Squat", sets:"5×3-5 @ 80-85%" },
            { ex:"Pause Squat", sets:"3×5" },
            { ex:"Accessory: Lunge, GHR", sets:"3×10" },
          ]},
          { name:"Ngày 2 — Bench ngày", tag:"Bench", items:[
            { ex:"Bench", sets:"5×3-5" },
            { ex:"Close-grip Bench", sets:"3×6" },
            { ex:"Row", sets:"4×8" },
            { ex:"Tricep heavy", sets:"3×8" },
          ]},
          { name:"Ngày 3 — Deadlift ngày", tag:"DL", items:[
            { ex:"Deadlift", sets:"5×3 @ 80-85%" },
            { ex:"Deficit DL / Pause", sets:"3×5" },
            { ex:"Row + Pull-up", sets:"4×8" },
          ]},
          { name:"Ngày 4 — OHP ngày", tag:"OHP", items:[
            { ex:"OHP", sets:"5×5" },
            { ex:"Push Press", sets:"3×5" },
            { ex:"Accessory", sets:"3×10-12" },
          ]},
          { name:"Ngày 5-7 — Nghỉ tích cực", tag:"Rest", rest:true, items:[{ex:"Cardio nhẹ, yoga",sets:"—"}]},
        ]
      }
    }
  }
};

// ===== Volume landmarks (working sets per muscle per week) =====
// Dựa trên khuyến nghị của Mike Israetel / RP Strength
const VOLUME_LANDMARKS = [
  { key:"chest", emoji:"💠", name:"Ngực",     beginner:[8,10],  intermediate:[10,15], advanced:[12,20] },
  { key:"back",  emoji:"🦅", name:"Lưng",     beginner:[10,12], intermediate:[12,18], advanced:[14,22] },
  { key:"quads", emoji:"🦵", name:"Đùi trước",beginner:[8,12],  intermediate:[12,18], advanced:[14,20] },
  { key:"hams",  emoji:"🦵", name:"Đùi sau",  beginner:[6,10],  intermediate:[10,14], advanced:[12,18] },
  { key:"glutes",emoji:"🍑", name:"Mông",     beginner:[6,10],  intermediate:[10,16], advanced:[12,20] },
  { key:"shoulders",emoji:"🫳", name:"Vai",   beginner:[8,10],  intermediate:[10,16], advanced:[14,22] },
  { key:"biceps",emoji:"💪", name:"Tay trước",beginner:[6,8],   intermediate:[8,14],  advanced:[12,20] },
  { key:"triceps",emoji:"🔥",name:"Tay sau",  beginner:[6,8],   intermediate:[8,14],  advanced:[10,18] },
  { key:"calves",emoji:"🐘", name:"Bắp chân", beginner:[6,8],   intermediate:[8,14],  advanced:[10,16] },
  { key:"abs",   emoji:"🔲", name:"Bụng",     beginner:[6,10],  intermediate:[10,16], advanced:[12,20] },
];

// ===== Thư viện bài tập theo nhóm cơ =====
const MUSCLE_LIBRARY = [
  {
    key:"chest", emoji:"💠", name:"Ngực",
    desc:"Push ngang & push dốc. Compound trước, isolation sau.",
    groups:[
      { label:"Compound", items:["Bench Press (barbell/dumbbell)","Incline Press (15-30°)","Decline Press","Push-up & biến thể","Dip (ngực nghiêng người trước)"] },
      { label:"Isolation", items:["Cable Fly (low/mid/high)","Dumbbell Fly","Pec Deck / Machine Fly","Svend Press"] }
    ]
  },
  {
    key:"back", emoji:"🦅", name:"Lưng",
    desc:"Kéo dọc (xô rộng) + kéo ngang (dày lưng) + dựng lưng.",
    groups:[
      { label:"Vertical Pull", items:["Pull-up / Chin-up","Lat Pulldown (rộng/hẹp)","Assisted Pull-up"] },
      { label:"Horizontal Row", items:["Barbell Row","T-Bar Row","Dumbbell Row","Seated Cable Row","Chest-supported Row","Inverted Row"] },
      { label:"Deadlift & Posterior chain", items:["Conventional Deadlift","Sumo Deadlift","Romanian Deadlift","Rack Pull","Good Morning"] },
      { label:"Isolation / lưng giữa", items:["Face Pull","Straight-arm Pulldown","Shrug","Reverse Fly"] }
    ]
  },
  {
    key:"legs", emoji:"🦵", name:"Chân (Đùi trước/sau)",
    desc:"Squat pattern + Hinge pattern + Isolation.",
    groups:[
      { label:"Squat pattern", items:["Back Squat","Front Squat","Goblet Squat","Hack Squat","Leg Press","Bulgarian Split Squat","Lunge"] },
      { label:"Hamstring / Hinge", items:["Romanian Deadlift","Stiff-leg Deadlift","Lying/Seated Leg Curl","Nordic Curl","Good Morning","Glute-Ham Raise"] },
      { label:"Quad isolation", items:["Leg Extension","Sissy Squat","Step-up"] },
    ]
  },
  {
    key:"glutes", emoji:"🍑", name:"Mông",
    desc:"Ưu tiên cho nữ, giúp dáng đẹp và tăng sức mạnh.",
    groups:[
      { label:"Compound", items:["Hip Thrust (barbell/DB/machine)","Glute Bridge","Sumo Deadlift","Walking Lunge","Bulgarian Split Squat"] },
      { label:"Isolation", items:["Cable Kickback","Machine Kickback","Abductor Machine","Frog Pump","Cable Hip Abduction","Step-up"] },
    ]
  },
  {
    key:"shoulders", emoji:"🫳", name:"Vai (3 đầu)",
    desc:"Trước / giữa / sau — tập đều để vai tròn đẹp.",
    groups:[
      { label:"Compound", items:["Overhead Press (barbell)","Seated DB Shoulder Press","Arnold Press","Push Press","Landmine Press"] },
      { label:"Side delt (giữa)", items:["Dumbbell Lateral Raise","Cable Lateral Raise","Machine Lateral Raise","Upright Row (rộng tay)"] },
      { label:"Rear delt (sau)", items:["Reverse Pec Deck","Rear Delt Fly (DB/Cable)","Face Pull","Rear Lateral Raise"] },
    ]
  },
  {
    key:"arms", emoji:"💪", name:"Tay (Bicep & Tricep)",
    desc:"Bổ trợ cho compound. 6-12 set/tuần mỗi nhóm đã đủ.",
    groups:[
      { label:"Bicep", items:["Barbell Curl","Dumbbell Curl","Hammer Curl","Preacher Curl","Cable Curl","Incline DB Curl","Concentration Curl"] },
      { label:"Tricep", items:["Close-grip Bench Press","Dip","Skullcrusher","Cable Pushdown (thẳng/V)","Overhead Tricep Extension","Tricep Kickback"] },
    ]
  },
  {
    key:"core", emoji:"🔲", name:"Bụng & Core",
    desc:"Tập core khỏe giúp compound nặng hơn. Không spot-reduce được mỡ bụng.",
    groups:[
      { label:"Anti-extension", items:["Plank","Ab Wheel / Rollout","Dead Bug","Hollow Hold"] },
      { label:"Dynamic", items:["Hanging Leg Raise","Knee Raise","Cable Crunch","Reverse Crunch","V-up","Decline Sit-up"] },
      { label:"Rotation / Anti-rotation", items:["Russian Twist","Pallof Press","Wood Chop","Side Plank"] },
    ]
  },
  {
    key:"calves", emoji:"🐘", name:"Bắp chân",
    desc:"Tập cả đứng (gastrocnemius) và ngồi (soleus).",
    groups:[
      { label:"Đứng", items:["Standing Calf Raise (machine/barbell/smith)","Donkey Calf Raise","Single-leg Calf Raise"] },
      { label:"Ngồi", items:["Seated Calf Raise","Leg Press Calf Raise"] },
    ]
  }
];
