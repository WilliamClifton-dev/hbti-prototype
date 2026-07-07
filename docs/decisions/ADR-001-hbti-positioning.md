# ADR-001: Position HBTI as a research prototype, not a medical classification

## Status
Accepted

## Date
2026-07-07

## Context

The project aims to create an MBTI-like health test, but traditional somatotype narratives such as endomorph, ectomorph, and mesomorph are not sufficiently rigorous for a modern metabolic-health product. At the same time, replacing them with a new label system creates a risk: the product could appear more scientifically validated than it actually is.

We need a framing that:
- supports product exploration
- allows a small questionnaire and user-friendly result
- can incorporate objective health indicators over time
- does not overstate medical evidence

## Decision

Position HBTI as a metabolic-typing research prototype built from:
- self-report behavior proxies
- optional anthropometric and biomarker proxies
- transparent heuristic scoring

Do not describe HBTI as diagnosis, clinical screening, or evidence-proven classification.

## Alternatives Considered

### Keep classic somatotypes
- Pros: widely recognized and easy to market
- Cons: outdated framing, weak scientific credibility
- Rejected: inconsistent with the product goal

### Avoid types and show only raw scores
- Pros: more statistically honest
- Cons: weaker consumer comprehension and less memorable product identity
- Rejected for now: useful later, but too weak for early concept communication

### Use a medical risk score framing
- Pros: more clinically adjacent
- Cons: creates regulatory and ethical risk without validated evidence
- Rejected: inappropriate at prototype stage

## Consequences

- The product can be prototyped quickly with transparent limitations.
- Research and publication materials must explicitly document validation gaps.
- Future versions can migrate from heuristic type codes toward empirically calibrated scores.
