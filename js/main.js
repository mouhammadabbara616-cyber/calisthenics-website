const DAYS = [
  { key: "sat", label: "سبت" },
  { key: "sun", label: "أحد" },
  { key: "mon", label: "إثنين" },
  { key: "tue", label: "ثلاثاء" },
  { key: "wed", label: "أربعاء" },
  { key: "thu", label: "خميس" },
  { key: "fri", label: "جمعة" }
];

const EXERCISES = [
  {
    id: 1,
    name: "ضغطات (Push Up)",
    en: "Push Up",
    image: "assets/images/01-push-up.jpg",
    type: "reps",
    targetLabel: "10–15 مرة × 3 مجموعات",
    sets: 3,
    repsText: "10 إلى 15 تكرار في كل مجموعة",
    schedule: "كل أيام الأسبوع",
    summary: "تمرين الضغط الأساسي مع الحفاظ على استقامة الجسم من الرأس حتى الكعبين.",
    steps: ["البداية (Start): ثبّت اليدين والجسم مستقيم.", "النزول (Down): انزل ببطء وتحكم.", "الصعود (Push Up): ادفع للأعلى وكرّر 10–15 مرة لـ 3 مجموعات."]
  },
  {
    id: 2,
    name: "الوقوف على اليدين على الحائط",
    en: "Handstand Hold (Wall)",
    image: "assets/images/02-handstand-hold.jpg",
    type: "timer",
    duration: 30,
    targetLabel: "30 ثانية",
    schedule: "كل أيام الأسبوع",
    summary: "الوقوف على اليدين بمساعدة الحائط مع التركيز على توازن الجسم وشد الكتفين.",
    steps: ["البداية (Kick Up): ارفع الرجلين باتجاه الحائط بهدوء.", "الوقوف (Wall Hold): اسند القدمين على الحائط وافرد الذراعين.", "الثبات (Hold): اثبت لمدة 30 ثانية متواصلة."]
  },
  {
    id: 3,
    name: "فروغ ستاند (Frog Stand)",
    en: "Frog Stand Hold",
    image: "assets/images/03-frog-stand.jpg",
    type: "timer",
    duration: 30,
    targetLabel: "30 ثانية",
    schedule: "كل أيام الأسبوع",
    summary: "نقل وزن الجسم للأمام على اليدين مع إسناد الركبتين على المرفقين للثبات.",
    steps: ["التثبيت (Setup): اجلس القرفصاء وضع اليدين على الأرض.", "الميل للأمام (Lean Forward): انقل الوزن تدريجياً للأمام.", "الثبات (Hold): ارفع القدمين عن الأرض واثبت 30 ثانية."]
  },
  {
    id: 4,
    name: "فروغ ستاند ثم الطلعة على اليدين",
    en: "Frog Stand to Handstand",
    image: "assets/images/04-frog-to-handstand.jpg",
    type: "timer",
    duration: 20,
    targetLabel: "20 ثانية",
    schedule: "كل أيام الأسبوع",
    summary: "الانتقال من وضعية فروغ ستاند بالضغط للأعلى نحو الوقوف على اليدين.",
    steps: ["فروغ ستاند: ابدأ بوضعية توازن ثابتة.", "الطلعة (Press Up): ادفع بالأكتاف وارفع الوركين والرجلين للأعلى.", "الوقوف على اليدين: حافظ على التوازن لمدة 20 ثانية."]
  },
  {
    id: 5,
    name: "ال إل سيت (L-Sit)",
    en: "L-Sit Hold",
    image: "assets/images/05-l-sit.jpg",
    type: "timer",
    duration: 20,
    targetLabel: "20 ثانية",
    schedule: "كل أيام الأسبوع",
    summary: "دفع الجسم للأعلى ورفع الأرجل باستقامة أمامية لشد البطن والأكتاف.",
    steps: ["البداية (Prep): ثبت اليدين على المتوازي أو الأرض.", "الرفع (Lift): ادفع الكتفين للأسفل وارفع الجسم والرجلين.", "الثبات (Hold): حافظ على استقامة الأرجل لمدة 20 ثانية."]
  },
  {
    id: 6,
    name: "البو ليفر (Elbow Lever)",
    en: "Elbow Lever",
    image: "assets/images/06-elbow-lever.jpg",
    type: "timer",
    duration: 20,
    targetLabel: "20 ثانية",
    schedule: "كل أيام الأسبوع",
    summary: "توازن الجسم أفقياً بالارتكاز على المرفقين مع شد الجذع والرجلين.",
    steps: ["الوضعية (Setup): ضع اليدين على الأرض واثنِ المرفقين نحو البطن.", "الميل والرفع (Tilt & Lift): مل للأمام وارفع القدمين بهدوء.", "الثبات (Hold): حافظ على التوازن الأفقي لمدة 20 ثانية."]
  },
  {
    id: 7,
    name: "البلانك (Plank)",
    en: "Plank Hold",
    image: "assets/images/07-plank.jpg",
    type: "timer",
    duration: 120,
    targetLabel: "دقيقتين (2:00)",
    schedule: "كل أيام الأسبوع",
    summary: "تمرين البلانك لشد عضلات البطن والجذع وتقوية الثبات الكامل للجسم.",
    steps: ["البداية (Position): ارتكز على الساعدين وأطراف القدمين.", "الشد (Core Tight): شد عضلات البطن وحافظ على استقامة الظهر.", "الثبات (Hold): استمر بالثبات لمدة دقيقتين (120 ثانية)."]
  },
  {
    id: 8,
    name: "تمرين معدة — تبادل الرجلين",
    en: "Alternating Leg Raises",
    image: "assets/images/08-leg-raises.jpg",
    type: "reps",
    targetLabel: "20 تكرار",
    sets: 1,
    repsTarget: 20,
    repsText: "20 تكرار (تبادل اليمين واليسار)",
    schedule: "كل أيام الأسبوع",
    summary: "استلقِ على الظهر وارفع الرجلين بالتبادل لشد عضلات البطن السفلى.",
    steps: ["رفع اليمين (Right Leg Up): ارفع الرجل اليمنى باستقامة.", "التبادل (Alternating): أنزل اليمنى وارفع اليسرى بسلاسة.", "التكرار: أكمل 20 تكرار مع إبقاء أسفل الظهر ثابتاً."]
  }
];

const STORAGE_CHECKS = "cali_elementary_checks_v1";
const STORAGE_MEASURES = "cali_elementary_measures_v2";

let checkState = JSON.parse(localStorage.getItem(STORAGE_CHECKS) || "{}");
let measureHistory = JSON.parse(localStorage.getItem(STORAGE_MEASURES) || "[]");
let activeTimerInterval = null;

function getTodayKey() {
  const map = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  return map[new Date().getDay()];
}

const daySelect = document.getElementById("active-day-select");
let activeDay = getTodayKey();
daySelect.value = activeDay;

function isChecked(exId, dayKey) {
  return Boolean(checkState[`${exId}_${dayKey}`]);
}

function toggleCheck(exId, dayKey) {
  const k = `${exId}_${dayKey}`;
  checkState[k] = !checkState[k];
  localStorage.setItem(STORAGE_CHECKS, JSON.stringify(checkState));
  renderExercises();
  updateTodayProgress();
}

function updateTodayProgress() {
  const done = EXERCISES.filter((ex) => isChecked(ex.id, activeDay)).length;
  const pct = Math.round((done / EXERCISES.length) * 100);
  document.getElementById("today-progress-count").textContent = `${done}/${EXERCISES.length}`;
  document.getElementById("today-progress-pct").textContent = `${pct}%`;
  document.getElementById("today-progress-fill").style.width = `${pct}%`;
}

function renderExercises() {
  const grid = document.getElementById("exercises-grid");
  grid.innerHTML = EXERCISES.map((ex) => {
    const doneToday = isChecked(ex.id, activeDay);
    return `
      <article class="exercise-card ${doneToday ? "done-today" : ""}">
        <div class="exercise-media">
          <img src="${ex.image}" alt="${ex.name}" loading="lazy" />
          <span class="exercise-num">${ex.id}</span>
          <span class="exercise-target-badge">${ex.targetLabel}</span>
        </div>
        <div class="exercise-body">
          <div class="exercise-title-row">
            <span class="exercise-en">${ex.en} • ${ex.schedule}</span>
            <h3>${ex.name}</h3>
          </div>
          <p class="exercise-desc">${ex.summary}</p>
          <div class="days-bar" role="group" aria-label="أيام الأسبوع للحركة ${ex.id}">
            ${DAYS.map((d) => {
              const checked = isChecked(ex.id, d.key);
              const isCurrent = d.key === activeDay;
              return `<button type="button" class="day-chip ${checked ? "checked" : ""} ${isCurrent ? "active-day" : ""}" data-ex="${ex.id}" data-day="${d.key}">${d.label}</button>`;
            }).join("")}
          </div>
          <div class="exercise-actions">
            <button type="button" class="btn btn-primary full-width" data-open="${ex.id}">
              ${ex.type === "timer" ? `ابدأ المؤقّت (${ex.targetLabel})` : `ابدأ التنفيذ (${ex.targetLabel})`}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (_) {}
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const modal = document.getElementById("exec-modal");
const modalBody = document.getElementById("modal-body");

function openExecutionModal(exId) {
  stopTimer();
  const ex = EXERCISES.find((item) => item.id === Number(exId));
  if (!ex) return;

  let interactiveHtml = "";
  if (ex.type === "timer") {
    interactiveHtml = `
      <div class="timer-box">
        <div class="timer-display" id="timer-display">${formatTime(ex.duration)}</div>
        <div class="timer-controls">
          <button type="button" class="btn btn-primary" id="timer-start">ابدأ</button>
          <button type="button" class="btn btn-outline" id="timer-pause">إيقاف مؤقت</button>
          <button type="button" class="btn btn-outline" id="timer-reset">إعادة</button>
        </div>
      </div>
    `;
  } else if (ex.sets > 1) {
    interactiveHtml = `
      <div class="timer-box">
        <p style="font-weight:800; margin-bottom:0.4rem;">${ex.repsText}</p>
        <div class="sets-row">
          ${Array.from({ length: ex.sets }, (_, i) => `<button type="button" class="set-pill" data-set="${i + 1}">المجموعة ${i + 1}</button>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="mark-done-btn">تأكيد إنجاز التمرين لليوم</button>
      </div>
    `;
  } else {
    interactiveHtml = `
      <div class="timer-box">
        <p style="font-weight:800; margin-bottom:0.35rem;">${ex.repsText}</p>
        <div class="timer-display" id="rep-count">0 / ${ex.repsTarget}</div>
        <div class="timer-controls">
          <button type="button" class="btn btn-primary" id="rep-plus">+1 تكرار</button>
          <button type="button" class="btn btn-outline" id="rep-reset">تصفير</button>
          <button type="button" class="btn btn-outline" id="mark-done-btn">تم الإنجاز</button>
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <span class="section-kicker">الحركة رقم ${ex.id} • المستوى الابتدائي</span>
    <h3 id="modal-title" style="font-size:1.45rem; font-weight:900;">${ex.name}</h3>
    <img src="${ex.image}" alt="${ex.name}" class="modal-img" />
    ${interactiveHtml}
    <h4 style="margin-bottom:0.4rem;">خطوات التنفيذ الصحيح:</h4>
    <ol style="padding-right:1.2rem; color:var(--muted); font-size:0.93rem;">
      ${ex.steps.map((s) => `<li style="margin-bottom:0.35rem;">${s}</li>`).join("")}
    </ol>
  `;

  if (ex.type === "timer") {
    let remaining = ex.duration;
    const display = document.getElementById("timer-display");
    document.getElementById("timer-start").addEventListener("click", () => {
      if (activeTimerInterval) return;
      if (remaining <= 0) remaining = ex.duration;
      activeTimerInterval = setInterval(() => {
        remaining -= 1;
        display.textContent = formatTime(Math.max(0, remaining));
        if (remaining <= 0) {
          stopTimer();
          playBeep();
          if (!isChecked(ex.id, activeDay)) toggleCheck(ex.id, activeDay);
        }
      }, 1000);
    });
    document.getElementById("timer-pause").addEventListener("click", stopTimer);
    document.getElementById("timer-reset").addEventListener("click", () => {
      stopTimer();
      remaining = ex.duration;
      display.textContent = formatTime(remaining);
    });
  } else {
    modalBody.querySelectorAll(".set-pill").forEach((pill) => {
      pill.addEventListener("click", () => pill.classList.toggle("done"));
    });
    const plusBtn = document.getElementById("rep-plus");
    if (plusBtn) {
      let count = 0;
      const repDisplay = document.getElementById("rep-count");
      plusBtn.addEventListener("click", () => {
        if (count < ex.repsTarget) {
          count += 1;
          repDisplay.textContent = `${count} / ${ex.repsTarget}`;
          if (count === ex.repsTarget) {
            playBeep();
            if (!isChecked(ex.id, activeDay)) toggleCheck(ex.id, activeDay);
          }
        }
      });
      document.getElementById("rep-reset").addEventListener("click", () => {
        count = 0;
        repDisplay.textContent = `0 / ${ex.repsTarget}`;
      });
    }
    const doneBtn = document.getElementById("mark-done-btn");
    if (doneBtn) {
      doneBtn.addEventListener("click", () => {
        if (!isChecked(ex.id, activeDay)) toggleCheck(ex.id, activeDay);
        closeModal();
      });
    }
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function stopTimer() {
  if (activeTimerInterval) {
    clearInterval(activeTimerInterval);
    activeTimerInterval = null;
  }
}

function closeModal() {
  stopTimer();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

/* Pediatric Daily Calories (IOM EER formula) + Growth Tracking */
function calculateDailyCalories(age, gender, heightCm, weightKg, activity) {
  const hMeters = heightCm / 100;
  let pa = 1.26;
  let eer = 0;

  if (gender === "boy") {
    pa = activity === "low" ? 1.13 : activity === "very_active" ? 1.42 : 1.26;
    eer = 88.5 - 61.9 * age + pa * (26.7 * weightKg + 903 * hMeters) + 25;
  } else {
    pa = activity === "low" ? 1.16 : activity === "very_active" ? 1.56 : 1.31;
    eer = 135.3 - 30.8 * age + pa * (10.0 * weightKg + 934 * hMeters) + 25;
  }

  return Math.round(eer / 10) * 10;
}

function renderMeasureHistory() {
  const container = document.getElementById("measure-history");
  if (!measureHistory.length) {
    container.innerHTML = `<p style="color:var(--muted); font-size:0.88rem;">لا توجد قياسات محفوظة بعد.</p>`;
    return;
  }
  container.innerHTML = measureHistory
    .slice()
    .reverse()
    .map(
      (m) => `
      <div class="history-item">
        <div>
          <strong>${m.name || "بطل الكالستنكس"}</strong>
          <span style="color:var(--muted); font-size:0.8rem;"> (${m.date})</span>
        </div>
        <div>
          <span>${m.height} سم</span> • <span>${m.weight} كجم</span> • <strong style="color:var(--red-bright);">${m.calories} سعرة/يوم</strong>
        </div>
      </div>
    `
    )
    .join("");
}

document.getElementById("measure-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("student-name").value.trim();
  const age = Number(document.getElementById("student-age").value);
  const gender = document.getElementById("student-gender").value;
  const activity = document.getElementById("student-activity").value;
  const height = Number(document.getElementById("student-height").value);
  const weight = Number(document.getElementById("student-weight").value);

  if (!height || !weight || !age) return;

  const calories = calculateDailyCalories(age, gender, height, weight, activity);
  const breakfastCal = Math.round(calories * 0.25);
  const lunchCal = Math.round(calories * 0.35);
  const dinnerCal = Math.round(calories * 0.25);
  const snacksCal = calories - (breakfastCal + lunchCal + dinnerCal);

  const resultEl = document.getElementById("measure-result");
  resultEl.classList.remove("empty");
  resultEl.innerHTML = `
    <div class="bmi-number">${calories.toLocaleString("en-US")} سعرة حرارية / يومياً</div>
    <p style="margin-top:0.35rem;"><strong>الطول:</strong> ${height} سم • <strong>الوزن:</strong> ${weight} كجم • <strong>العمر:</strong> ${age} سنوات</p>
    <div class="macro-split">
      <span><strong>الفطور:</strong> ~${breakfastCal} سعرة</span>
      <span><strong>الغداء:</strong> ~${lunchCal} سعرة</span>
      <span><strong>العشاء:</strong> ~${dinnerCal} سعرة</span>
      <span><strong>الوجبات الخفيفة:</strong> ~${snacksCal} سعرة</span>
    </div>
    <p class="bmi-note">هذه هي الطاقة اليومية التقريبية لدعم النمو الصحي وتمرين الكالستنكس في هذا العمر (ليست حمية لإنقاص الوزن).</p>
  `;

  measureHistory.push({
    name,
    age,
    gender,
    activity,
    height,
    weight,
    calories,
    date: new Date().toLocaleDateString("ar-EG")
  });
  localStorage.setItem(STORAGE_MEASURES, JSON.stringify(measureHistory));
  renderMeasureHistory();
});

document.getElementById("clear-history-btn").addEventListener("click", () => {
  measureHistory = [];
  localStorage.removeItem(STORAGE_MEASURES);
  renderMeasureHistory();
});

/* Events */
daySelect.addEventListener("change", () => {
  activeDay = daySelect.value;
  renderExercises();
  updateTodayProgress();
});

document.getElementById("exercises-grid").addEventListener("click", (e) => {
  const chip = e.target.closest(".day-chip");
  if (chip) {
    toggleCheck(Number(chip.dataset.ex), chip.dataset.day);
    return;
  }
  const openBtn = e.target.closest("[data-open]");
  if (openBtn) {
    openExecutionModal(openBtn.dataset.open);
  }
});

modal.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-close")) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderExercises();
updateTodayProgress();
renderMeasureHistory();
