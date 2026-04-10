# OpenClaw Diagnosis Workflow

## Goal

Provide a lightweight workflow skeleton for the mistake-diagnosis loop so the team can validate the reasoning flow before investing in a full application stack.

## Workflow nodes

1. `ingest_error_case`
2. `parse_error_case`
3. `cluster_similar_cases`
4. `load_concept_pack`
5. `build_initial_hypotheses`
6. `generate_diagnostic_questions`
7. `evaluate_student_answers`
8. `generate_reports`
9. `build_retest_plan`

## Shared state

```json
{
  "studentProfile": {},
  "errorCase": {},
  "structuredCase": {},
  "conceptPack": [],
  "hypotheses": [],
  "questionPlan": [],
  "answers": [],
  "diagnosisResult": {},
  "recommendationPlan": {},
  "retestPlan": []
}
```

## Node contract example

### build_initial_hypotheses

Input:

- `structuredCase`
- `conceptPack`
- `studentProfile`

Output:

- `hypotheses`

Rules:

- Return at most 3 hypotheses
- Prefer evidence-based labels
- Do not reduce the result to "carelessness" without strong evidence

