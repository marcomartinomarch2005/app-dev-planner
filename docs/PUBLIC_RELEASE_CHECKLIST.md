# Public Release Checklist

Use this checklist before making the repository public or announcing an early open-source release.

- [ ] Merge the OSS readiness PR.
- [ ] Add screenshots to the README:
  - `docs/screenshots/landing-hero.png`
  - `docs/screenshots/features-workflow.png`
  - `docs/screenshots/audience-cta.png`
- [ ] Verify the live demo URL works: `https://app-dev-planner.vercel.app`.
- [ ] Add a demo video or hosted demo link.
- [ ] Add Supabase schema documentation and reviewed migrations.
- [ ] Review npm audit findings and decide whether dependency updates should happen before release.
- [ ] Add tests for core document generation and export behavior.
- [ ] Create a tagged `v0.1.0` release using [docs/RELEASE_NOTES_v0.1.0.md](./RELEASE_NOTES_v0.1.0.md).
- [ ] Set the repository description to: "Open-source planning workspace for turning app ideas into technical specs, roadmaps, and developer-ready briefs."
- [ ] Add GitHub topics:
  - `app-planning`
  - `technical-specification`
  - `nextjs`
  - `supabase`
  - `typescript`
  - `ai-assisted-development`
  - `indie-hacker`
  - `developer-tools`
  - `product-planning`
  - `roadmap`
- [ ] Change repository visibility manually when the maintainer is ready.
- [ ] Verify README links after public release.

Do not announce public adoption, user counts, stars, downloads, or usage metrics unless there is real public evidence.
