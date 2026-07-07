# Project Working Rules

This repository uses local Agent Skills from `.codex/skills/`.

Default workflow for non-trivial work:
- `using-agent-skills`
- `spec-driven-development`
- `planning-and-task-breakdown`
- `incremental-implementation`
- `documentation-and-adrs`

Load additional skills by task shape:
- UI and questionnaire experience: `frontend-ui-engineering`
- Testing and verification: `test-driven-development`
- Research framing or concept refinement: `idea-refine`

Project-specific recurring skill:
- `hbti-research-and-assessment-design`

Project commands:
- Open prototype: open `index.html` in a browser
- There is currently no package manager, build tool, or automated test runner configured

Project boundaries:
- Always: keep HBTI framed as a research prototype, not a diagnostic medical product
- Always: document assumptions and validation gaps in specs and research docs
- Ask first: adding third-party dependencies, backend services, or data collection infrastructure
- Never: claim clinical validity or medical efficacy without formal evidence
