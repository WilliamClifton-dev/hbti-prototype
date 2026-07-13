const EN_QUESTIONS = {
  q1: ["Between meals, my energy usually stays steady without frequent snacks.", "Fuel flexibility and tolerance of glucose fluctuations"],
  q2: ["After a high-carbohydrate meal, I often feel sleepy, hungry again quickly, or less focused.", "Sensitivity to post-meal fluctuations"],
  q3: ["If a meal is delayed, I can usually remain functional without feeling unwell right away.", "Adaptation to short periods without food"],
  q4: ["I react strongly to sweets, refined starches, or other highly rewarding carbohydrate foods.", "Carbohydrate reward response and tolerance"],
  q5: ["My hunger follows a fairly regular physical rhythm rather than appearing suddenly when I see certain foods.", "Stability of hunger signals"],
  q6: ["Stress, boredom, or emotional changes make me want high-calorie foods more strongly.", "Tendency toward emotional eating"],
  q7: ["When a meal contains enough protein and fiber, I can usually stop eating without feeling out of control.", "Satiety feedback"],
  q8: ["I often eat for a specific taste, texture, or snack even when I am not physically hungry.", "Reward-driven eating"],
  q9: ["After a good night's sleep, my training recovery, energy, and appetite usually improve noticeably.", "Recovery response"],
  q10: ["After several nights of insufficient sleep, I am more likely to overeat, retain fluid, or see weight fluctuations.", "Vulnerability to insufficient recovery"],
  q11: ["I can usually tolerate moderate exercise without needing unusually long recovery afterward.", "Recovery efficiency"],
  q12: ["During high-stress periods, my appetite, energy, and daily schedule tend to become unstable together.", "Coupling between stress and daily regulation"],
  q13: ["I naturally walk around, change position, stand up, or add small amounts of movement during the day.", "Non-exercise activity tendency"],
  q14: ["When I eat less or train more, I quickly feel less active, colder, or unwilling to move.", "Energy-conservation response"],
  q15: ["Even without planned exercise, my total daily activity is usually not low.", "Spontaneous activity level"],
  q16: ["While dieting, my body seems to conserve energy and my desire for everyday movement drops noticeably.", "Adaptive energy conservation" ]
};

const EN_DIMENSION_DESCRIPTIONS = {
  FS: "How you tolerate fasting, carbohydrate fluctuations, and shifts between fuel sources.",
  HC: "Whether eating is guided more by physical hunger or by reward and emotional cues.",
  RW: "How strongly sleep, stress, and recovery affect your metabolic and behavioral state.",
  ND: "Whether you tend to maintain spontaneous activity or reduce movement when energy is limited."
};

const EN_IDENTITIES = {
  FHRN: ["Momentum Engine", "Steady Operator", "Stable meal rhythm, efficient recovery, and high everyday movement make you a consistent self-regulator.", ["Structured eating", "Reliable recovery", "Naturally active"]],
  FHRD: ["Efficient Cruiser", "Endurance Pacer", "You can maintain a steady rhythm, but an energy deficit may shift you into conservation mode.", ["Tolerates meal gaps", "Stable recovery", "Conserves while dieting"]],
  FCRN: ["Flexible Foodie", "Adaptive Explorer", "You adapt well to meals and activity, while rewarding foods can still exert a strong pull.", ["Flexible meal response", "Reward sensitive", "Movement restores rhythm"]],
  FCRD: ["Craving Navigator", "Controlled Tension", "Your baseline is adaptable, but fatigue and food reward can combine with energy conservation.", ["Usually structured", "Temptation matters", "Watch energy defense"]],
  FHWN: ["Pressure Driver", "High-Output Operator", "You can move quickly and stay active, but stress can quietly consume your recovery reserve.", ["Strong output drive", "Stress responsive", "Needs planned recovery"]],
  FHWD: ["Overtime Survivor", "Push-Through Pacer", "You can push through temporarily, then pay for it through fatigue and reduced activity.", ["Handles short pressure", "Recovery debt", "Later energy drop"]],
  FCWN: ["Volatile Rocket", "Sprint Performer", "Good days bring strong momentum; stress and reward cues can make difficult days much more variable.", ["Variable rhythm", "Stress amplifies appetite", "Activity can help"]],
  FCWD: ["Stress Eater", "Compensation Pattern", "Pressure, food reward, and energy conservation can form a cycle that stricter plans often worsen.", ["Emotional eating", "Interrupted recovery", "Rebound risk"]],
  SHRN: ["Carb-Smart Planner", "Structured Manager", "You may be sensitive to carbohydrate fluctuations while maintaining stable hunger, recovery, and movement.", ["Carb sensitive", "Strong routine", "Movement helps"]],
  SHRD: ["Energy Saver", "Cautious Conservator", "Carbohydrate sensitivity and energy conservation favor gradual changes over aggressive restriction.", ["Carb cautious", "Conservative energy use", "Defends activity"]],
  SCRN: ["Sweet-Signal Radar", "Reward Detector", "Highly rewarding foods get your attention, but activity and meal structure remain useful stabilizers.", ["Strong sweet cues", "Rhythm is recoverable", "Environment matters"]],
  SCRD: ["Carb Comfort Seeker", "Reward Conservator", "Food reward, carbohydrate fluctuations, and energy defense may reinforce one another when you are tired.", ["Frequent food thoughts", "Reward seeking", "Harder under restriction"]],
  SHWN: ["Pressure Spinner", "Tense Maintainer", "You can remain active under pressure, although stress and carbohydrate fluctuations may destabilize recovery.", ["Stress responsive", "Recovery affects appetite", "Keeps moving when busy"]],
  SHWD: ["Fatigue Saver", "Defense Alarm", "Stress and low energy can quickly reduce movement, making stability more useful than aggressive change.", ["Stress destabilizes", "Low-energy response", "Needs gradual plans"]],
  SCWN: ["Emotional Order Taker", "Sensitive Compensator", "Appetite and stress are closely linked, while everyday movement can still help restore your rhythm.", ["Stress increases cravings", "Reward responsive", "Large state changes"]],
  SCWD: ["Stress Stockpiler", "Defensive Conservator", "Stress, reward-driven eating, and energy conservation may pull together, so low-friction stability comes first.", ["Least stable under stress", "Compensatory eating", "Stabilize the system first"]]
};

const EN_SUMMARIES = {
  FHRN: "Meal adaptation, hunger rhythm, recovery, and daily activity appear relatively stable. Clear plans may suit you, but good tolerance should not be mistaken for unlimited recovery.",
  FHRD: "Meal and recovery rhythms appear stable, while activity may fall when energy is limited. Use gradual weight changes and monitor steps, fatigue, and training quality.",
  FCRN: "Adaptation and activity are useful strengths, but taste, environment, or emotion may prompt extra eating. Manage food cues and meal boundaries before adding stricter rules.",
  FCRD: "Your baseline may be adaptable, while fatigue or restriction can increase cravings and energy conservation. Stable meals and modest changes are likely easier to sustain.",
  FHWN: "You may be active and action-oriented, but sleep and pressure strongly affect appetite and recovery. Treat sleep and stress management as fixed parts of the plan.",
  FHWD: "You may maintain basic eating structure under pressure, then experience fatigue and lower movement. Restore recovery before increasing training or dietary demands.",
  FCWN: "Movement can help stabilize you, but pressure and rewarding foods may create large swings. Fixed meals, training rhythm, and non-food stress relief are useful starting points.",
  FCWD: "Pressure, cravings, and energy conservation may create a compensation cycle. Stabilize sleep, meals, and minimum activity before attempting stronger restriction.",
  SHRN: "You may be sensitive to carbohydrate and post-meal fluctuations while hunger, recovery, and activity remain stable. Prioritize protein, fiber, and regular movement.",
  SHRD: "Carbohydrate sensitivity and reduced activity under low energy favor small, sustained dietary changes. Avoid sharply reducing intake while sharply increasing training.",
  SCRN: "Rewarding foods may be especially salient, but recovery and activity remain useful strengths. Improve the food environment, protect regular meals, and retain consistent exercise.",
  SCRD: "Carbohydrate fluctuations, rewarding foods, and energy conservation may reinforce one another. Improve satiety, reduce triggers, and use a conservative pace of change.",
  SHWN: "Carbohydrate sensitivity and stress response may be pronounced, while hunger rhythm and activity remain useful foundations. Stabilize sleep and meals before raising training demands.",
  SHWD: "Stress, carbohydrate fluctuations, and lower activity may occur together. Begin with sleep, regular meals, and sustainable steps rather than rapid weight change.",
  SCWN: "Stress and food reward may amplify appetite fluctuations, while movement can help restore rhythm. Manage triggering situations before building a stable eating and exercise routine.",
  SCWD: "Stress, reward-driven eating, and energy conservation may pull together. Build minimum viable sleep, meal, and activity routines before considering stronger interventions.",
  default: "This is a descriptive tendency profile, not a fixed identity. Its value lies in identifying which behavior to examine first."
};

const EN_GOALS = {
  "fat-loss": "Fat loss",
  fitness: "Muscle gain / fitness",
  lifestyle: "Lifestyle improvement"
};

const EN_PROFILE_FIELDS = {
  age: ["Age", "years"],
  height: ["Height", "cm"],
  weight: ["Weight", "kg"]
};

const EN_BIOMARKERS = {
  waist: ["Waist circumference (cm)", "Optional central-adiposity proxy shown separately; does not change your type."],
  fastingGlucose: ["Fasting glucose (mmol/L)", "Optional glucose-metabolism proxy shown separately; does not change your type."],
  triglycerides: ["Triglycerides (mmol/L)", "Optional lipid-metabolism proxy shown separately; does not change your type."],
  restingHeartRate: ["Resting heart rate (bpm)", "Optional recovery-related proxy shown separately; does not change your type."],
  sleepHours: ["Average sleep duration (hours)", "Optional recovery behavior shown separately; does not change your type."],
  dailySteps: ["Average daily steps", "Optional everyday-activity indicator shown separately; does not change your type."]
};

const EN_RISK_FLAGS = {
  diabetes: "Diabetes or current glucose-related treatment",
  cardiovascular: "Cardiovascular disease, chest pain, or fainting during exercise",
  pregnancy: "Pregnancy or postpartum recovery",
  eatingDisorder: "History of an eating disorder or current disordered eating",
  medication: "Medication that may affect weight, appetite, or metabolism",
  injury: "Pain or injury that affects training"
};

const TEXT = {
  zh: {
    languageName: "中文",
    questionProgress: "第 {current} / {total} 题",
    questionHeading: "凭最近 2 至 3 个月的真实状态回答",
    questionKicker: "不要选理想中的自己",
    progressLabel: "测试进度 {progress}%",
    answers: ["非常不同意", "不同意", "不确定", "同意", "非常同意"],
    answerGroup: "请选择符合程度",
    previous: "上一题",
    autoAdvance: "选择后自动进入下一题",
    completed: "16 / 16 已完成",
    completionTitle: "你的代谢脾气已经拼好了",
    completionCopy: "选择当前目标，结果会给出对应起步方向。其他资料均可选填，只在当前页面使用。",
    goalLegend: "你现在最想改善什么？",
    profileSummary: "选填基础情况（用于生成 AI 咨询摘要）",
    range: "合理范围：{min} 至 {max} {unit}",
    sex: "生理性别",
    optional: "不填写",
    female: "女",
    male: "男",
    otherSex: "其他 / 不便回答",
    trainingExperience: "训练经验",
    trainingNone: "暂无规律训练",
    trainingBeginner: "少于 1 年",
    trainingRegular: "1 至 3 年",
    trainingExperienced: "3 年以上",
    biomarkersSummary: "选填客观指标（独立参考，不改变问卷类型）",
    risksSummary: "选填安全情况（用于限制建议范围）",
    riskPrivacy: "勾选后只显示安全分流提示，不用于诊断，也不会上传。",
    checkContent: "请检查以下内容：",
    reset: "重新作答",
    viewResult: "查看我的 HBTI 结果",
    privacy: "答案只在当前页面计算，不会上传或保存。",
    yourHbti: "你的 HBTI",
    codeLabel: "四维组合编码：{type}",
    resultNotice: "本类型仅由问卷启发式评分生成；可选客观指标独立展示，不参与类型判定。本结果不代表临床诊断、疾病分层或医疗建议。",
    safetyTitle: "安全分流：",
    safetyNotice: "你勾选了需要专业判断的情况。以下内容只保留一般健康教育方向，不提供具体热量缺口、高强度训练或药物建议。",
    goalActions: "针对当前目标的起步动作",
    continueConsultation: "继续咨询",
    copyHeading: "复制这份摘要去问 AI",
    copyDescription: "摘要包含目标、类型、基础情况与安全边界。AI 仍可能出错，涉及疾病、用药或明显不适时应咨询专业人员。",
    aiBriefLabel: "可复制给 AI 的 HBTI 咨询摘要",
    copyBrief: "复制 AI 咨询摘要",
    copiedBrief: "已复制，可粘贴给 AI",
    indicatorNotes: "本次指标使用说明",
    shareCard: "分享结果卡",
    shareMark: "HBTI 结果卡",
    researchFooter: "研究原型，不用于医疗诊断",
    dimensionFooter: "四维行为与代谢倾向摘要",
    downloadCard: "下载中文分享卡",
    svgMark: "HBTI 代谢脾气",
    svgDisclaimer: "研究原型，仅用于自我观察与研究展示。"
  },
  en: {
    languageName: "English",
    questionProgress: "Question {current} of {total}",
    questionHeading: "Answer based on your actual experience over the past 2 to 3 months",
    questionKicker: "Choose your real pattern, not your ideal self",
    progressLabel: "Assessment progress: {progress}%",
    answers: ["Strongly disagree", "Disagree", "Unsure", "Agree", "Strongly agree"],
    answerGroup: "Choose how well this statement fits",
    previous: "Previous",
    autoAdvance: "Your selection advances automatically",
    completed: "16 of 16 completed",
    completionTitle: "Your metabolic tendency profile is ready",
    completionCopy: "Choose your current goal for a relevant starting point. All other information is optional and stays on this page.",
    goalLegend: "What do you most want to improve?",
    profileSummary: "Optional background for your AI consultation brief",
    range: "Expected range: {min} to {max} {unit}",
    sex: "Sex at birth",
    optional: "Prefer not to enter",
    female: "Female",
    male: "Male",
    otherSex: "Other / prefer not to say",
    trainingExperience: "Training experience",
    trainingNone: "No regular training",
    trainingBeginner: "Less than 1 year",
    trainingRegular: "1 to 3 years",
    trainingExperienced: "More than 3 years",
    biomarkersSummary: "Optional objective indicators (shown separately; do not change your type)",
    risksSummary: "Optional safety context (used to limit advice)",
    riskPrivacy: "Selections only trigger safety routing. They are not used for diagnosis and are not uploaded.",
    checkContent: "Please check the following:",
    reset: "Start over",
    viewResult: "View my HBTI result",
    privacy: "Answers are calculated only on this page and are not uploaded or saved.",
    yourHbti: "Your HBTI",
    codeLabel: "Four-dimension code: {type}",
    resultNotice: "This type is generated only from heuristic questionnaire scoring. Optional objective indicators are displayed separately and do not determine your type. This result is not a clinical diagnosis, disease classification, or medical recommendation.",
    safetyTitle: "Safety routing:",
    safetyNotice: "You selected a condition that requires professional judgment. The content below is limited to general health education and excludes specific calorie deficits, high-intensity training, or medication advice.",
    goalActions: "Starting actions for your current goal",
    continueConsultation: "Continue the conversation",
    copyHeading: "Copy this brief into an AI assistant",
    copyDescription: "The brief includes your goal, type, background, and safety limits. AI can still be wrong; consult a qualified professional for disease, medication, or concerning symptoms.",
    aiBriefLabel: "HBTI consultation brief for an AI assistant",
    copyBrief: "Copy AI consultation brief",
    copiedBrief: "Copied - ready to paste",
    indicatorNotes: "How optional indicators were used",
    shareCard: "Shareable result card",
    shareMark: "HBTI RESULT",
    researchFooter: "Research prototype, not medical diagnosis",
    dimensionFooter: "Four-dimension behavioral tendency summary",
    downloadCard: "Download English result card",
    svgMark: "HBTI METABOLIC TENDENCIES",
    svgDisclaimer: "Research prototype for self-observation and research display only."
  }
};

const STATIC_EN = {
  heroEyebrow: "HBTI · Metabolic Tendency Assessment",
  prototype: "Research prototype",
  heroTitle: "What is your body's<br>metabolic tendency pattern?",
  heroCopy: "Sixteen questions explore whether your pattern resembles a Momentum Engine, Sweet-Signal Radar, or Stress Stockpiler. No body-shape labels: only eating, recovery, stress, and everyday activity tendencies.",
  trustTime: "About 2 minutes",
  trustQuestions: "16 questions",
  trustLogin: "No sign-in",
  trustPrivacy: "Answers stay local",
  trustAria: "Assessment details",
  valueAria: "What you receive after the assessment",
  samplesAria: "Example result identities",
  value1Title: "Four-dimension profile",
  value1Copy: "A combined view of eating, appetite, recovery, and everyday activity",
  value2Title: "Memorable result identity",
  value2Copy: "A concise nickname, summary, and shareable result card",
  value3Title: "Practical starting point",
  value3Copy: "Lifestyle directions matched to your current goal and result pattern",
  start: "Start the 2-minute assessment",
  methods: "View research boundaries and methods",
  heroDisclaimer: "Research prototype for self-observation, product validation, and future study design only.",
  sample1Title: "Momentum Engine",
  sample1Copy: "Steady rhythm · efficient recovery · naturally active",
  sample2Title: "Sweet-Signal Radar",
  sample2Copy: "Reward sensitive · strongly drawn to sweet foods",
  sample3Title: "Stress Stockpiler",
  sample3Copy: "Stress, appetite, and energy conservation interact",
  researchEyebrow: "Research notes",
  researchTitle: "Open logic and explicit limits support future validation",
  github: "View GitHub",
  info1Title: "Transparent scoring",
  info1Copy: "Questions, dimensions, and scoring logic are public rather than hidden in a black box.",
  info2Title: "Explicit limitations",
  info2Copy: "Medical and psychometric validation are incomplete; this tool does not replace professional advice.",
  info3Title: "Validation preparation",
  info3Copy: "An item bank, expert review form, cognitive interview guide, and preregistration draft are available.",
  doc1Title: "Validation study plan",
  doc1Copy: "Study objectives, sample design, and statistical analysis plan (Chinese)",
  doc2Title: "Candidate item bank",
  doc2Copy: "Expanded questions and selection rationale across four dimensions (Chinese)",
  doc3Title: "Preregistration draft",
  doc3Copy: "Predefined hypotheses and analysis boundaries (Chinese)",
  footer: "HBTI · Open research prototype · Data calculated only in this browser"
};

function getLocalizedQuestion(question, language) {
  if (language !== "en") return question;
  const translated = EN_QUESTIONS[question.id];
  return { ...question, title: translated[0], hint: translated[1] };
}

function getLocalizedIdentity(type, language) {
  const identity = TYPE_IDENTITIES[type];
  if (language !== "en" || !EN_IDENTITIES[type]) return identity;
  const [nickname, archetype, oneLiner, vibe] = EN_IDENTITIES[type];
  return { nickname, archetype, oneLiner, vibe };
}

function getLocalizedSummary(type, language) {
  return language === "en" ? EN_SUMMARIES[type] || EN_SUMMARIES.default : TYPE_BLURBS[type] || TYPE_BLURBS.default;
}

function getLocalizedDimension(dimension, language) {
  return language === "en" ? { ...dimension, description: EN_DIMENSION_DESCRIPTIONS[dimension.key] } : dimension;
}

function getLocalizedGoal(goal, language) {
  return language === "en" ? EN_GOALS[goal] : GOALS[goal];
}

function getLocalizedProfileField(field, language) {
  if (language !== "en") return field;
  const [label, unit] = EN_PROFILE_FIELDS[field.id];
  return { ...field, label, unit };
}

function getLocalizedBiomarker(field, language) {
  if (language !== "en") return field;
  const [label, hint] = EN_BIOMARKERS[field.id];
  return { ...field, label, hint };
}

function getLocalizedRisk(flag, language) {
  return language === "en" ? EN_RISK_FLAGS[flag] : RISK_FLAGS[flag];
}
