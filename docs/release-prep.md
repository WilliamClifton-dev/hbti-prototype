# Release Preparation

## Goal

This document prepares the repository for a first public GitHub release as a portfolio-style digital health prototype.

It is not a software release checklist in the engineering sense only. It is also a positioning checklist:

- what the repository should be called
- how it should be described
- what to verify before publishing

## Recommended Repository Name

Preferred options:

1. `hbti-prototype`
2. `hbti-metabolic-typing-prototype`
3. `hbti-health-biomarker-type-indicator`

Best balance of clarity and brevity:

`hbti-prototype`

## Recommended Short Description

Use this in the GitHub repository `About` section:

`Exploratory metabolic-typing prototype for weight-management scenarios, combining questionnaire logic, biomarker-inspired inputs, and validation-oriented research documentation.`

## Suggested Topics

Recommended GitHub topics:

- `digital-health`
- `health-informatics`
- `frontend`
- `research-prototype`
- `questionnaire-design`
- `weight-management`

## Suggested Website

If GitHub Pages is enabled, set the website field to the Pages URL.

## Pre-Publish Checklist

### Positioning

- [ ] README clearly states that HBTI is not a medical diagnosis tool
- [ ] README clearly states that current scoring is exploratory
- [ ] Public wording does not imply clinical validation

### Prototype

- [ ] `index.html` opens correctly in browser
- [ ] questionnaire can be completed end-to-end
- [ ] result card renders correctly
- [ ] SVG download works

### Repository

- [ ] README is readable on GitHub
- [ ] preview images render correctly
- [ ] docs links work
- [ ] `LICENSE` exists
- [ ] `.gitignore` exists

### Research Documentation

- [ ] validation plan is present
- [ ] item bank is present
- [ ] expert review form is present
- [ ] cognitive interview guide is present
- [ ] data dictionary is present
- [ ] preregistration draft is present

### Public Readiness

- [ ] repository name is finalized
- [ ] About description is finalized
- [ ] topics are added
- [ ] optional Pages deployment is configured

## Suggested First Public Commit Structure

If you want a clean initial public history, a reasonable sequence is:

1. `feat: add HBTI assessment prototype`
2. `docs: add validation and research planning documents`
3. `feat: add type identities, avatars, and share cards`
4. `docs: prepare repository for public GitHub presentation`

If you prefer a single first public push, use one squashed commit:

`feat: publish HBTI research-backed prototype`

## Suggested First Release Tag

If you want a visible milestone:

- `v0.1.0`

Recommended release title:

`HBTI Prototype v0.1.0`

Recommended release note framing:

`First public version of the HBTI exploratory prototype, including the browser-based assessment, type identity system, share-card generation, and validation-oriented research documentation.`

## Public Risks To Avoid

Do not publish with language like:

- `scientifically proven`
- `medical assessment`
- `clinically validated`
- `diagnostic`

Safer alternatives:

- `exploratory`
- `prototype`
- `research-backed`
- `validation-oriented`
- `future validation planned`

## Recommended Next Public Milestones

After the first public release, the next good milestones would be:

1. `v0.2.0` - formalized item bank and refined questionnaire wording
2. `v0.3.0` - expert review and cognitive interview revision round
3. `v0.4.0` - pilot survey build and data-collection preparation
