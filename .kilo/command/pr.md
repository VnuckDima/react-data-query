---
description: Create a GitHub pull request for the current branch
---
Prepare and create a pull request.
!`git status`
!`git branch --show-current`
!`git log --oneline -10`
!`git diff --stat origin/$(git merge-base --fork-point HEAD 2>$null || echo HEAD)...HEAD 2>$null`
Use `gh` if available to create the PR. Include a short title and a body with summary and test plan. If `gh` is not installed/authenticated, give the exact command the user should run. Never force-push.
