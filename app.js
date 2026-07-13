const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
let currentLanguage = "zh";
let lastResult = null;
let completionSnapshot = null;

function formatText(template, values = {}) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template
  );
}

function t(key, values) {
  const template = TEXT[currentLanguage][key] ?? TEXT.zh[key] ?? key;
  return typeof template === "string" ? formatText(template, values) : template;
}

function applyStaticTranslations() {
  if (!document.documentElement) return;
  document.documentElement.lang = currentLanguage === "en" ? "en" : "zh-CN";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (!element.dataset.zhText) element.dataset.zhText = element.textContent.trim();
    element.textContent = currentLanguage === "en" ? STATIC_EN[element.dataset.i18n] : element.dataset.zhText;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    if (!element.dataset.zhHtml) element.dataset.zhHtml = element.innerHTML;
    element.innerHTML = currentLanguage === "en" ? STATIC_EN[element.dataset.i18nHtml] : element.dataset.zhHtml;
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    if (!element.dataset.zhAriaLabel) element.dataset.zhAriaLabel = element.getAttribute("aria-label");
    element.setAttribute(
      "aria-label",
      currentLanguage === "en" ? STATIC_EN[element.dataset.i18nAriaLabel] : element.dataset.zhAriaLabel
    );
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });

  document.title = currentLanguage === "en" ? "HBTI Metabolic Tendency Assessment" : "HBTI 代谢脾气测试";
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = currentLanguage === "en"
      ? "A 16-question research prototype exploring eating, recovery, stress, and everyday activity tendencies."
      : "16 道题，发现你的代谢脾气。HBTI 是一个观察进食、恢复、压力和日常活动倾向的开源研究原型。";
  }
}

function captureCompletionState() {
  if (quizState.phase !== "completion") return null;
  return {
    goal: document.querySelector('input[name="goal"]:checked')?.value,
    profile: Object.fromEntries(PROFILE_FIELDS.map((field) => [field.id, document.getElementById(field.id)?.value || ""])),
    biomarkers: Object.fromEntries(BIOMARKERS.map((field) => [field.id, document.getElementById(field.id)?.value || ""])),
    sex: document.getElementById("sex")?.value || "",
    trainingExperience: document.getElementById("trainingExperience")?.value || "",
    riskFlags: Array.from(document.querySelectorAll('input[name="riskFlags"]:checked')).map((input) => input.value),
    openDetails: Array.from(document.querySelectorAll(".biomarker-details")).map((details) => details.open)
  };
}

function restoreCompletionState(state) {
  if (!state) return;
  const goal = document.querySelector(`input[name="goal"][value="${state.goal}"]`);
  if (goal) goal.checked = true;
  for (const [id, value] of Object.entries({ ...state.profile, ...state.biomarkers })) {
    const input = document.getElementById(id);
    if (input) input.value = value;
  }
  if (document.getElementById("sex")) document.getElementById("sex").value = state.sex;
  if (document.getElementById("trainingExperience")) {
    document.getElementById("trainingExperience").value = state.trainingExperience;
  }
  document.querySelectorAll('input[name="riskFlags"]').forEach((input) => {
    input.checked = state.riskFlags.includes(input.value);
  });
  document.querySelectorAll(".biomarker-details").forEach((details, index) => {
    details.open = Boolean(state.openDetails[index]);
  });
}

function setLanguage(language) {
  if (!TEXT[language] || language === currentLanguage) return;
  const completionState = captureCompletionState();
  currentLanguage = language;
  applyStaticTranslations();

  if (quizState.phase === "completion") renderCompletionStep(completionState);
  else if (quizState.phase === "question") renderQuestionStep();
  else if (quizState.phase === "result") {
    renderCompletionStep(completionSnapshot);
    quizState.phase = "result";
  }
  if (lastResult) renderLocalizedResult();
}

function setupLanguageSwitcher() {
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  applyStaticTranslations();
}

const BIOMARKERS = [
  {
    id: "waist",
    label: "腰围（cm）",
    hint: "可选。作为中心性肥胖相关代理指标单独展示，不改变类型。",
    type: "number",
    step: "0.1",
    min: 40,
    max: 200
  },
  {
    id: "fastingGlucose",
    label: "空腹血糖（mmol/L）",
    hint: "可选。作为糖代谢相关代理指标单独展示，不改变类型。",
    type: "number",
    step: "0.1",
    min: 2,
    max: 30
  },
  {
    id: "triglycerides",
    label: "甘油三酯（mmol/L）",
    hint: "可选。作为脂代谢相关代理指标单独展示，不改变类型。",
    type: "number",
    step: "0.1",
    min: 0.2,
    max: 20
  },
  {
    id: "restingHeartRate",
    label: "静息心率（bpm）",
    hint: "可选。作为恢复相关代理指标单独展示，不改变类型。",
    type: "number",
    step: "1",
    min: 30,
    max: 220
  },
  {
    id: "sleepHours",
    label: "平均睡眠时长（小时）",
    hint: "可选。作为恢复相关行为指标单独展示，不改变类型。",
    type: "number",
    step: "0.5",
    min: 2,
    max: 14
  },
  {
    id: "dailySteps",
    label: "平均每日步数",
    hint: "可选。作为日常活动指标单独展示，不改变类型。",
    type: "number",
    step: "100",
    min: 0,
    max: 80000
  }
];

const GOALS = {
  "fat-loss": "减脂",
  fitness: "增肌 / 健身",
  lifestyle: "改善生活方式"
};

const PROFILE_FIELDS = [
  { id: "age", label: "年龄", min: 18, max: 80, step: 1, unit: "岁" },
  { id: "height", label: "身高", min: 120, max: 230, step: 0.1, unit: "cm" },
  { id: "weight", label: "体重", min: 30, max: 300, step: 0.1, unit: "kg" }
];

const RISK_FLAGS = {
  diabetes: "糖尿病或正在接受血糖相关治疗",
  cardiovascular: "心血管疾病或运动时胸痛、晕厥",
  pregnancy: "妊娠或产后恢复期",
  eatingDisorder: "进食障碍史或当前存在明显异常进食",
  medication: "正在使用可能影响体重、食欲或代谢的药物",
  injury: "存在影响训练的损伤或疼痛"
};

const quizState = {
  currentIndex: 0,
  answers: {},
  phase: "question"
};

function renderQuiz() {
  quizState.currentIndex = 0;
  quizState.answers = {};
  quizState.phase = "question";
  renderQuestionStep();
}

function renderQuestionStep() {
  quizState.phase = "question";
  const options = t("answers");
  const question = getLocalizedQuestion(QUESTIONS[quizState.currentIndex], currentLanguage);
  const progress = Math.round(((quizState.currentIndex + 1) / QUESTIONS.length) * 100);
  const selectedValue = quizState.answers[question.id];
  let isAdvancing = false;

  quizEl.innerHTML = `
    <div class="quiz-header">
      <div>
        <p class="eyebrow">${t("questionProgress", { current: quizState.currentIndex + 1, total: QUESTIONS.length })}</p>
        <h2>${t("questionHeading")}</h2>
      </div>
      <strong>${progress}%</strong>
    </div>
    <div class="progress-track" aria-label="${t("progressLabel", { progress })}">
      <span style="width:${progress}%"></span>
    </div>
    <article class="question-step">
      <p class="question-kicker">${t("questionKicker")}</p>
      <h3 class="question-step-title">${question.title}</h3>
      <p class="dimension-copy">${question.hint}</p>
      <div class="answer-list" role="group" aria-label="${t("answerGroup")}">
        ${options
          .map(
            (option, index) => `
              <button
                class="answer-option ${selectedValue === index + 1 ? "selected" : ""}"
                type="button"
                data-value="${index + 1}"
                aria-pressed="${selectedValue === index + 1}"
              >
                <span>${index + 1}</span>
                <strong>${option}</strong>
              </button>
            `
          )
          .join("")}
      </div>
    </article>
    <div class="quiz-nav">
      <button class="secondary" id="previous-question" type="button" ${quizState.currentIndex === 0 ? "disabled" : ""}>${t("previous")}</button>
      <span>${t("autoAdvance")}</span>
    </div>
  `;

  document.querySelectorAll(".answer-option").forEach((button) => {
    button.addEventListener("click", () => {
      if (isAdvancing) return;
      isAdvancing = true;
      quizState.answers[question.id] = Number(button.dataset.value);
      document.querySelectorAll(".answer-option").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
        item.disabled = true;
      });
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      window.setTimeout(() => {
        if (quizState.currentIndex < QUESTIONS.length - 1) {
          quizState.currentIndex += 1;
          renderQuestionStep();
          quizEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          renderCompletionStep();
        }
      }, 180);
    });
  });

  document.getElementById("previous-question").addEventListener("click", () => {
    if (quizState.currentIndex > 0) {
      quizState.currentIndex -= 1;
      renderQuestionStep();
    }
  });
}

function renderCompletionStep(savedState = null) {
  quizState.phase = "completion";
  quizEl.innerHTML = `
    <div class="completion-panel">
      <p class="eyebrow">${t("completed")}</p>
      <h2>${t("completionTitle")}</h2>
      <p class="question-copy">${t("completionCopy")}</p>
      <fieldset class="goal-picker">
        <legend>${t("goalLegend")}</legend>
        <div class="goal-options">
          ${Object.entries(GOALS)
            .map(
              ([value], index) => `
                <label class="goal-option">
                  <input type="radio" name="goal" value="${value}" ${index === 0 ? "checked" : ""} />
                  <span>${getLocalizedGoal(value, currentLanguage)}</span>
                </label>
              `
            )
            .join("")}
        </div>
      </fieldset>
      <details class="biomarker-details">
        <summary>${t("profileSummary")}</summary>
        <div class="field-grid">
          ${PROFILE_FIELDS.map(
            (sourceField) => {
              const field = getLocalizedProfileField(sourceField, currentLanguage);
              return `
              <div class="field">
                <label for="${field.id}">${field.label} (${field.unit})</label>
                <input id="${field.id}" name="${field.id}" type="number" step="${field.step}" min="${field.min}" max="${field.max}" inputmode="decimal" />
                <small>${t("range", { min: field.min, max: field.max, unit: field.unit })}</small>
              </div>
            `;
            }
          ).join("")}
          <div class="field">
            <label for="sex">${t("sex")}</label>
            <select id="sex" name="sex">
              <option value="">${t("optional")}</option>
              <option value="female">${t("female")}</option>
              <option value="male">${t("male")}</option>
              <option value="other">${t("otherSex")}</option>
            </select>
          </div>
          <div class="field">
            <label for="trainingExperience">${t("trainingExperience")}</label>
            <select id="trainingExperience" name="trainingExperience">
              <option value="">${t("optional")}</option>
              <option value="none">${t("trainingNone")}</option>
              <option value="beginner">${t("trainingBeginner")}</option>
              <option value="regular">${t("trainingRegular")}</option>
              <option value="experienced">${t("trainingExperienced")}</option>
            </select>
          </div>
        </div>
      </details>
      <details class="biomarker-details">
        <summary>${t("biomarkersSummary")}</summary>
        <div class="field-grid">
          ${BIOMARKERS.map(
            (sourceField) => {
              const field = getLocalizedBiomarker(sourceField, currentLanguage);
              return `
              <div class="field">
                <label for="${field.id}">${field.label}</label>
                <input id="${field.id}" name="${field.id}" type="${field.type}" step="${field.step}" min="${field.min}" max="${field.max}" inputmode="decimal" />
                <small>${field.hint}</small>
              </div>
            `;
            }
          ).join("")}
        </div>
      </details>
      <details class="biomarker-details risk-details">
        <summary>${t("risksSummary")}</summary>
        <div class="risk-options">
          ${Object.entries(RISK_FLAGS)
            .map(
              ([value]) => `
                <label class="risk-option">
                  <input type="checkbox" name="riskFlags" value="${value}" />
                  <span>${getLocalizedRisk(value, currentLanguage)}</span>
                </label>
              `
            )
            .join("")}
        </div>
        <p class="privacy-note">${t("riskPrivacy")}</p>
      </details>
      <div class="form-errors hidden" id="form-errors" role="alert"></div>
      <div class="actions completion-actions">
        <button class="secondary" id="reset-btn" type="button">${t("reset")}</button>
        <button class="primary result-button" id="submit-btn" type="button">${t("viewResult")}</button>
      </div>
      <p class="privacy-note">${t("privacy")}</p>
    </div>
  `;

  document.getElementById("submit-btn").addEventListener("click", handleSubmit);
  document.getElementById("reset-btn").addEventListener("click", resetQuiz);
  restoreCompletionState(savedState);
}

function resetQuiz() {
  quizState.currentIndex = 0;
  quizState.answers = {};
  quizState.phase = "question";
  lastResult = null;
  completionSnapshot = null;
  resultEl.classList.add("hidden");
  resultEl.innerHTML = "";
  renderQuestionStep();
  quizEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleSubmit() {
  const rawBiomarkers = {};

  for (const field of BIOMARKERS) {
    const input = document.getElementById(field.id);
    rawBiomarkers[field.id] = input ? input.value.trim() : "";
  }

  const rawContext = {
    goal: document.querySelector('input[name="goal"]:checked')?.value,
    age: document.getElementById("age")?.value,
    height: document.getElementById("height")?.value,
    weight: document.getElementById("weight")?.value,
    sex: document.getElementById("sex")?.value,
    trainingExperience: document.getElementById("trainingExperience")?.value,
    riskFlags: Array.from(document.querySelectorAll('input[name="riskFlags"]:checked')).map((input) => input.value)
  };
  const contextResult = normalizeUserContext(rawContext, currentLanguage);
  const biomarkerResult = normalizeNumericFields(rawBiomarkers, BIOMARKERS, currentLanguage);
  const errors = [...contextResult.errors, ...biomarkerResult.errors];

  if (errors.length > 0) {
    const errorEl = document.getElementById("form-errors");
    errorEl.innerHTML = `<strong>${t("checkContent")}</strong><ul>${errors.map((error) => `<li>${error}</li>`).join("")}</ul>`;
    errorEl.classList.remove("hidden");
    errorEl.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const result = scoreAnswers(quizState.answers, biomarkerResult.value);
  result.userContext = contextResult.value;
  result.biomarkers = biomarkerResult.value;
  completionSnapshot = captureCompletionState();
  lastResult = result;
  quizState.phase = "result";
  renderLocalizedResult();
  resultEl.classList.remove("hidden");
  resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function normalizeNumericFields(rawValues, fields, language = "zh") {
  const value = {};
  const errors = [];

  for (const field of fields) {
    const raw = String(rawValues[field.id] ?? "").trim();
    if (raw === "") {
      value[field.id] = null;
      continue;
    }

    const numericValue = Number(raw);
    if (!Number.isFinite(numericValue) || numericValue < field.min || numericValue > field.max) {
      const localizedField = PROFILE_FIELDS.some((item) => item.id === field.id)
        ? getLocalizedProfileField(field, language)
        : getLocalizedBiomarker(field, language);
      errors.push(
        language === "en"
          ? `${localizedField.label} must be between ${field.min} and ${field.max}.`
          : `${localizedField.label}应在 ${field.min} 至 ${field.max} 之间。`
      );
      value[field.id] = null;
      continue;
    }
    value[field.id] = numericValue;
  }

  return { isValid: errors.length === 0, errors, value };
}

function normalizeUserContext(rawContext = {}, language = "zh") {
  const numericResult = normalizeNumericFields(rawContext, PROFILE_FIELDS, language);
  const goal = Object.hasOwn(GOALS, rawContext.goal) ? rawContext.goal : "lifestyle";
  const allowedSex = ["", "female", "male", "other"];
  const allowedExperience = ["", "none", "beginner", "regular", "experienced"];
  const riskFlags = Array.isArray(rawContext.riskFlags)
    ? rawContext.riskFlags.filter((flag) => Object.hasOwn(RISK_FLAGS, flag))
    : [];

  return {
    isValid: numericResult.isValid,
    errors: numericResult.errors,
    value: {
      goal,
      ...numericResult.value,
      sex: allowedSex.includes(rawContext.sex) ? rawContext.sex : "",
      trainingExperience: allowedExperience.includes(rawContext.trainingExperience)
        ? rawContext.trainingExperience
        : "",
      riskFlags
    }
  };
}

function scoreAnswers(answers, biomarkers = {}) {
  const bucket = {
    FS: { left: 0, right: 0, count: 0 },
    HC: { left: 0, right: 0, count: 0 },
    RW: { left: 0, right: 0, count: 0 },
    ND: { left: 0, right: 0, count: 0 }
  };

  for (const question of QUESTIONS) {
    const raw = answers[question.id];
    if (!Number.isFinite(raw) || raw < 1 || raw > 5) {
      throw new Error(`Invalid answer for ${question.id}`);
    }
    const normalized = (raw - 1) / 4;
    const dimension = bucket[question.dimension];
    const config = DIMENSIONS[question.dimension];

    if (question.direction === config.left) {
      dimension.left += normalized;
      dimension.right += 1 - normalized;
    } else {
      dimension.right += normalized;
      dimension.left += 1 - normalized;
    }

    dimension.count += 1;
  }

  const letters = [];
  const dimensionResults = Object.entries(bucket).map(([key, value]) => {
    const config = DIMENSIONS[key];
    const leftScore = Math.round((value.left / value.count) * 100);
    const rightScore = 100 - leftScore;
    const chosen = leftScore >= rightScore ? config.left : config.right;
    letters.push(chosen);

    return {
      key,
      chosen,
      leftScore,
      rightScore,
      ...config
    };
  });

  const type = letters.join("");
  const identity = getTypeIdentity(type);
  return {
    type,
    identity,
    dimensionResults,
    summary: summarizeType(type),
    biomarkerNotes: summarizeBiomarkers(biomarkers)
  };
}

function summarizeType(type) {
  return TYPE_BLURBS[type] || TYPE_BLURBS.default;
}

function getTypeIdentity(type) {
  if (TYPE_IDENTITIES[type]) {
    return {
      ...TYPE_IDENTITIES[type],
      avatarSvg: buildAvatarSvg(type, TYPE_IDENTITIES[type])
    };
  }

  const fallback = {
    nickname: "代谢观察员",
    archetype: "混合平衡派",
    oneLiner: "你的结果更接近多因素混合型，关键不是贴标签，而是识别你最先该调的杠杆。",
    vibe: ["看重节律", "先找主矛盾", "适合小步微调"]
  };

  return {
    ...fallback,
    avatarSvg: buildAvatarSvg(type, fallback)
  };
}

function renderLocalizedResult() {
  if (!lastResult) return;
  const identityText = getLocalizedIdentity(lastResult.type, currentLanguage);
  const localized = {
    ...lastResult,
    identity: {
      ...identityText,
      avatarSvg: buildAvatarSvg(lastResult.type, identityText)
    },
    summary: getLocalizedSummary(lastResult.type, currentLanguage),
    dimensionResults: lastResult.dimensionResults.map((dimension) =>
      getLocalizedDimension(dimension, currentLanguage)
    )
  };
  localized.goalActions = recommendForGoal(localized.dimensionResults, localized.userContext.goal, currentLanguage);
  localized.biomarkerNotes = summarizeBiomarkers(localized.biomarkers, currentLanguage);
  localized.aiBrief = buildAiBrief(localized, localized.userContext, currentLanguage);
  renderResult(localized);
}

function recommendForGoal(dimensionResults, goal, language = "zh") {
  const chosen = Object.fromEntries(dimensionResults.map((item) => [item.key, item.chosen]));
  if (language === "en") {
    const recommendations = {
      "fat-loss": [
        chosen.HC === "C" ? "Reduce exposure to highly rewarding food cues before tightening calorie targets." : "Use your stable hunger rhythm to build regular meals with a clear protein source.",
        chosen.ND === "D" ? "Use a conservative pace and monitor steps, fatigue, and training quality." : "Protect daily steps and low-intensity movement rather than relying only on workouts.",
        chosen.RW === "W" ? "Make sleep and stress recovery the first priority." : "Maintain regular recovery and do not treat current tolerance as unlimited capacity."
      ],
      fitness: [
        chosen.RW === "W" ? "Stabilize sleep before gradually increasing training volume or intensity." : "Progress training consistently while reviewing recovery each week.",
        chosen.FS === "S" ? "Place more carbohydrate around training and combine it with protein and fiber." : "Use stable meals around training and avoid prolonged low energy intake.",
        chosen.ND === "D" ? "Activity outside training may drop with fatigue, so monitor daily steps too." : "Use your active tendency without treating extra movement as a substitute for recovery."
      ],
      lifestyle: [
        chosen.RW === "W" ? "Fix a consistent wake time and a short pre-sleep decompression routine." : "Maintain a stable sleep window and keep observing recovery.",
        chosen.HC === "C" ? "Track one week of stress, situations, and craving triggers." : "Maintain regular meals and continue using your satiety feedback.",
        chosen.ND === "D" ? "Set an achievable minimum step target instead of trying to double activity suddenly." : "Keep walking and incidental movement as part of your daily foundation."
      ]
    };
    return recommendations[goal] || recommendations.lifestyle;
  }
  const recommendations = {
    "fat-loss": [
      chosen.HC === "C" ? "先减少高奖励食物触发场景，再考虑热量调整。" : "利用稳定饥饿节律，建立固定正餐和蛋白质来源。",
      chosen.ND === "D" ? "采用保守调整速度，同时监测步数、疲劳和训练表现。" : "保留日常步数和低强度活动，避免只依赖正式训练。",
      chosen.RW === "W" ? "先把睡眠和压力恢复列为第一优先级。" : "维持规律恢复，不把当前耐受当成无限恢复能力。"
    ],
    fitness: [
      chosen.RW === "W" ? "先稳定睡眠，再逐步增加训练量和强度。" : "可规律推进训练，但每周保留恢复监测。",
      chosen.FS === "S" ? "将碳水优先安排在训练前后，并搭配蛋白质与纤维。" : "围绕训练安排稳定餐次，避免长期能量摄入不足。",
      chosen.ND === "D" ? "训练外活动可能随疲劳下降，需要同时观察步数。" : "利用较高活动倾向，但避免把额外活动当成恢复替代品。"
    ],
    lifestyle: [
      chosen.RW === "W" ? "固定起床时间和睡前减压流程。" : "保持稳定睡眠窗口，继续观察恢复变化。",
      chosen.HC === "C" ? "记录一周压力、场景与嘴馋触发点。" : "保持规律正餐，继续利用饱腹反馈。",
      chosen.ND === "D" ? "设置容易完成的最低步数，不追求突然翻倍。" : "把步行和零碎活动保持为日常底盘。"
    ]
  };

  return recommendations[goal] || recommendations.lifestyle;
}

function buildAiBrief(result, context, language = "zh") {
  if (language === "en") {
    const identity = getLocalizedIdentity(result.type, "en");
    const summary = getLocalizedSummary(result.type, "en");
    const sexLabels = { female: "Female", male: "Male", other: "Other / prefer not to say" };
    const trainingLabels = {
      none: "No regular training",
      beginner: "Less than 1 year",
      regular: "1 to 3 years",
      experienced: "More than 3 years"
    };
    const profile = [
      context.age !== null ? `Age: ${context.age} years` : null,
      context.sex ? `Sex at birth: ${sexLabels[context.sex]}` : null,
      context.height !== null ? `Height: ${context.height} cm` : null,
      context.weight !== null ? `Weight: ${context.weight} kg` : null,
      context.trainingExperience ? `Training experience: ${trainingLabels[context.trainingExperience]}` : null
    ].filter(Boolean);
    const risks = context.riskFlags.map((flag) => getLocalizedRisk(flag, "en"));
    const riskInstruction = risks.length > 0
      ? "I selected a safety condition above. Do not provide a specific calorie deficit or high-intensity training plan. Do not suggest stopping or changing medication. First explain which questions require a physician, registered dietitian, or qualified trainer."
      : "Ask follow-up questions when information is missing. Do not diagnose disease, adjust medication, or replace professional medical judgment.";

    return `My goal: ${getLocalizedGoal(context.goal, "en")}\nHBTI type: ${result.type} (${identity.nickname})\nSummary: ${summary}\nBackground: ${profile.length > 0 ? profile.join("; ") : "Not entered"}\nSafety context: ${risks.length > 0 ? risks.join("; ") : "No special context entered"}\n\nBased on this information:\n1. Provide a four-week starting framework for nutrition, activity, training, and sleep.\n2. Explain priorities and identify what information is still missing.\n3. Treat HBTI as a research prototype without completed medical or psychometric validation, not as a diagnosis.\n4. ${riskInstruction}`;
  }
  const sexLabels = { female: "女", male: "男", other: "其他 / 不便回答" };
  const trainingLabels = {
    none: "暂无规律训练",
    beginner: "少于 1 年",
    regular: "1 至 3 年",
    experienced: "3 年以上"
  };
  const profile = [
    context.age !== null ? `年龄：${context.age} 岁` : null,
    context.sex ? `生理性别：${sexLabels[context.sex]}` : null,
    context.height !== null ? `身高：${context.height} cm` : null,
    context.weight !== null ? `体重：${context.weight} kg` : null,
    context.trainingExperience ? `训练经验：${trainingLabels[context.trainingExperience]}` : null
  ].filter(Boolean);
  const risks = context.riskFlags.map((flag) => RISK_FLAGS[flag]);
  const riskInstruction = risks.length > 0
    ? "我存在上述安全情况。不要提供具体热量缺口或高强度训练方案，不要建议停药或改药；请先说明应咨询医生、注册营养师或合格教练的问题。"
    : "如信息不足，请先提问；不要作疾病诊断、药物调整或替代专业医疗判断。";

  return `我的目标：${GOALS[context.goal]}\nHBTI 类型：${result.type}（${result.identity.nickname}）\n综合评价：${result.summary}\n基础情况：${profile.length > 0 ? profile.join("；") : "未填写"}\n安全情况：${risks.length > 0 ? risks.join("；") : "未填写特殊情况"}\n\n请基于以上信息：\n1. 给出未来 4 周饮食、活动、训练与睡眠的起步框架。\n2. 按优先级解释每项建议，并标注还缺少哪些信息。\n3. 把 HBTI 当作尚未完成医学和心理测量学验证的研究原型，不把类型当作诊断。\n4. ${riskInstruction}`;
}

function summarizeBiomarkers(biomarkers, language = "zh") {
  const notes = [];
  const hasValue = (value) => Number.isFinite(value);

  if (hasValue(biomarkers.fastingGlucose) || hasValue(biomarkers.triglycerides) || hasValue(biomarkers.waist)) {
    notes.push(language === "en"
      ? "Glucose, lipid, or waist proxies were entered. They are shown separately and do not change the F/S questionnaire result."
      : "你填写了糖代谢、脂代谢或腰围代理指标；当前仅并列展示，不改变 `F/S` 问卷结果。");
  }
  if (hasValue(biomarkers.restingHeartRate) || hasValue(biomarkers.sleepHours)) {
    notes.push(language === "en"
      ? "Recovery-related proxies were entered. They are shown separately and do not change the R/W questionnaire result."
      : "你填写了恢复相关代理指标；当前仅并列展示，不改变 `R/W` 问卷结果。");
  }
  if (hasValue(biomarkers.dailySteps)) {
    notes.push(language === "en"
      ? "Step-count data were entered. They are shown separately and do not change the N/D questionnaire result."
      : "你填写了步数数据；当前仅并列展示，不改变 `N/D` 问卷结果。");
  }
  if (notes.length === 0) {
    notes.push(language === "en"
      ? "This result comes entirely from questionnaire responses; no objective indicator changed the score."
      : "本次结果完全来自问卷作答，没有加入额外指标修正。");
  }

  return notes;
}

function createShareCardMarkup(result) {
  const topDimensions = result.dimensionResults
    .map((item) => ({
      label: item.chosen === item.left ? item.leftLabel : item.rightLabel,
      value: Math.max(item.leftScore, item.rightScore)
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);

  return `
    <section class="result-panel">
      <h3>${t("shareCard")}</h3>
      <div class="share-card" id="share-card">
        <div class="share-header">
          <div>
            <div class="share-mark">${t("shareMark")}</div>
            <h4 class="share-type">${result.identity.nickname}</h4>
            <p class="share-subtitle">${result.type} · ${result.identity.archetype}</p>
          </div>
          <div class="share-avatar">
            ${result.identity.avatarSvg}
          </div>
        </div>
        <div class="share-body">
          <div class="share-quote">
            <p>${result.identity.oneLiner}</p>
          </div>
          <div class="share-metrics">
            <ul>
              ${topDimensions.map((item) => `<li>${item.label} ${item.value}</li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="share-footer">
          <span>${t("researchFooter")}</span>
          <span>${t("dimensionFooter")}</span>
        </div>
      </div>
      <div class="share-actions">
        <button class="secondary" id="download-share-card" type="button">${t("downloadCard")}</button>
      </div>
    </section>
  `;
}

function buildShareCardSvg(result, language = currentLanguage) {
  const localizedText = (key) => TEXT[language][key] ?? TEXT.zh[key];
  const topDimensions = result.dimensionResults
    .map((item) => ({
      label: item.chosen === item.left ? item.leftLabel : item.rightLabel,
      value: Math.max(item.leftScore, item.rightScore)
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);

  const avatarSvg = result.identity.avatarSvg.replace(
    "<svg ",
    '<svg x="86" y="120" width="250" height="250" '
  );
  const oneLinerLines = wrapSvgText(result.identity.oneLiner, language === "en" ? 42 : 28);
  const summaryLines = wrapSvgText(result.summary, language === "en" ? 50 : 30);
  const metricLines = topDimensions
    .map(
      (item, index) =>
        `<text x="${380 + index * 220}" y="278" font-size="16" font-weight="700" fill="#1f2a21">${escapeXml(
          item.label
        )} ${item.value}</text>`
    )
    .join("");
  const oneLinerMarkup = oneLinerLines
    .map(
      (line, index) =>
        `<text x="380" y="${314 + index * 30}" font-size="24" fill="#5a665d">${escapeXml(line)}</text>`
    )
    .join("");
  const summaryStartY = 314 + oneLinerLines.length * 30 + 32;
  const summaryMarkup = summaryLines
    .map(
      (line, index) =>
        `<text x="380" y="${summaryStartY + index * 28}" font-size="22" fill="#5a665d">${escapeXml(line)}</text>`
    )
    .join("");

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff8ef" />
          <stop offset="100%" stop-color="#efe4d1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" rx="34" fill="url(#bg)" />
      <circle cx="1030" cy="94" r="78" fill="#f2b84b" opacity="0.24" />
      <circle cx="122" cy="542" r="120" fill="#2d7a55" opacity="0.12" />
      <rect x="40" y="40" width="1120" height="550" rx="28" fill="none" stroke="rgba(31,42,33,0.15)" stroke-dasharray="8 8" />
      <rect x="86" y="120" width="250" height="250" rx="28" fill="rgba(255,255,255,.72)" stroke="rgba(31,42,33,.12)" />
      ${avatarSvg}
      <text x="380" y="118" font-size="20" font-weight="800" letter-spacing="4" fill="#63798a">${localizedText("svgMark")}</text>
      <text x="380" y="190" font-size="${language === "en" ? 52 : 64}" font-weight="800" fill="#1f2a21">${escapeXml(result.identity.nickname)}</text>
      <text x="380" y="232" font-size="30" font-weight="700" fill="#29465b">${escapeXml(
        `${result.type} · ${result.identity.archetype}`
      )}</text>
      ${oneLinerMarkup}
      ${metricLines}
      ${summaryMarkup}
      <text x="86" y="560" font-size="18" fill="#5a665d">${localizedText("svgDisclaimer")}</text>
      <text x="820" y="560" font-size="18" fill="#5a665d">Health Biomarker Type Indicator</text>
    </svg>
  `;
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function wrapSvgText(value, size) {
  const text = String(value);
  if (text.includes(" ")) {
    const lines = [];
    let line = "";
    for (const word of text.split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (candidate.length > size && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
    return lines;
  }
  const lines = [];
  let buffer = "";

  for (const char of text) {
    buffer += char;
    if (buffer.length >= size) {
      lines.push(buffer);
      buffer = "";
    }
  }

  if (buffer) {
    lines.push(buffer);
  }

  return lines;
}

function setupShareCardDownload(result) {
  const button = document.getElementById("download-share-card");
  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    const svg = buildShareCardSvg(result, currentLanguage);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `hbti-${result.type}-${result.identity.nickname}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
}

function setupAiBriefCopy(result) {
  const button = document.getElementById("copy-ai-brief");
  const textarea = document.getElementById("ai-brief");
  if (!button || !textarea) return;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(result.aiBrief);
    } catch (_error) {
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
    }
    button.textContent = t("copiedBrief");
  });
}

function renderResult(result) {
  const hasRiskFlags = result.userContext.riskFlags.length > 0;
  resultEl.innerHTML = `
    <div>
      <p class="eyebrow">${t("yourHbti")}</p>
      <div class="type-badge">${result.type}</div>
      <div class="hero-card">
        <section class="avatar-card">
          <div class="avatar-frame">
            ${result.identity.avatarSvg}
          </div>
        </section>
        <section class="identity-card">
          <p class="archetype">${result.identity.archetype}</p>
          <h2 class="nickname">${result.identity.nickname}</h2>
          <p class="result-copy">${t("codeLabel", { type: result.type })}</p>
          <div class="trait-chips">
            ${result.identity.vibe.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <p class="identity-copy">${result.identity.oneLiner}</p>
          <p class="identity-copy">${result.summary}</p>
        </section>
      </div>
      <div class="notice">
        ${t("resultNotice")}
      </div>
      ${
        hasRiskFlags
          ? `<div class="notice safety-notice"><strong>${t("safetyTitle")}</strong> ${t("safetyNotice")}</div>`
          : ""
      }
    </div>
    <div class="result-grid">
      ${result.dimensionResults
        .map(
          (item) => `
            <section class="result-panel">
              <h3>${item.key}: ${item.chosen === item.left ? item.leftLabel : item.rightLabel}</h3>
              <p class="dimension-copy">${item.description}</p>
              <div class="score-label">${item.left} ${item.leftScore} / ${item.right} ${item.rightScore}</div>
              <div class="meter"><span style="width:${Math.max(item.leftScore, item.rightScore)}%"></span></div>
            </section>
          `
        )
        .join("")}
    </div>
    <section class="result-panel">
      <p class="eyebrow">${getLocalizedGoal(result.userContext.goal, currentLanguage)}</p>
      <h3>${t("goalActions")}</h3>
      <ul>
        ${result.goalActions.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    </section>
    <section class="result-panel ai-brief-panel">
      <p class="eyebrow">${t("continueConsultation")}</p>
      <h3>${t("copyHeading")}</h3>
      <p class="dimension-copy">${t("copyDescription")}</p>
      <textarea id="ai-brief" readonly aria-label="${t("aiBriefLabel")}">${escapeXml(result.aiBrief)}</textarea>
      <div class="share-actions">
        <button class="primary" id="copy-ai-brief" type="button">${t("copyBrief")}</button>
      </div>
    </section>
    <section class="result-panel">
      <h3>${t("indicatorNotes")}</h3>
      <ul>
        ${result.biomarkerNotes.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    </section>
    ${createShareCardMarkup(result)}
  `;

  setupShareCardDownload(result);
  setupAiBriefCopy(result);
}

setupLanguageSwitcher();
renderQuiz();
