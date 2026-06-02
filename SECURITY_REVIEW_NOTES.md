# Security Review Notes

These notes summarize the current dependency audit status for the OSS readiness PR.

## Audit Status

`npm audit` currently reports unresolved findings:

- 3 moderate severity findings
- 1 high severity finding

The findings are in the dependency tree, not in newly added documentation.

## Affected Dependency Category

The current audit output includes advisories in these categories:

- Next.js framework dependency advisories
- PostCSS transitive dependency advisories
- `brace-expansion` transitive dependency advisory
- `ws` transitive dependency advisory

## Safe Fix Availability

The audit output indicates:

- `brace-expansion` has a fix available through `npm audit fix`.
- `ws` has a fix available through `npm audit fix`.
- Next.js/PostCSS findings require `npm audit fix --force`, which would install `next@16.2.7` outside the currently stated dependency range.

## Why Risky Fixes Were Not Forced

This PR is scoped to OSS readiness documentation and small validation-safe fixes. Forced dependency updates can change framework behavior, generated lockfile contents, and build/runtime compatibility.

Because this repository uses Next.js 16 and the project-specific instructions warn that this version has breaking changes and requires care, forced framework upgrades should be reviewed in a dedicated dependency PR.

## Recommended Next Action

Open a separate dependency/security PR to:

- run `npm audit` again;
- try `npm audit fix` without force;
- evaluate the required Next.js update separately;
- run lint and build after dependency changes;
- test the auth, dashboard, brainstorming, preview, and export flows;
- document any remaining advisories or accepted risk.
