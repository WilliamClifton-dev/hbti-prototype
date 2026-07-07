# Implementation Plan: HBTI Assessment Prototype

## Overview

Convert the initial HBTI landing page into a more defensible research prototype by combining questionnaire-based dimensions with optional biomarker inputs, then add repository-level documentation and a reusable local skill so future work follows the same framing.

## Architecture Decisions

- Use a static frontend for the first iteration to keep the concept reviewable without infrastructure.
- Keep scoring transparent and heuristic instead of pretending statistical validation already exists.
- Store scientific framing and publication-supporting materials in repository docs rather than in code comments.
- Add a repository-local HBTI skill so future agent work uses the same methodology.

## Task List

### Phase 1: Research Foundation
- [x] Task 1: Add project rules, HBTI custom skill, and a written feature spec
- [x] Task 2: Add ADR and pilot-study research protocol

### Checkpoint: Research Foundation
- [ ] Documentation describes scope, caveats, and rationale clearly

### Phase 2: Prototype Upgrade
- [ ] Task 3: Extend the static assessment with optional biomarker inputs
- [ ] Task 4: Improve result interpretation and research disclaimers

### Checkpoint: Prototype Upgrade
- [ ] Questionnaire flow and scoring remain understandable end-to-end

### Phase 3: Repository Handoff
- [ ] Task 5: Update README so a future contributor can use the prototype and docs

### Checkpoint: Complete
- [ ] Spec, plan, docs, and prototype are aligned
- [ ] Manual verification completed

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| HBTI reads as pseudoscience | High | Keep strong disclaimers and transparent heuristics |
| Biomarker scoring looks overly authoritative | High | Mark inputs optional and describe them as exploratory modifiers |
| Static prototype becomes hard to evolve | Medium | Keep scoring declarative and document dimensions in the spec |

## Open Questions

- Whether the eventual product should remain type-based or move to continuous scores only
- What user population the first pilot study will target
