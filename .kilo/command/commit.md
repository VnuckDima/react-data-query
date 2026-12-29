---
description: Commit current changes with a clear message
---
Inspect the working tree and recent commit style, then create a commit.
!`git status`
!`git diff --stat`
!`git diff`
!`git log --oneline -5`
Stage only the intended files (never secrets). Write a concise commit message that matches the repo style. Do not amend, skip hooks, or push unless explicitly requested. If hooks fail, fix the issue and create a new commit.
