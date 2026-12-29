---
description: Check PR/CI status for the current branch
---
Check PR and CI status.
!`git branch --show-current`
If `gh` is available, run:
- `gh pr view --json number,title,state,url,mergeStateStatus,statusCheckRollup`
- `gh pr checks`
If `gh` is not installed/authenticated, report what is missing and the exact commands to run.
