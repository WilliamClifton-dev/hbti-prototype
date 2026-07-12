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
  FHRN: "进餐适应、饥饿节律、恢复和日常活动均较稳定。适合建立清晰计划并持续推进，但仍需避免把良好状态当成无限恢复能力。",
  FHRD: "进餐与恢复节律相对稳定，但能量不足时活动欲望可能下降。调整体重宜采用温和节奏，同时观察步数、疲劳和训练表现。",
  FCRN: "代谢适应和活动倾向较好，但口味、环境或情绪可能推动额外进食。重点不是更严限制，而是管理零食环境和进餐边界。",
  FCRD: "平时适应性尚可，疲劳或热量限制时更容易出现嘴馋与省电反应。适合稳定餐次、保留饱腹食物，并避免激进节食。",
  FHWN: "活动和推进能力较强，但睡眠与压力会明显影响食欲和恢复。适合规律训练，同时把睡眠和减压作为计划中的固定任务。",
  FHWD: "能维持基本饮食节律，但高压后可能同时出现疲惫和活动下降。应先恢复作息，再逐步增加训练或调整能量摄入。",
  FCWN: "活动量能帮助维持状态，但压力与奖励性进食容易制造波动。适合用固定进餐、训练节奏和替代性减压降低失控概率。",
  FCWD: "压力、嘴馋和节能反应容易形成补偿循环。优先稳定睡眠、餐次和最低活动量，不宜依靠极端控制换取短期变化。",
  SHRN: "对碳水和餐后波动较敏感，但饥饿、恢复和活动较稳定。适合提高蛋白质与纤维比例，并通过规律活动维持状态。",
  SHRD: "对碳水波动较敏感，能量不足时也可能降低活动。适合小幅、持续调整饮食结构，避免同时大幅减量和增加训练。",
  SCRN: "高奖励食物吸引力较强，但恢复和活动仍是可利用优势。适合优化食物环境、安排稳定正餐，并保留规律运动。",
  SCRD: "碳水波动、奖励性进食和节能倾向可能互相强化。重点是提高饱腹质量、减少触发环境，并采用保守调整速度。",
  SHWN: "碳水敏感和压力反应较明显，但饥饿节律与活动基础尚可。应先稳定睡眠和餐食结构，再逐步提高训练要求。",
  SHWD: "压力、碳水波动和活动下降容易同时出现。适合从睡眠、规律正餐和可维持步数开始，不宜追求快速体重变化。",
  SCWN: "压力和食物奖励容易放大食欲波动，但活动仍可帮助找回节奏。适合先管理触发场景，再建立稳定运动与进餐习惯。",
  SCWD: "压力、奖励性进食与节能防御可能同时拉扯。优先建立最低摩擦的睡眠、餐次和活动底线，不建议激进节食。",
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
  FCRN: {
    nickname: "会吃会练星人",
    archetype: "灵活贪鲜派",
    oneLiner: "底层代谢弹性不错，但对好吃的也很有感，属于会享受也会收得住的一型。",
    vibe: ["进餐适应性强", "嘴巴很诚实", "动起来就能拉回状态"]
  },
  FCRD: {
    nickname: "真香掌控者",
    archetype: "克制拉扯派",
    oneLiner: "你能感知饱腹，但奖励型食物仍然很有号召力，尤其在疲劳时更明显。",
    vibe: ["平时不算乱", "遇到好吃的会动摇", "节能防御要提防"]
  },
  FHWN: {
    nickname: "硬撑推进器",
    archetype: "高压输出派",
    oneLiner: "你天生像台推进器，能扛能冲，但如果把恢复优势用过头，也会突然掉线。",
    vibe: ["输出欲强", "抗压表面不错", "需要主动安排恢复"]
  },
  FHWD: {
    nickname: "熬夜扛把子",
    archetype: "顶着干派",
    oneLiner: "你能硬顶一阵，但代价常常延后出现，容易在压力后进入疲惫和节能状态。",
    vibe: ["能扛事", "恢复被透支", "后劲容易掉"]
  },
  FCWN: {
    nickname: "失控小火箭",
    archetype: "冲刺爆发派",
    oneLiner: "状态好时像火箭，状态差时也容易被情绪和压力点燃，是高波动高感染力的一型。",
    vibe: ["节奏起伏大", "压力会放大食欲", "活动量能救场"]
  },
  FCWD: {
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
  SCRN: {
    nickname: "奶茶雷达",
    archetype: "诱惑感应派",
    oneLiner: "你对高奖励碳水和口味刺激很敏锐，但只要活动和结构在线，依然能把节奏拉回来。",
    vibe: ["甜食吸引力大", "节律还能守住", "需要环境管理"]
  },
  SCRD: {
    nickname: "碳水心动选手",
    archetype: "快乐囤积派",
    oneLiner: "这类人最容易和高奖励食物建立深连接，越疲惫越想靠吃来补情绪和能量。",
    vibe: ["容易想吃点什么", "喜欢口感奖励", "节食时更难稳"]
  },
  SHWN: {
    nickname: "高压陀螺",
    archetype: "紧绷维持派",
    oneLiner: "你能一边扛压一边推进，但身体对压力和碳水波动都比较敏感，需要更稳的恢复底盘。",
    vibe: ["压力感应强", "恢复会牵动食欲", "忙起来停不下"]
  },
  SHWD: {
    nickname: "一累就省电",
    archetype: "防御预警派",
    oneLiner: "这是很典型的‘一累就乱、一少吃就省电’类型，所有策略都应该从减压和防崩开始。",
    vibe: ["高压容易失衡", "节食容易低能量", "需要慢变量策略"]
  },
  SCWN: {
    nickname: "情绪点单员",
    archetype: "敏感补偿派",
    oneLiner: "你的食欲、情绪和压力耦合度比较高，最有效的改变往往不是管住嘴，而是先换环境和作息。",
    vibe: ["压力放大嘴馋", "甜食容易上头", "状态好坏差很多"]
  },
  SCWD: {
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
      <p class="question-copy">选择当前目标，结果会给出对应起步方向。其他资料均可选填，只在当前页面使用。</p>
      <fieldset class="goal-picker">
        <legend>你现在最想改善什么？</legend>
        <div class="goal-options">
          ${Object.entries(GOALS)
            .map(
              ([value, label], index) => `
                <label class="goal-option">
                  <input type="radio" name="goal" value="${value}" ${index === 0 ? "checked" : ""} />
                  <span>${label}</span>
                </label>
              `
            )
            .join("")}
        </div>
      </fieldset>
      <details class="biomarker-details">
        <summary>选填基础情况（用于生成 AI 咨询摘要）</summary>
        <div class="field-grid">
          ${PROFILE_FIELDS.map(
            (field) => `
              <div class="field">
                <label for="${field.id}">${field.label}（${field.unit}）</label>
                <input id="${field.id}" name="${field.id}" type="number" step="${field.step}" min="${field.min}" max="${field.max}" inputmode="decimal" />
                <small>合理范围：${field.min} 至 ${field.max} ${field.unit}</small>
              </div>
            `
          ).join("")}
          <div class="field">
            <label for="sex">生理性别</label>
            <select id="sex" name="sex">
              <option value="">不填写</option>
              <option value="female">女</option>
              <option value="male">男</option>
              <option value="other">其他 / 不便回答</option>
            </select>
          </div>
          <div class="field">
            <label for="trainingExperience">训练经验</label>
            <select id="trainingExperience" name="trainingExperience">
              <option value="">不填写</option>
              <option value="none">暂无规律训练</option>
              <option value="beginner">少于 1 年</option>
              <option value="regular">1 至 3 年</option>
              <option value="experienced">3 年以上</option>
            </select>
          </div>
        </div>
      </details>
      <details class="biomarker-details">
        <summary>选填客观指标（独立参考，不改变问卷类型）</summary>
        <div class="field-grid">
          ${BIOMARKERS.map(
            (field) => `
              <div class="field">
                <label for="${field.id}">${field.label}</label>
                <input id="${field.id}" name="${field.id}" type="${field.type}" step="${field.step}" min="${field.min}" max="${field.max}" inputmode="decimal" />
                <small>${field.hint}</small>
              </div>
            `
          ).join("")}
        </div>
      </details>
      <details class="biomarker-details risk-details">
        <summary>选填安全情况（用于限制建议范围）</summary>
        <div class="risk-options">
          ${Object.entries(RISK_FLAGS)
            .map(
              ([value, label]) => `
                <label class="risk-option">
                  <input type="checkbox" name="riskFlags" value="${value}" />
                  <span>${label}</span>
                </label>
              `
            )
            .join("")}
        </div>
        <p class="privacy-note">勾选后只显示安全分流提示，不用于诊断，也不会上传。</p>
      </details>
      <div class="form-errors hidden" id="form-errors" role="alert"></div>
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
  const contextResult = normalizeUserContext(rawContext);
  const biomarkerResult = normalizeNumericFields(rawBiomarkers, BIOMARKERS);
  const errors = [...contextResult.errors, ...biomarkerResult.errors];

  if (errors.length > 0) {
    const errorEl = document.getElementById("form-errors");
    errorEl.innerHTML = `<strong>请检查以下内容：</strong><ul>${errors.map((error) => `<li>${error}</li>`).join("")}</ul>`;
    errorEl.classList.remove("hidden");
    errorEl.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const result = scoreAnswers(quizState.answers, biomarkerResult.value);
  result.userContext = contextResult.value;
  result.goalActions = recommendForGoal(result.dimensionResults, contextResult.value.goal);
  result.aiBrief = buildAiBrief(result, contextResult.value);
  renderResult(result);
  resultEl.classList.remove("hidden");
  resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function normalizeNumericFields(rawValues, fields) {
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
      errors.push(`${field.label}应在 ${field.min} 至 ${field.max} 之间。`);
      value[field.id] = null;
      continue;
    }
    value[field.id] = numericValue;
  }

  return { isValid: errors.length === 0, errors, value };
}

function normalizeUserContext(rawContext = {}) {
  const numericResult = normalizeNumericFields(rawContext, PROFILE_FIELDS);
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

function buildAvatarSvg(type, identity) {
  const fuel = type[0] === "F"
    ? { bg: "#dfece7", plane: "#c4dcd4", accent: "#26736b", light: "#53a59a" }
    : { bg: "#f1e7dc", plane: "#e3d0bc", accent: "#9a593d", light: "#c9825d" };
  const appetite = type[1] === "H"
    ? { coat: "#315f63", coatLight: "#4f8183", detail: "#d9ede7" }
    : { coat: "#8b4f55", coatLight: "#b06a70", detail: "#f2d8c4" };
  const recovery = type[2] === "R"
    ? { hair: "#263b3d", hairLight: "#52696a", tilt: 0 }
    : { hair: "#4a3637", hairLight: "#755459", tilt: -5 };
  const active = type[3] === "N";
  const typeIndex = Object.keys(TYPE_IDENTITIES).indexOf(type);
  const skin = typeIndex % 3 === 0
    ? { base: "#d9a47f", light: "#efc29e", shade: "#b97d5f" }
    : typeIndex % 3 === 1
      ? { base: "#ecc4a5", light: "#f5d8bf", shade: "#c99170" }
      : { base: "#c88967", light: "#dfa985", shade: "#9e654f" };

  const hairMarkup = typeIndex % 4 === 0
    ? `<polygon points="99,91 119,52 161,43 195,67 184,93 151,73 122,91" fill="${recovery.hair}" />
       <polygon points="119,52 161,43 151,73 122,91" fill="${recovery.hairLight}" />`
    : typeIndex % 4 === 1
      ? `<polygon points="98,91 109,55 148,42 192,59 199,91 174,74 143,67 119,94" fill="${recovery.hair}" />
         <polygon points="109,55 148,42 143,67 119,94" fill="${recovery.hairLight}" />`
      : typeIndex % 4 === 2
        ? `<polygon points="97,94 102,61 135,43 180,48 202,76 187,99 168,70 125,76" fill="${recovery.hair}" />
           <polygon points="102,61 135,43 125,76 97,94" fill="${recovery.hairLight}" />`
        : `<polygon points="96,91 119,49 154,40 194,62 201,88 175,72 142,67 117,94" fill="${recovery.hair}" />
           <polygon points="119,49 154,40 142,67 117,94" fill="${recovery.hairLight}" />`;

  const expressionMarkup = type[1] === "C"
    ? `<polygon points="122,110 135,106 134,111" fill="#263536" />
       <polygon points="162,106 176,110 163,111" fill="#263536" />
       <polyline points="137,133 149,139 164,132" fill="none" stroke="#874d43" stroke-width="3" />`
    : `<polygon points="121,107 134,107 132,112" fill="#263536" />
       <polygon points="163,107 176,107 165,112" fill="#263536" />
       <polyline points="137,134 150,137 163,133" fill="none" stroke="#874d43" stroke-width="3" />`;

  const propMarkup = active
    ? `<g transform="translate(5 -2)">
         <polygon points="211,154 238,140 248,151 226,169" fill="${fuel.light}" />
         <polygon points="238,140 252,144 248,151" fill="${fuel.accent}" />
         <polygon points="218,146 226,125 234,141" fill="#e3b84f" />
         <polygon points="226,125 241,136 234,141" fill="#f2cf63" />
       </g>`
    : `<g>
         <polygon points="210,135 239,145 235,184 217,199 202,180 201,145" fill="#d8b658" />
         <polygon points="201,145 220,153 217,199 202,180" fill="#b8943e" />
         <polygon points="220,153 239,145 235,184 217,199" fill="#e8cd78" />
         <polyline points="210,168 217,175 231,157" fill="none" stroke="#405b58" stroke-width="4" />
       </g>`;

  const postureTransform = `rotate(${recovery.tilt} 150 174)`;

  return `
    <svg viewBox="0 0 280 280" role="img" aria-label="${type} ${identity.nickname}">
      <rect width="280" height="280" fill="${fuel.bg}" />
      <polygon points="0,0 112,0 50,96 0,130" fill="${fuel.plane}" />
      <polygon points="280,0 280,116 221,75" fill="${fuel.light}" opacity="0.42" />
      <polygon points="0,235 112,197 280,231 280,280 0,280" fill="#ffffff" opacity="0.58" />
      <ellipse cx="151" cy="246" rx="83" ry="12" fill="#536260" opacity="0.13" />
      <g transform="${postureTransform}">
        <polygon points="114,143 174,143 190,207 99,207" fill="${appetite.coat}" />
        <polygon points="114,143 144,150 142,207 99,207" fill="${appetite.coatLight}" />
        <polygon points="144,150 174,143 190,207 142,207" fill="${appetite.coat}" />
        <polygon points="132,142 145,159 157,142" fill="${appetite.detail}" />
        <polygon points="83,155 114,143 107,174 72,187 65,177" fill="${appetite.coatLight}" />
        <polygon points="72,187 107,174 101,186 74,197 60,188 65,177" fill="${skin.base}" />
        <polygon points="174,143 203,157 219,142 227,151 205,180 184,171" fill="${appetite.coat}" />
        <polygon points="219,142 227,151 239,145 232,133" fill="${skin.light}" />
        <polygon points="111,205 143,205 137,239 101,239" fill="#33494a" />
        <polygon points="143,205 182,205 196,239 158,239" fill="#263b3d" />
        <polygon points="101,239 137,239 134,249 92,249" fill="${fuel.accent}" />
        <polygon points="158,239 196,239 205,249 162,249" fill="${fuel.accent}" />
        <polygon points="124,136 162,136 159,151 130,151" fill="${skin.base}" />
        <polygon points="102,80 126,61 174,65 194,89 181,132 153,145 119,134 98,109" fill="${skin.base}" />
        <polygon points="102,80 145,69 143,140 119,134 98,109" fill="${skin.light}" />
        <polygon points="145,69 174,65 194,89 181,132 153,145 143,140" fill="${skin.base}" />
        <polygon points="181,96 194,89 188,119 178,124" fill="${skin.shade}" />
        <polygon points="143,98 153,119 142,126" fill="${skin.shade}" />
        ${hairMarkup}
        ${expressionMarkup}
        ${propMarkup}
      </g>
      <polygon points="32,49 43,30 54,49 43,67" fill="${fuel.accent}" opacity="0.78" />
      <polygon points="237,76 245,63 253,76 245,89" fill="${appetite.detail}" opacity="0.9" />
    </svg>
  `;
}

function recommendForGoal(dimensionResults, goal) {
  const chosen = Object.fromEntries(dimensionResults.map((item) => [item.key, item.chosen]));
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

function buildAiBrief(result, context) {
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

function summarizeBiomarkers(biomarkers) {
  const notes = [];
  const hasValue = (value) => Number.isFinite(value);

  if (hasValue(biomarkers.fastingGlucose) || hasValue(biomarkers.triglycerides) || hasValue(biomarkers.waist)) {
    notes.push("你填写了糖代谢、脂代谢或腰围代理指标；当前仅并列展示，不改变 `F/S` 问卷结果。");
  }
  if (hasValue(biomarkers.restingHeartRate) || hasValue(biomarkers.sleepHours)) {
    notes.push("你填写了恢复相关代理指标；当前仅并列展示，不改变 `R/W` 问卷结果。");
  }
  if (hasValue(biomarkers.dailySteps)) {
    notes.push("你填写了步数数据；当前仅并列展示，不改变 `N/D` 问卷结果。");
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
            <div class="share-mark">HBTI 结果卡</div>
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
          <span>研究原型，不用于医疗诊断</span>
          <span>四维行为与代谢倾向摘要</span>
        </div>
      </div>
      <div class="share-actions">
        <button class="secondary" id="download-share-card" type="button">下载中文分享卡</button>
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
      <text x="380" y="118" font-size="20" font-weight="800" letter-spacing="4" fill="#63798a">HBTI 代谢脾气</text>
      <text x="380" y="190" font-size="64" font-weight="800" fill="#1f2a21">${escapeXml(result.identity.nickname)}</text>
      <text x="380" y="232" font-size="30" font-weight="700" fill="#29465b">${escapeXml(
        `${result.type} · ${result.identity.archetype}`
      )}</text>
      ${oneLinerMarkup}
      ${metricLines}
      ${summaryMarkup}
      <text x="86" y="560" font-size="18" fill="#5a665d">研究原型，仅用于自我观察与研究展示。</text>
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
    button.textContent = "已复制，可粘贴给 AI";
  });
}

function renderResult(result) {
  const hasRiskFlags = result.userContext.riskFlags.length > 0;
  resultEl.innerHTML = `
    <div>
      <p class="eyebrow">你的 HBTI</p>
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
          <p class="result-copy">四维组合编码：${result.type}</p>
          <div class="trait-chips">
            ${result.identity.vibe.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <p class="identity-copy">${result.identity.oneLiner}</p>
          <p class="identity-copy">${result.summary}</p>
        </section>
      </div>
      <div class="notice">
        本类型仅由问卷启发式评分生成；可选客观指标独立展示，不参与类型判定。本结果不代表临床诊断、疾病分层或医疗建议。
      </div>
      ${
        hasRiskFlags
          ? `<div class="notice safety-notice"><strong>安全分流：</strong>你勾选了需要专业判断的情况。以下内容只保留一般健康教育方向，不提供具体热量缺口、高强度训练或药物建议。</div>`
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
      <p class="eyebrow">${GOALS[result.userContext.goal]}</p>
      <h3>针对当前目标的起步动作</h3>
      <ul>
        ${result.goalActions.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    </section>
    <section class="result-panel ai-brief-panel">
      <p class="eyebrow">继续咨询</p>
      <h3>复制这份摘要去问 AI</h3>
      <p class="dimension-copy">摘要包含目标、类型、基础情况与安全边界。AI 仍可能出错，涉及疾病、用药或明显不适时应咨询专业人员。</p>
      <textarea id="ai-brief" readonly aria-label="可复制给 AI 的 HBTI 咨询摘要">${escapeXml(result.aiBrief)}</textarea>
      <div class="share-actions">
        <button class="primary" id="copy-ai-brief" type="button">复制 AI 咨询摘要</button>
      </div>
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
  setupAiBriefCopy(result);
}

renderQuiz();
