# Playbook: revise-from-scores

Use after evaluate (or review) found problems.

## Steps

1. Rank issues: Risk first, then any score ≤ 2, then notes on voice/UX/locale.
2. Edit only what the scores require (source and/or target).
3. Re-run `content-evaluate` on changed copy.
4. If still release-bound, run `content-audit`.
5. Keep prioritize human-review flag unchanged unless a human clears it.
