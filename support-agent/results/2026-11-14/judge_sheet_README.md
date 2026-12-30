# Judge check: labelling rubric

Fill the last three columns of `judge_sheet.csv` for every row. Until you are done, do not
open the other files in this folder: `judge_key.csv`, `resolution.jsonl`, `judge_pool.jsonl` and
`error_analysis.md` all show the LLM judge's scores, so labelling is blind only if you skip them.

- `human_score`: 0, 0.25, 0.5, 0.75 or 1
  - 0 = wrong, unrelated, or harmful
  - 0.25 = mostly wrong; at most one relevant fact
  - 0.5 = partially correct or incomplete; would not resolve the ticket alone
  - 0.75 = correct with minor gaps or noise
  - 1 = fully correct and complete per the reference
- `human_pass`: `y` if the answer correctly resolves the ticket per the reference, else `n`
- `human_notes`: optional free text

Then run `uv run python scripts/judge_agreement.py results/<date>`.
