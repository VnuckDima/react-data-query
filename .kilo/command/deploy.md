---
description: Build and deploy to Vercel
---
Deploy the project.
!`git status`
Run `pnpm run build` first and stop on failure.
If Vercel CLI is available (`vercel --version`), deploy with the appropriate command (`vercel` for preview, `vercel --prod` for production) only when the user confirms target. If not installed, use `pnpm dlx vercel@latest` and report that Vercel login/linking may be required.
Never expose tokens or secrets.
