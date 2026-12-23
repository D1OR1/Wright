# Wright / Maintainer entry point

- Baseline: `ed95ba0eccadcd6e4fbd7ffc7fa5547a80886af9`, observed December 23, 2026. Before changes the public home returned HTTP 200; this is availability only, not a performance baseline.
- Product: an exploratory internet space, not an expanded personal profile. Keep existing content; do not use private context.
- First increment: WebGL 2 capability gate and game boundary, lazy game loading, /evolution with repo-backed change stories, baseline, roadmap.
- Production branch: main; existing Vercel pipeline. Re-read remote before any push. Commit, deployment readiness, and production acceptance are separate states. Don't issue a follow-up commit solely to update deployment status.
- Public log: app/evolution/data.ts. Log substantive changes once with a stable ID, date, and visitor-facing reason. No invented performance, historical images, or release numbers.
- Next 30 days: week 1 stability and repeatable checks; week 2 archives and evidence; week 3 one local-browser interactive experiment; week 4 usability review and removal of anything not earning its place. These are candidates, not commitments.
- First test cases: home and /evolution navigation; WebGL denied on explicit game load; documents still reachable; game playable on supported GPU; mobile layout; typecheck and production build.
- Out of MVP: visitor submissions (privacy/moderation/storage), historical screenshots not yet captured in the archive, metrics without evidence.
