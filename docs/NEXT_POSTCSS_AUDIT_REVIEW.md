# Next.js/PostCSS Audit Review

This document records the remaining dependency audit findings after the safe non-forced npm audit fixes were merged.

No dependency upgrade is applied in this review branch.

## Current Next.js Version

`package.json` currently pins Next.js exactly:

```json
"next": "16.2.4"
```

The installed Next.js package is `16.2.4`.

`npm info next version` reports the latest published Next.js version as `16.2.7`.

## Current PostCSS-Related Dependency Status

`package.json` does not declare `postcss` directly.

Current installed PostCSS paths:

```text
@tailwindcss/postcss@4.2.4 -> postcss@8.5.13
next@16.2.4 -> postcss@8.4.31
```

`npm info postcss version` reports the latest published PostCSS version as `8.5.15`.

`npm outdated next postcss` reports:

- `next`: current `16.2.4`, wanted `16.2.4`, latest `16.2.7`
- `postcss` via `@tailwindcss/postcss`: current `8.5.13`, wanted `8.5.15`, latest `8.5.15`
- `postcss` via `next`: current `8.4.31`, wanted `8.4.31`, latest `8.5.15`

The remaining audit finding is tied to the PostCSS copy nested under Next.js.

## npm Audit Result Summary

`npm audit` currently reports:

- 1 high severity finding in the Next.js dependency path
- 1 moderate severity finding in the PostCSS dependency path through Next.js

The audit output says the available remediation requires:

```bash
npm audit fix --force
```

It also says that command would install `next@16.2.7`, which is outside the currently stated dependency range.

## Remaining Advisories

The current audit output groups multiple Next.js advisories under the `next` finding, including denial-of-service, proxy/middleware bypass, cache poisoning, SSRF, and XSS-related advisories.

The remaining PostCSS advisory is:

- PostCSS XSS via unescaped `</style>` in CSS stringify output

Because the vulnerable PostCSS copy is nested under Next.js, the practical remediation path appears to be a Next.js patch update.

## Safe In-Range Updates

No safe in-range Next.js update is available under the current exact dependency declaration:

```json
"next": "16.2.4"
```

`npm outdated` reports `wanted` as `16.2.4`, so npm will not update Next.js without changing the declared dependency range or using a forced audit fix.

There is a newer top-level PostCSS version available through the Tailwind dependency path, but the unresolved audit finding is for `next/node_modules/postcss`, not the Tailwind PostCSS path.

## Why Forced Upgrade Was Not Applied

No `npm audit fix --force` command was run.

The remaining fix changes the Next.js framework version. Even though the reported target is a patch version, this project uses Next.js 16, and the repository instructions explicitly warn that this Next.js version may have breaking API, convention, and file-structure changes compared with older assumptions.

The future Next.js update should be reviewed as a dedicated framework upgrade PR with release-note review and manual app-flow testing.

## Recommended Next Actions

1. Open a dedicated framework dependency PR for the Next.js patch update.
2. Review Next.js release notes and advisories for the target version.
3. Update `next` intentionally rather than through a forced audit command.
4. Check whether `eslint-config-next` should remain aligned with the Next.js version.
5. Run local validation and manual app-flow testing.
6. Update `SECURITY_REVIEW_NOTES.md` after the framework update.

## Manual Test Checklist for Future Framework Upgrade

- Auth register
- Auth login
- Auth logout
- Protected dashboard access
- Project creation
- Brainstorming autosave
- Blueprint generation
- Preview page
- Export HTML
- Export Markdown
- Delete project flow
- CI lint
- CI build
