# HBTI Prototype

HBTI (`Health Biomarker Type Indicator`) is an exploratory digital health prototype for metabolic-typing in weight-management scenarios.

**Live Demo:** [https://williamclifton-dev.github.io/hbti-prototype/](https://williamclifton-dev.github.io/hbti-prototype/)

**GitHub Repository:** [WilliamClifton-dev/hbti-prototype](https://github.com/WilliamClifton-dev/hbti-prototype)

**One-line pitch:** A research-backed product prototype that rethinks metabolic typing beyond body-type quizzes, combining interactive assessment design with validation-oriented research planning.

It is designed as an alternative to older somatotype-style narratives by combining:

- self-report behavioral signals
- optional metabolic proxy inputs
- transparent scoring logic
- validation-oriented research documentation

This repository is currently positioned as a `research-backed product prototype`, not a medical or diagnostic tool.

## Why Click This

If you open the live demo, you can immediately see:

- a browser-based HBTI assessment
- type nicknames and character-style result identities
- SVG-based share-card export
- a health-informatics project that is structured for future validation, not just presentation

## Preview

<p align="center">
  <img src="./docs/assets/hbti-cover.svg" alt="HBTI Cover" width="900" />
</p>

Additional preview assets:

- [Result Card Preview](./docs/assets/hbti-result-card-preview.svg)
- [Research Stack Preview](./docs/assets/hbti-research-stack.svg)

## Current Prototype

The current version includes:

- a browser-based HBTI assessment
- 4 dimensions and 16 type-code combinations
- optional biomarker-inspired input fields
- type nicknames, character-style result identities, and share cards
- transparent frontend scoring logic
- research planning documents for future validation

## Why This Project

Many consumer-facing health tests are memorable but scientifically weak, while many research ideas never become tangible tools people can actually use.

HBTI is an attempt to bridge that gap:

- as a product prototype, it is interactive, visual, and easy to understand
- as a research prototype, it is documented, scoped, and structured for future validation

## HBTI Dimensions

1. `F / S`
   - `F`: Fuel Flexible
   - `S`: Sugar Sensitive
2. `H / C`
   - `H`: Hunger Stable
   - `C`: Craving Reactive
3. `R / W`
   - `R`: Recovery Efficient
   - `W`: Stress Wired
4. `N / D`
   - `N`: Naturally Active
   - `D`: Energy Defending

## Research Status

HBTI is currently an `exploratory instrument`, not a validated scale.

What already exists in this repo:

- prototype assessment interface
- candidate scoring framework
- validation study plan
- pilot-study protocol
- item bank
- expert review form
- cognitive interview guide
- data dictionary
- preregistration draft

What does **not** exist yet:

- completed expert review
- completed cognitive interviews
- pilot dataset
- psychometric validation
- clinical validation

## Important Limitations

- HBTI is not a diagnostic system
- current scoring is heuristic, not empirically calibrated
- type labels are useful for product expression, but continuous scores are likely more appropriate for research analysis
- optional biomarker inputs are exploratory modifiers only

## Repository Structure

```text
.
├─ index.html                 # Static prototype entry page
├─ styles.css                 # UI styles
├─ app.js                     # Assessment logic, type identities, result rendering
├─ AGENTS.md                  # Project-level working rules
├─ docs/
│  ├─ project-summary.md      # Portfolio-style project overview
│  ├─ specs/                  # Product and feature specifications
│  ├─ decisions/              # Architecture / positioning decisions
│  └─ research/               # Validation and research planning materials
├─ tasks/                     # Plan and execution notes
└─ .codex/skills/             # Local agent-skills, including custom HBTI skill
```

## How To Run

This project currently has no package manager or build step.

To run locally:

1. Open [`index.html`](./index.html) in a browser.
2. Complete the questionnaire.
3. Review the generated type result and share card.

## GitHub Pages

This repository is already deployable as a static site.

Live demo:

- [https://williamclifton-dev.github.io/hbti-prototype/](https://williamclifton-dev.github.io/hbti-prototype/)

Deployment notes:

- [GitHub Pages Deployment Guide](./docs/github-pages-deployment.md)

## GitHub About

Recommended repository description:

`Exploratory metabolic-typing prototype for weight-management scenarios, combining questionnaire logic, biomarker-inspired inputs, and validation-oriented research documentation.`

Recommended topics:

- `digital-health`
- `health-informatics`
- `frontend`
- `research-prototype`
- `questionnaire-design`
- `weight-management`

## Public Positioning

This repository is best understood as:

- a digital health product prototype
- a health-informatics portfolio project
- a validation-ready research concept

It is not yet:

- a validated medical assessment
- a clinical decision tool
- a published scientific instrument

## Validation Roadmap

Planned validation path:

1. Expand and refine the item pool
2. Run expert content-validity review
3. Run cognitive interviews with target users
4. Freeze a formal survey version
5. Collect a cross-sectional validation sample
6. Test structure, reliability, and construct validity
7. Recalibrate scoring if warranted

## Documentation Map

Core docs:

- [Release Notes v0.1.0](./docs/release-notes-v0.1.0.md)
- [Project Summary](./docs/project-summary.md)
- [Release Preparation](./docs/release-prep.md)
- [Project Bio Snippets](./docs/project-bio-snippets.md)
- [HBTI Assessment Spec](./docs/specs/hbti-assessment.md)
- [Validation Study Plan (Chinese)](./docs/research/hbti-validation-study-plan.zh-CN.md)
- [Pilot Study Protocol](./docs/research/hbti-pilot-study-protocol.md)
- [Item Bank (Chinese)](./docs/research/hbti-item-bank.zh-CN.md)
- [Expert Review Form (Chinese)](./docs/research/hbti-expert-review-form.zh-CN.md)
- [Cognitive Interview Guide (Chinese)](./docs/research/hbti-cognitive-interview-guide.zh-CN.md)
- [Data Dictionary (Chinese)](./docs/research/hbti-data-dictionary.zh-CN.md)
- [Preregistration Draft (Chinese)](./docs/research/hbti-preregistration-draft.zh-CN.md)

## Author Context

This project is being developed from the perspective of an undergraduate student in `Information Management and Information Systems` within a medical university context, with an interest in digital health, structured assessment design, and research-oriented product prototyping.

## License

This project is released under the MIT License. See [LICENSE](./LICENSE).
