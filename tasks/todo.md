- [x] Task: Add project rules, local HBTI skill, and written feature spec
  - Acceptance: Root `AGENTS.md`, custom HBTI skill, and feature spec exist and align on scope.
  - Verify: Open `AGENTS.md`, `.codex/skills/hbti-research-and-assessment-design/SKILL.md`, and `docs/specs/hbti-assessment.md`.
  - Files: `AGENTS.md`, `.codex/skills/hbti-research-and-assessment-design/SKILL.md`, `docs/specs/hbti-assessment.md`

- [x] Task: Add ADR and pilot-study research protocol
  - Acceptance: Repository includes a clear decision record and a paper-supporting experiment document.
  - Verify: Open `docs/decisions/ADR-001-hbti-positioning.md` and `docs/research/hbti-pilot-study-protocol.md`.
  - Files: `docs/decisions/ADR-001-hbti-positioning.md`, `docs/research/hbti-pilot-study-protocol.md`

- [ ] Task: Extend the assessment with optional biomarker inputs
  - Acceptance: UI allows entering biomarker proxies and scoring uses them as transparent modifiers.
  - Verify: Inspect `index.html` and `app.js`, then manually run the page in a browser.
  - Files: `index.html`, `app.js`, `styles.css`

- [ ] Task: Improve result interpretation and research disclaimers
  - Acceptance: Results explain both type and limitation; non-diagnostic language is prominent.
  - Verify: Manually review rendered result text and disclaimer copy.
  - Files: `index.html`, `app.js`, `styles.css`

- [ ] Task: Update README for future contributors
  - Acceptance: README explains prototype purpose, structure, and research docs.
  - Verify: Open `README.md`.
  - Files: `README.md`

- [x] Task: Replace result avatars with an original low-poly character system
  - Acceptance: All 16 types have coherent faceted characters, dimension-driven variation, and no embedded text overlap.
  - Verify: Render the 16-type gallery and inspect desktop/share-card scale output in a browser.
  - Files: `app.js`, `docs/assets/hbti-all-types-preview.png`, `docs/specs/hbti-assessment.md`

- [x] Task: Add goal-aware summaries, AI handoff, and safety validation
  - Acceptance: All 16 types have concise summaries; users can select a goal, optionally add bounded local context, receive safety routing, and copy a structured AI consultation brief.
  - Verify: Run `node --test tests/hbti.test.js` and inspect desktop/mobile result screenshots.
  - Files: `app.js`, `styles.css`, `tests/hbti.test.js`, `README.md`, `docs/specs/hbti-assessment.md`

- [x] Task: Add complete Chinese-English interface switching
  - Acceptance: Chinese remains default; landing content, questionnaire, completion form, all 16 results, AI brief, and share-card output switch to English without losing progress or form state.
  - Verify: Run `node --test tests/hbti.test.js`; inspect Chinese/English browser screenshots and the round-trip state assertion.
  - Files: `index.html`, `hbti-i18n.js`, `app.js`, `assessment.css`, `tests/hbti.test.js`
