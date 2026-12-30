const skills = [
  {
    id: "push-up",
    name: "الضغط الأساسي (Push-Up)",
    level: "beginner",
    levelLabel: "مبتدئ",
    image: "",
    summary: "تمرين أساسي لتقوية الصدر والأكتاف والترايسبس مع شد الجذع.",
    steps: [
      "ضع اليدين أعرض قليلاً من مستوى الكتفين.",
      "حافظ على استقامة الجسم من الرأس حتى الكعبين.",
      "انزل ببطء حتى يقترب الصدر من الأرض ثم ادفع للأعلى."
    ]
  },
  {
    id: "pull-up",
    name: "العقلة (Pull-Up)",
    level: "intermediate",
    levelLabel: "متوسط",
    image: "",
    summary: "أهم تمرين سحب علوي لتقوية الظهر والذراعين وقوة القبضة.",
    steps: [
      "أمسك العقلة بقبضة علوية أوسع قليلاً من الكتفين.",
      "اسحب لوحي الكتف للأسفل ثم ارفع الذقن فوق العقلة.",
      "انزل بتحكم كامل حتى فرد الذراعين."
    ]
  },
  {
    id: "handstand",
    name: "الوقوف على اليدين (Handstand)",
    level: "advanced",
    levelLabel: "متقدم",
    image: "",
    summary: "مهارة توازن وثبات عالية تعتمد على قوة الأكتاف والتحكم بالجذع.",
    steps: [
      "ابدأ بالتدريب بجانب الحائط لبناء الثبات.",
      "ادفع الأرض بقوة بالأكتاف وحافظ على شد البطن.",
      "استخدم أصابع اليدين لتعديل التوازن الدقيق."
    ]
  }
];

const grid = document.getElementById("skills-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("skill-modal");
const modalBody = document.getElementById("modal-body");

function renderSkills(level = "all") {
  const filtered = level === "all" ? skills : skills.filter((s) => s.level === level);
  grid.innerHTML = filtered
    .map(
      (skill) => `
      <article class="skill-card" data-id="${skill.id}">
        <div class="skill-media">
          ${skill.image ? `<img src="${skill.image}" alt="${skill.name}" loading="lazy" />` : `<span>بانتظار إضافة صورة التمرين</span>`}
        </div>
        <div class="skill-body">
          <span class="skill-meta">${skill.levelLabel}</span>
          <h3>${skill.name}</h3>
          <p>${skill.summary}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function openSkillModal(skillId) {
  const skill = skills.find((s) => s.id === skillId);
  if (!skill) return;

  modalBody.innerHTML = `
    <span class="skill-meta">${skill.levelLabel}</span>
    <h3 id="modal-title" style="margin-bottom:0.6rem;">${skill.name}</h3>
    <p style="color:var(--muted); margin-bottom:1rem;">${skill.summary}</p>
    <h4 style="margin-bottom:0.5rem;">خطوات التنفيذ:</h4>
    <ol style="padding-right:1.25rem; color:var(--muted);">
      ${skill.steps.map((step) => `<li style="margin-bottom:0.35rem;">${step}</li>`).join("")}
    </ol>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeSkillModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderSkills(btn.dataset.level);
  });
});

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".skill-card");
  if (card) openSkillModal(card.dataset.id);
});

modal.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-close")) closeSkillModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSkillModal();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderSkills();
