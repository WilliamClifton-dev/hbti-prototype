const QUESTIONS = [
  {
    id: "q1",
    dimension: "FS",
    direction: "F",
    title: "两餐之间，我通常能稳定维持精力，不太需要频繁加餐。",
    hint: "对应燃料灵活性与血糖波动耐受"
  },
  {
    id: "q2",
    dimension: "FS",
    direction: "S",
    title: "高碳水一餐后，我很容易犯困、饿得快，或者注意力明显下滑。",
    hint: "对应餐后波动敏感性"
  },
  {
    id: "q3",
    dimension: "FS",
    direction: "F",
    title: "如果偶尔延后吃饭，我的状态通常还算稳定，不会立刻变得很难受。",
    hint: "对应空腹适应能力"
  },
  {
    id: "q4",
    dimension: "FS",
    direction: "S",
    title: "我对甜食、精制主食或奶茶这类高奖励碳水的反应特别强。",
    hint: "对应糖奖励与耐受差异"
  },
  {
    id: "q5",
    dimension: "HC",
    direction: "H",
    title: "我的饥饿感比较规律，接近生理信号，而不是突然被某种食物勾起来。",
    hint: "对应饥饿稳定性"
  },
  {
    id: "q6",
    dimension: "HC",
    direction: "C",
    title: "压力、无聊或情绪波动时，我明显更想吃高热量食物。",
    hint: "对应情绪性进食倾向"
  },
  {
    id: "q7",
    dimension: "HC",
    direction: "H",
    title: "只要一餐蛋白质和纤维够，我通常能比较自然地停下来，不容易失控。",
    hint: "对应饱腹反馈"
  },
  {
    id: "q8",
    dimension: "HC",
    direction: "C",
    title: "我经常不是因为饿，而是因为想吃某个味道、口感或零食而进食。",
    hint: "对应奖励驱动"
  },
  {
    id: "q9",
    dimension: "RW",
    direction: "R",
    title: "睡好一晚后，我的训练恢复、精神和食欲通常都会明显改善。",
    hint: "对应恢复响应"
  },
  {
    id: "q10",
    dimension: "RW",
    direction: "W",
    title: "一旦连续几天睡眠不足，我就更容易暴食、浮肿或体重波动。",
    hint: "对应压力脆弱性"
  },
  {
    id: "q11",
    dimension: "RW",
    direction: "R",
    title: "我通常能承受适量训练，不太会因为轻中度运动就恢复很久。",
    hint: "对应恢复效率"
  },
  {
    id: "q12",
    dimension: "RW",
    direction: "W",
    title: "高压阶段时，我的食欲、能量和作息很容易一起失控。",
    hint: "对应压力耦合"
  },
  {
    id: "q13",
    dimension: "ND",
    direction: "N",
    title: "我平时会自然地多走动、换姿势、站起来或者做零碎活动。",
    hint: "对应 NEAT 倾向"
  },
  {
    id: "q14",
    dimension: "ND",
    direction: "D",
    title: "一旦吃少一点或训练多一点，我会很快变懒、变冷或不想动。",
    hint: "对应节能防御"
  },
  {
    id: "q15",
    dimension: "ND",
    direction: "N",
    title: "就算没有专门运动，我每天的总活动量通常也不算低。",
    hint: "对应自发活动水平"
  },
  {
    id: "q16",
    dimension: "ND",
    direction: "D",
    title: "节食时，我的身体很像会主动省电，日常活动欲望明显下降。",
    hint: "对应适应性代谢节能"
  }
];

const DIMENSIONS = {
  FS: {
    left: "F",
    right: "S",
    leftLabel: "Fuel Flexible",
    rightLabel: "Sugar Sensitive",
    description: "反映你对空腹、碳水波动与燃料切换的耐受差异。"
  },
  HC: {
    left: "H",
    right: "C",
    leftLabel: "Hunger Stable",
    rightLabel: "Craving Reactive",
    description: "反映你的饥饿节律更接近生理驱动，还是更受奖励与情绪驱动。"
  },
  RW: {
    left: "R",
    right: "W",
    leftLabel: "Recovery Efficient",
    rightLabel: "Stress Wired",
    description: "反映睡眠、压力与恢复对你代谢状态的影响强弱。"
  },
  ND: {
    left: "N",
    right: "D",
    leftLabel: "Naturally Active",
    rightLabel: "Energy Defending",
    description: "反映你是更容易维持高 NEAT，还是更容易进入节能防御。"
  }
};

const TYPE_BLURBS = {
  FSRN: "你可能更适合从规律训练、稳定蛋白质摄入和高日常活动量中获益，属于相对稳健型画像。",
  SCWD: "你可能同时受到碳水波动、压力和节能防御的影响，更适合先稳定恢复与饮食结构，而不是激进节食。",
  default: "这是一个代谢倾向画像，不是固定命运。你的关键价值不在标签本身，而在知道该优先调整什么。"
};

const TYPE_IDENTITIES = {
  FHRN: {
    nickname: "自律永动机",
    archetype: "稳态行动派",
    oneLiner: "节律稳、恢复快、活动高，像一台很会自己校准的代谢引擎。",
    vibe: ["吃饭有章法", "训练恢复快", "日常很能动"]
  },
  FHRD: {
    nickname: "省电续航王",
    archetype: "耐力节奏派",
    oneLiner: "你通常能稳住节律，但在能量赤字下会进入精打细算模式。",
    vibe: ["耐饿能力不错", "恢复相对稳定", "节食时容易省电"]
  },
  FHCN: {
    nickname: "会吃会练星人",
    archetype: "灵活贪鲜派",
    oneLiner: "底层代谢弹性不错，但对好吃的也很有感，属于会享受也会收得住的一型。",
    vibe: ["进餐适应性强", "嘴巴很诚实", "动起来就能拉回状态"]
  },
  FHCD: {
    nickname: "真香掌控者",
    archetype: "克制拉扯派",
    oneLiner: "你能感知饱腹，但奖励型食物仍然很有号召力，尤其在疲劳时更明显。",
    vibe: ["平时不算乱", "遇到好吃的会动摇", "节能防御要提防"]
  },
  FWRN: {
    nickname: "硬撑推进器",
    archetype: "高压输出派",
    oneLiner: "你天生像台推进器，能扛能冲，但如果把恢复优势用过头，也会突然掉线。",
    vibe: ["输出欲强", "抗压表面不错", "需要主动安排恢复"]
  },
  FWRD: {
    nickname: "熬夜扛把子",
    archetype: "顶着干派",
    oneLiner: "你能硬顶一阵，但代价常常延后出现，容易在压力后进入疲惫和节能状态。",
    vibe: ["能扛事", "恢复被透支", "后劲容易掉"]
  },
  FWCN: {
    nickname: "失控小火箭",
    archetype: "冲刺爆发派",
    oneLiner: "状态好时像火箭，状态差时也容易被情绪和压力点燃，是高波动高感染力的一型。",
    vibe: ["节奏起伏大", "压力会放大食欲", "活动量能救场"]
  },
  FWCD: {
    nickname: "报复性干饭王",
    archetype: "高压补偿派",
    oneLiner: "你最需要的不是更狠的计划，而是减少压力透支和报复性补偿的循环。",
    vibe: ["情绪性进食明显", "恢复容易断档", "节食反弹风险高"]
  },
  SHRN: {
    nickname: "控糖优等生",
    archetype: "结构管理派",
    oneLiner: "你对碳水波动较敏感，但自我管理感不错，适合用结构化饮食换稳定输出。",
    vibe: ["血糖波动敏感", "规律感较强", "动起来状态回升"]
  },
  SHRD: {
    nickname: "小心囤囤怪",
    archetype: "谨慎保守派",
    oneLiner: "你偏向稳一点、慢一点，吃和动都需要更聪明的分配，而不是硬拼。",
    vibe: ["对碳水更谨慎", "能量分配保守", "容易节能防御"]
  },
  SHCN: {
    nickname: "奶茶雷达",
    archetype: "诱惑感应派",
    oneLiner: "你对高奖励碳水和口味刺激很敏锐，但只要活动和结构在线，依然能把节奏拉回来。",
    vibe: ["甜食吸引力大", "节律还能守住", "需要环境管理"]
  },
  SHCD: {
    nickname: "碳水心动选手",
    archetype: "快乐囤积派",
    oneLiner: "这类人最容易和高奖励食物建立深连接，越疲惫越想靠吃来补情绪和能量。",
    vibe: ["容易想吃点什么", "喜欢口感奖励", "节食时更难稳"]
  },
  SWRN: {
    nickname: "高压陀螺",
    archetype: "紧绷维持派",
    oneLiner: "你能一边扛压一边推进，但身体对压力和碳水波动都比较敏感，需要更稳的恢复底盘。",
    vibe: ["压力感应强", "恢复会牵动食欲", "忙起来停不下"]
  },
  SWRD: {
    nickname: "一累就省电",
    archetype: "防御预警派",
    oneLiner: "这是很典型的‘一累就乱、一少吃就省电’类型，所有策略都应该从减压和防崩开始。",
    vibe: ["高压容易失衡", "节食容易低能量", "需要慢变量策略"]
  },
  SWCN: {
    nickname: "情绪点单员",
    archetype: "敏感补偿派",
    oneLiner: "你的食欲、情绪和压力耦合度比较高，最有效的改变往往不是管住嘴，而是先换环境和作息。",
    vibe: ["压力放大嘴馋", "甜食容易上头", "状态好坏差很多"]
  },
  SWCD: {
    nickname: "压力囤囤兽",
    archetype: "防御蓄能派",
    oneLiner: "这是最容易被压力、奖励性进食和节能防御同时拉扯的一型，适合从最低摩擦的稳定习惯入手。",
    vibe: ["高压时最难稳", "容易报复性进食", "需要先稳住生活系统"]
  }
};

const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");

const BIOMARKERS = [
  {
    id: "waist",
    label: "腰围（cm）",
    hint: "可选。腰围偏高时，作为 `S` 倾向的弱修正信号。",
    type: "number",
    step: "0.1"
  },
  {
    id: "fastingGlucose",
    label: "空腹血糖（mmol/L）",
    hint: "可选。较高数值会轻度推高 `S` 倾向。",
    type: "number",
    step: "0.1"
  },
  {
    id: "triglycerides",
    label: "甘油三酯（mmol/L）",
    hint: "可选。较高数值会轻度推高 `S` 倾向。",
    type: "number",
    step: "0.1"
  },
  {
    id: "restingHeartRate",
    label: "静息心率（bpm）",
    hint: "可选。较高数值会轻度推高 `W` 倾向。",
    type: "number",
    step: "1"
  },
  {
    id: "sleepHours",
    label: "平均睡眠时长（小时）",
    hint: "可选。偏低时长会轻度推高 `W` 倾向。",
    type: "number",
    step: "0.5"
  },
  {
    id: "dailySteps",
    label: "平均每日步数",
    hint: "可选。较高步数会轻度推高 `N` 倾向，较低步数会轻度推高 `D` 倾向。",
    type: "number",
    step: "100"
  }
];

const quizState = {
  currentIndex: 0,
  answers: {}
};

function renderQuiz() {
  quizState.currentIndex = 0;
  quizState.answers = {};
  renderQuestionStep();
}

function renderQuestionStep() {
  const options = ["非常不同意", "不同意", "不确定", "同意", "非常同意"];
  const question = QUESTIONS[quizState.currentIndex];
  const progress = Math.round(((quizState.currentIndex + 1) / QUESTIONS.length) * 100);
  const selectedValue = quizState.answers[question.id];
  let isAdvancing = false;

  quizEl.innerHTML = `
    <div class="quiz-header">
      <div>
        <p class="eyebrow">第 ${quizState.currentIndex + 1} / ${QUESTIONS.length} 题</p>
        <h2>凭最近 2 至 3 个月的真实状态回答</h2>
      </div>
      <strong>${progress}%</strong>
    </div>
    <div class="progress-track" aria-label="测试进度 ${progress}%">
      <span style="width:${progress}%"></span>
    </div>
    <article class="question-step">
      <p class="question-kicker">不要选理想中的自己</p>
      <h3 class="question-step-title">${question.title}</h3>
      <p class="dimension-copy">${question.hint}</p>
      <div class="answer-list" role="group" aria-label="请选择符合程度">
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
      <button class="secondary" id="previous-question" type="button" ${quizState.currentIndex === 0 ? "disabled" : ""}>上一题</button>
      <span>选择后自动进入下一题</span>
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

function renderCompletionStep() {
  quizEl.innerHTML = `
    <div class="completion-panel">
      <p class="eyebrow">16 / 16 已完成</p>
      <h2>你的代谢脾气已经拼好了</h2>
      <p class="question-copy">可以直接看结果。若你手边刚好有指标，也可以选填，让结果多一点参考信息。</p>
      <details class="biomarker-details">
        <summary>选填代谢指标（不填写也能出结果）</summary>
        <div class="field-grid">
          ${BIOMARKERS.map(
            (field) => `
              <div class="field">
                <label for="${field.id}">${field.label}</label>
                <input id="${field.id}" name="${field.id}" type="${field.type}" step="${field.step}" min="0" inputmode="decimal" />
                <small>${field.hint}</small>
              </div>
            `
          ).join("")}
        </div>
      </details>
      <div class="actions completion-actions">
        <button class="secondary" id="reset-btn" type="button">重新作答</button>
        <button class="primary result-button" id="submit-btn" type="button">查看我的 HBTI 结果</button>
      </div>
      <p class="privacy-note">答案只在当前页面计算，不会上传或保存。</p>
    </div>
  `;

  document.getElementById("submit-btn").addEventListener("click", handleSubmit);
  document.getElementById("reset-btn").addEventListener("click", resetQuiz);
}

function resetQuiz() {
  quizState.currentIndex = 0;
  quizState.answers = {};
  resultEl.classList.add("hidden");
  resultEl.innerHTML = "";
  renderQuestionStep();
  quizEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleSubmit() {
  const biomarkers = {};

  for (const field of BIOMARKERS) {
    const input = document.getElementById(field.id);
    const value = input ? input.value.trim() : "";
    biomarkers[field.id] = value === "" ? null : Number(value);
  }

  const result = scoreAnswers(quizState.answers, biomarkers);
  renderResult(result);
  resultEl.classList.remove("hidden");
  resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function scoreAnswers(answers, biomarkers) {
  const bucket = {
    FS: { left: 0, right: 0, count: 0 },
    HC: { left: 0, right: 0, count: 0 },
    RW: { left: 0, right: 0, count: 0 },
    ND: { left: 0, right: 0, count: 0 }
  };

  for (const question of QUESTIONS) {
    const raw = answers[question.id];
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

  applyBiomarkerModifiers(bucket, biomarkers);

  const letters = [];
  const dimensionResults = Object.entries(bucket).map(([key, value]) => {
    const config = DIMENSIONS[key];
    const leftScore = Math.round((value.left / value.count) * 100);
    const rightScore = Math.round((value.right / value.count) * 100);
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
    actions: recommendActions(dimensionResults),
    biomarkerNotes: summarizeBiomarkers(biomarkers)
  };
}

function applyBiomarkerModifiers(bucket, biomarkers) {
  const addSignal = (dimensionKey, side, amount) => {
    if (!amount) {
      return;
    }
    bucket[dimensionKey][side] += amount;
    bucket[dimensionKey].count += amount;
  };

  if (biomarkers.waist !== null && biomarkers.waist >= 90) {
    addSignal("FS", "right", 0.6);
  }
  if (biomarkers.fastingGlucose !== null && biomarkers.fastingGlucose >= 5.6) {
    addSignal("FS", "right", 0.8);
  }
  if (biomarkers.triglycerides !== null && biomarkers.triglycerides >= 1.7) {
    addSignal("FS", "right", 0.6);
  }
  if (biomarkers.restingHeartRate !== null && biomarkers.restingHeartRate >= 75) {
    addSignal("RW", "right", 0.5);
  }
  if (biomarkers.sleepHours !== null && biomarkers.sleepHours < 6.5) {
    addSignal("RW", "right", 0.7);
  }
  if (biomarkers.dailySteps !== null && biomarkers.dailySteps >= 9000) {
    addSignal("ND", "left", 0.7);
  }
  if (biomarkers.dailySteps !== null && biomarkers.dailySteps < 5000) {
    addSignal("ND", "right", 0.7);
  }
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

function buildAvatarSvg(type, identity) {
  const palette = {
    F: { bg: "#e5f4e8", accent: "#2d7a55", emblem: "#f2b84b" },
    S: { bg: "#fff0e2", accent: "#c7672f", emblem: "#e34f4f" },
    H: { shirt: "#2f6e56", cheeks: "#f0b6a4" },
    C: { shirt: "#b85c34", cheeks: "#eca58d" },
    R: { hair: "#243e35", aura: "#9ad7b6" },
    W: { hair: "#55352d", aura: "#f0b48c" },
    N: { prop: "spark", shoe: "#376f8a" },
    D: { prop: "shield", shoe: "#7a5d3c" }
  };

  const colors = {
    bg: palette[type[0]].bg,
    accent: palette[type[0]].accent,
    emblem: palette[type[0]].emblem,
    shirt: palette[type[1]].shirt,
    cheeks: palette[type[1]].cheeks,
    hair: palette[type[2]].hair,
    aura: palette[type[2]].aura,
    shoe: palette[type[3]].shoe
  };

  const propMarkup =
    type[3] === "N"
      ? `<path d="M206 204c12-18 25-19 32-2-17-2-24 6-27 19-9-5-10-11-5-17Z" fill="${colors.emblem}" />
         <circle cx="224" cy="186" r="7" fill="${colors.accent}" />`
      : `<path d="M202 188l20-12 20 12v24c0 20-19 28-20 29-1-1-20-9-20-29v-24Z" fill="${colors.emblem}" />
         <path d="M222 186v47" stroke="${colors.accent}" stroke-width="4" stroke-linecap="round" />`;

  const eyeMarkup =
    type[2] === "R"
      ? `<path d="M115 130c7-7 18-7 25 0" stroke="#1f2a21" stroke-width="4" stroke-linecap="round" fill="none" />
         <path d="M164 130c7-7 18-7 25 0" stroke="#1f2a21" stroke-width="4" stroke-linecap="round" fill="none" />`
      : `<circle cx="128" cy="132" r="5" fill="#1f2a21" />
         <circle cx="176" cy="132" r="5" fill="#1f2a21" />`;

  const mouthMarkup =
    type[1] === "C"
      ? `<path d="M132 166c10 12 31 12 41 0" stroke="#8c3e30" stroke-width="4" stroke-linecap="round" fill="none" />`
      : `<path d="M136 162c11 6 25 6 36 0" stroke="#8c3e30" stroke-width="4" stroke-linecap="round" fill="none" />`;

  return `
    <svg viewBox="0 0 280 280" role="img" aria-label="${type} ${identity.nickname}">
      <rect width="280" height="280" rx="32" fill="${colors.bg}" />
      <circle cx="56" cy="52" r="22" fill="${colors.aura}" opacity="0.7" />
      <circle cx="228" cy="46" r="16" fill="${colors.emblem}" opacity="0.8" />
      <circle cx="140" cy="118" r="56" fill="#f7d6c5" />
      <path d="M86 116c0-39 25-66 54-66 47 0 68 27 66 76-21-23-54-33-120-10Z" fill="${colors.hair}" />
      <circle cx="111" cy="149" r="7" fill="${colors.cheeks}" opacity="0.7" />
      <circle cx="193" cy="149" r="7" fill="${colors.cheeks}" opacity="0.7" />
      ${eyeMarkup}
      ${mouthMarkup}
      <path d="M95 208c8-27 27-41 45-41s37 14 45 41v27H95v-27Z" fill="${colors.shirt}" />
      <rect x="123" y="174" width="34" height="22" rx="10" fill="#f7d6c5" />
      <path d="M104 234h30v14h-34c0-8 2-12 4-14Z" fill="${colors.shoe}" />
      <path d="M176 234h30c3 3 4 7 4 14h-34v-14Z" fill="${colors.shoe}" />
      <circle cx="88" cy="226" r="18" fill="${colors.accent}" opacity="0.12" />
      ${propMarkup}
      <rect x="26" y="222" width="98" height="28" rx="14" fill="rgba(255,255,255,0.72)" />
      <text x="75" y="241" text-anchor="middle" font-size="14" font-weight="800" fill="${colors.accent}">${identity.nickname}</text>
    </svg>
  `;
}

function recommendActions(dimensionResults) {
  const tips = [];

  for (const item of dimensionResults) {
    if (item.key === "FS" && item.chosen === "S") {
      tips.push("优先控制精制碳水密度，先把早餐和午餐改成高蛋白 + 高纤维组合。");
    }
    if (item.key === "FS" && item.chosen === "F") {
      tips.push("你对进餐节律的适应性可能较好，可以尝试更清晰的餐次结构，而不是零碎吃。");
    }
    if (item.key === "HC" && item.chosen === "C") {
      tips.push("先处理食物环境和情绪触发点，不要只靠意志力做热量控制。");
    }
    if (item.key === "HC" && item.chosen === "H") {
      tips.push("利用你的饱腹反馈优势，把固定蛋白质目标做成长期习惯。");
    }
    if (item.key === "RW" && item.chosen === "W") {
      tips.push("恢复是你的第一杠杆。先稳定睡眠，再谈更激进的训练或饮食方案。");
    }
    if (item.key === "RW" && item.chosen === "R") {
      tips.push("你可能能承受更规律的运动安排，但仍要避免把恢复优势误判成无限恢复。");
    }
    if (item.key === "ND" && item.chosen === "D") {
      tips.push("减脂时要同时监控步数、体温感受和疲劳感，避免一边吃少一边活动量下滑。");
    }
    if (item.key === "ND" && item.chosen === "N") {
      tips.push("自发活动是你的代谢资产，适合把步数和低强度活动作为长期主轴。");
    }
  }

  return tips;
}

function summarizeBiomarkers(biomarkers) {
  const notes = [];

  if (biomarkers.fastingGlucose !== null || biomarkers.triglycerides !== null || biomarkers.waist !== null) {
    notes.push("你填写了一部分糖代谢或中心性肥胖相关代理指标，这些输入只用于轻度修正 `F/S` 维度。");
  }
  if (biomarkers.restingHeartRate !== null || biomarkers.sleepHours !== null) {
    notes.push("你填写了恢复相关代理指标，这些输入只用于轻度修正 `R/W` 维度。");
  }
  if (biomarkers.dailySteps !== null) {
    notes.push("你填写了步数数据，这个输入只用于轻度修正 `N/D` 维度。");
  }
  if (notes.length === 0) {
    notes.push("本次结果完全来自问卷作答，没有加入额外指标修正。");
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
      <h3>分享结果卡</h3>
      <div class="share-card" id="share-card">
        <div class="share-header">
          <div>
            <div class="share-mark">HBTI Result Card</div>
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
          <span>研究原型，不是医疗诊断</span>
          <span>Health Biomarker Type Indicator</span>
        </div>
      </div>
      <div class="share-actions">
        <button class="secondary" id="download-share-card" type="button">下载 SVG 分享卡</button>
      </div>
    </section>
  `;
}

function buildShareCardSvg(result) {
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
  const oneLinerLines = wrapSvgText(result.identity.oneLiner, 28);
  const summaryLines = wrapSvgText(result.summary, 30);
  const metricLines = topDimensions
    .map(
      (item, index) =>
        `<text x="420" y="${210 + index * 34}" font-size="20" font-weight="700" fill="#1f2a21">${escapeXml(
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
      <text x="380" y="118" font-size="20" font-weight="800" letter-spacing="4" fill="#a85f2a">HBTI RESULT CARD</text>
      <text x="380" y="190" font-size="64" font-weight="800" fill="#1f2a21">${escapeXml(result.identity.nickname)}</text>
      <text x="380" y="232" font-size="30" font-weight="700" fill="#21543d">${escapeXml(
        `${result.type} · ${result.identity.archetype}`
      )}</text>
      ${oneLinerMarkup}
      ${metricLines}
      ${summaryMarkup}
      <text x="86" y="560" font-size="18" fill="#5a665d">Research prototype only. Not a medical diagnosis.</text>
      <text x="830" y="560" font-size="18" fill="#5a665d">Health Biomarker Type Indicator</text>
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
    const svg = buildShareCardSvg(result);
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

function renderResult(result) {
  resultEl.innerHTML = `
    <div>
      <p class="eyebrow">Your HBTI</p>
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
          <p class="result-copy">你的代谢倾向类型是 ${result.type}</p>
          <div class="trait-chips">
            ${result.identity.vibe.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <p class="identity-copy">${result.identity.oneLiner}</p>
          <p class="identity-copy">${result.summary}</p>
        </section>
      </div>
      <div class="notice">
        结果仅表示行为与代谢代理信号的启发式组合，不代表临床诊断、疾病风险分层或医疗建议。
      </div>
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
      <h3>建议的起步动作</h3>
      <ul>
        ${result.actions.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    </section>
    <section class="result-panel">
      <h3>本次指标使用说明</h3>
      <ul>
        ${result.biomarkerNotes.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    </section>
    ${createShareCardMarkup(result)}
  `;

  setupShareCardDownload(result);
}

renderQuiz();
