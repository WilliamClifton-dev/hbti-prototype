const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

function loadHbti() {
  const source = `${fs.readFileSync("hbti-data.js", "utf8")}
    ${fs.readFileSync("hbti-i18n.js", "utf8")}
    ${fs.readFileSync("hbti-avatar.js", "utf8")}
    ${fs.readFileSync("app.js", "utf8")}
    globalThis.__hbti = {
      BIOMARKERS,
      QUESTIONS,
      STATIC_EN,
      TEXT,
      TYPE_BLURBS,
      TYPE_IDENTITIES,
      buildAiBrief,
      buildShareCardSvg,
      getLocalizedIdentity,
      getLocalizedQuestion,
      getLocalizedSummary,
      normalizeNumericFields,
      normalizeUserContext,
      scoreAnswers,
      summarizeType
    };`;
  const element = () => ({
    innerHTML: "",
    classList: { add() {}, remove() {} },
    addEventListener() {},
    scrollIntoView() {}
  });
  const context = {
    console,
    document: { getElementById: element, querySelectorAll: () => [] },
    navigator: { clipboard: { writeText: async () => {} } },
    window: { setTimeout() {} }
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  return context.__hbti;
}

function answersFor(type, questions) {
  const chosenByDimension = { FS: type[0], HC: type[1], RW: type[2], ND: type[3] };
  return Object.fromEntries(
    questions.map((question) => [question.id, question.direction === chosenByDimension[question.dimension] ? 5 : 1])
  );
}

test("all 16 legal type codes have a dedicated identity and summary", () => {
  const hbti = loadHbti();
  const legalTypes = [];
  for (const fsType of ["F", "S"])
    for (const hcType of ["H", "C"])
      for (const rwType of ["R", "W"])
        for (const ndType of ["N", "D"]) legalTypes.push(`${fsType}${hcType}${rwType}${ndType}`);

  assert.deepEqual(Object.keys(hbti.TYPE_IDENTITIES).sort(), legalTypes.sort());
  for (const type of legalTypes) {
    assert.ok(hbti.TYPE_BLURBS[type], `${type} should have a dedicated summary`);
    assert.ok(hbti.TYPE_BLURBS[type].length <= 120, `${type} summary should stay concise`);
  }
});

test("optional objective indicators do not change questionnaire type", () => {
  const hbti = loadHbti();
  const answers = answersFor("FHRN", hbti.QUESTIONS);
  const empty = Object.fromEntries(hbti.BIOMARKERS.map((field) => [field.id, null]));
  const extreme = { waist: 180, fastingGlucose: 20, triglycerides: 15, restingHeartRate: 180, sleepHours: 2, dailySteps: 100 };

  assert.equal(hbti.scoreAnswers(answers, empty).type, hbti.scoreAnswers(answers, extreme).type);
});

test("dimension percentages always sum to 100", () => {
  const hbti = loadHbti();
  const result = hbti.scoreAnswers(answersFor("SCWD", hbti.QUESTIONS));

  for (const dimension of result.dimensionResults) {
    assert.equal(dimension.leftScore + dimension.rightScore, 100);
  }
});

test("scoring rejects incomplete answers", () => {
  const hbti = loadHbti();

  assert.throws(() => hbti.scoreAnswers({}), /Invalid answer for q1/);
});

test("user context validation rejects impossible values", () => {
  const hbti = loadHbti();
  const result = hbti.normalizeUserContext({ goal: "fat-loss", age: "8", height: "500", weight: "-2" });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.length >= 3);
});

test("objective indicator validation rejects values outside declared ranges", () => {
  const hbti = loadHbti();
  const result = hbti.normalizeNumericFields({ fastingGlucose: "99", sleepHours: "24" }, hbti.BIOMARKERS);

  assert.equal(result.isValid, false);
  assert.equal(result.errors.length, 2);
});

test("AI brief includes goal, limitations, and high-risk routing", () => {
  const hbti = loadHbti();
  const result = hbti.scoreAnswers(answersFor("SCWD", hbti.QUESTIONS), {});
  const context = hbti.normalizeUserContext({
    goal: "fat-loss",
    age: "32",
    riskFlags: ["diabetes", "medication"]
  }).value;
  const brief = hbti.buildAiBrief(result, context);

  assert.match(brief, /减脂/);
  assert.match(brief, /研究原型/);
  assert.match(brief, /不要提供具体热量缺口或高强度训练方案/);
  assert.match(brief, /医生/);
});

test("all questions have complete English translations", () => {
  const hbti = loadHbti();

  for (const question of hbti.QUESTIONS) {
    const translated = hbti.getLocalizedQuestion(question, "en");
    assert.notEqual(translated.title, question.title);
    assert.ok(translated.title.length > 20);
    assert.ok(translated.hint.length > 5);
  }
});

test("every static translation marker and dynamic key exists in both languages", () => {
  const hbti = loadHbti();
  const html = fs.readFileSync("index.html", "utf8");
  const staticKeys = Array.from(
    html.matchAll(/data-i18n(?:-html|-aria-label)?="([^"]+)"/g),
    (match) => match[1]
  );

  for (const key of staticKeys) assert.ok(hbti.STATIC_EN[key], `missing static English key: ${key}`);
  assert.deepEqual(Object.keys(hbti.TEXT.en).sort(), Object.keys(hbti.TEXT.zh).sort());
});

test("all 16 result identities and summaries have English translations", () => {
  const hbti = loadHbti();

  for (const type of Object.keys(hbti.TYPE_IDENTITIES)) {
    const identity = hbti.getLocalizedIdentity(type, "en");
    assert.match(identity.nickname, /^[\x20-\x7E]+$/);
    assert.equal(identity.vibe.length, 3);
    assert.ok(hbti.getLocalizedSummary(type, "en").length > 40);
  }
});

test("English AI brief keeps research and medical safety boundaries", () => {
  const hbti = loadHbti();
  const result = hbti.scoreAnswers(answersFor("SCWD", hbti.QUESTIONS));
  const context = hbti.normalizeUserContext({ goal: "fat-loss", riskFlags: ["diabetes"] }).value;
  const brief = hbti.buildAiBrief(result, context, "en");

  assert.match(brief, /research prototype/i);
  assert.match(brief, /do not provide a specific calorie deficit/i);
  assert.match(brief, /physician/i);
});

test("English downloadable share card contains no Chinese interface labels", () => {
  const hbti = loadHbti();
  const result = hbti.scoreAnswers(answersFor("SCWD", hbti.QUESTIONS));
  const identity = hbti.getLocalizedIdentity(result.type, "en");
  const localized = {
    ...result,
    identity: { ...identity, avatarSvg: result.identity.avatarSvg },
    summary: hbti.getLocalizedSummary(result.type, "en")
  };
  const svg = hbti.buildShareCardSvg(localized, "en");

  assert.match(svg, /HBTI METABOLIC TENDENCIES/);
  assert.match(svg, /Stress Stockpiler/);
  assert.doesNotMatch(svg, /研究原型|代谢脾气/);
});
