---
name: hbti-research-and-assessment-design
description: Designs and implements HBTI-style metabolic typing assessments as research prototypes. Use when building questionnaires, scoring models, result narratives, biomarker inputs, research protocols, or publication-supporting documents for this repository.
---

# HBTI Research And Assessment Design

## Overview

This skill is for building HBTI as a defensible research prototype rather than a pseudoscientific body-type quiz. The goal is to translate health-management hypotheses into:

- explicit constructs
- measurable proxies
- transparent scoring logic
- clear caveats
- research artifacts that can support pilot studies and eventual publication

## Core Rules

1. Do not position HBTI as medical diagnosis.
2. Prefer measurable metabolic or behavioral proxies over aesthetic body-shape labels.
3. Separate:
   - self-report behavior signals
   - anthropometric inputs
   - biomarker inputs
4. Every dimension needs:
   - construct definition
   - rationale
   - item mapping
   - scoring rule
   - interpretation guidance
5. Every user-facing result must include limitations.

## Recommended HBTI Structure

Use a four-dimension model unless the spec says otherwise:

1. `F/S`
   - `F`: Fuel Flexible
   - `S`: Sugar Sensitive
2. `H/C`
   - `H`: Hunger Stable
   - `C`: Craving Reactive
3. `R/W`
   - `R`: Recovery Efficient
   - `W`: Stress Wired
4. `N/D`
   - `N`: Naturally Active
   - `D`: Energy Defending

Each dimension should be supported by both:
- questionnaire items
- optional objective inputs where possible

## Objective Input Priority

When extending the assessment, prefer these categories:

1. Anthropometrics
   - waist circumference
   - height
   - weight
2. Routine physiology
   - resting heart rate
   - sleep duration
   - step count
3. Basic metabolic labs
   - fasting glucose
   - triglycerides
   - HDL-C
   - HbA1c
4. Behavioral context
   - meal timing
   - snack frequency
   - appetite variability
   - training recovery

## Required Deliverables

For meaningful HBTI changes, produce:

- a spec or design doc
- updated scoring logic
- updated questionnaire or input structure
- updated user-facing caveat text
- a research document if the change affects scientific framing

## Research Documentation Checklist

If preparing publication-supporting material, include:

- study objective
- primary and secondary hypotheses
- inclusion and exclusion criteria
- measured variables
- questionnaire-to-construct mapping
- analysis plan
- risk of bias and limitations
- ethics and consent notes

## Verification

Before considering the work done:

- [ ] The assessment no longer relies on somatotype language
- [ ] Scoring is transparent in code or docs
- [ ] Objective inputs are clearly labeled optional vs required
- [ ] The UI contains a non-diagnostic disclaimer
- [ ] Research docs state validation gaps explicitly
