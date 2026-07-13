# Spec: HBTI Assessment Prototype

## Assumptions

1. This repository is currently a local prototype, not a production web app.
2. The immediate goal is concept validation and research framing, not clinical deployment.
3. Users will first interact through a static browser page rather than a backend service.
4. Objective metabolic inputs are optional in this phase because no verified data pipeline exists yet.

## Objective

Build an HBTI (`Health Biomarker Type Indicator`) small test that replaces somatotype-style labeling with transparent metabolic and behavioral dimensions.

The prototype must:
- let a user complete a questionnaire
- optionally add simple metabolic indicators
- generate a readable type result
- clearly state that the result is a research-only, non-diagnostic output
- generate supporting research documentation for pilot study and publication preparation

## Commands

- Open prototype: open `index.html` in a browser
- Review logic: inspect `app.js`
- Review documentation: open files under `docs/`

## Project Structure

- `index.html` -> static entry page
- `styles.css` -> shared UI styles
- `assessment.css` -> landing and questionnaire flow styles
- `guidance.css` -> goal, safety, and AI-handoff styles
- `hbti-data.js` -> questionnaire, type narratives, and input configuration
- `hbti-i18n.js` -> bilingual interface and result translations
- `hbti-avatar.js` -> parametric low-poly SVG character generation
- `app.js` -> scoring, validation, and result generation
- `docs/specs/` -> feature and product specifications
- `docs/decisions/` -> ADRs
- `docs/research/` -> experiment and publication-supporting documents
- `tasks/` -> plan and execution checklist
- `.codex/skills/` -> local reusable agent skills

## Code Style

Use simple static web code with explicit data structures and transparent scoring logic.

```js
if (question.direction === config.left) {
  dimension.left += normalized;
  dimension.right += 1 - normalized;
} else {
  dimension.right += normalized;
  dimension.left += 1 - normalized;
}
```

Conventions:
- keep scoring data declarative
- prefer explicit object shapes over abstractions
- keep result text easy to revise by non-engineers

## Testing Strategy

There is no automated test harness yet.

Verification for this phase:
- manual inspection of questionnaire flow
- code-level review of score aggregation
- automated verification that all 16 legal type codes resolve correctly
- automated verification that optional objective indicators do not alter questionnaire type
- automated verification of numeric ranges and AI-summary safety routing
- documentation review for scientific caveats and research framing

## Boundaries

- Always:
  - frame HBTI as a prototype
  - disclose non-clinical status
  - document construct definitions and scoring assumptions
- Ask first:
  - adding data persistence
  - claiming evidence-backed recommendations
  - integrating external APIs or health devices
- Never:
  - market the result as diagnosis
  - imply medical treatment or prevention claims
  - hide the difference between self-report and biomarker data

## Success Criteria

- The prototype includes behavior-based questions and optional metabolic indicator inputs.
- The result screen shows both type code and dimension-level interpretation.
- The result screen supports three user goals and generates a copyable, non-diagnostic AI consultation brief.
- Optional objective indicators are displayed separately and do not alter the questionnaire-derived type.
- The UI contains a clear non-diagnostic disclaimer.
- The repository contains a spec, plan, task list, ADR, and research protocol.
- A local reusable skill exists for future HBTI work in this repo.

### Character system

- All 16 results use one original low-poly character family with angular faces, limbs, clothing planes, and flat shadows.
- The four dimensions remain visually traceable: `F/S` controls the environment palette, `H/C` the clothing and expression, `R/W` the posture and hair, and `N/D` the handheld prop.
- Characters contain no embedded nickname text, so result and share-card layouts cannot collide with labels.
- The artwork stays readable at both the full result size and the 132 px share-card size.
- The visual system is an engagement device only and does not imply medical validity or diagnostic categories.

### Bilingual interface

- Chinese is the default language on every fresh page load.
- A visible `中文 / EN` segmented control switches the current page without reloading or storing a preference.
- Static landing content, all 16 questions, optional inputs, validation messages, 16 result identities, goal guidance, AI brief, and downloadable share card follow the selected language.
- Switching language preserves questionnaire progress and completed result data.
- Both languages retain the same research-prototype and non-diagnostic boundaries.

## Open Questions

- Which biomarkers will remain in the MVP if this moves beyond prototype stage?
- Will future scoring be heuristic, expert-weighted, or empirically calibrated from pilot data?
- Should later versions produce only dimension scores instead of a 16-type code?
