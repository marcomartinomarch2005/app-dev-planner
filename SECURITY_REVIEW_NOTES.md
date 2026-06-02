# Security Review Notes

These notes summarize the current dependency audit status after the OSS readiness merge and the `security/npm-audit-review` follow-up.

## Audit Status

`npm audit fix` was run without `--force` in the earlier audit review.

The non-forced audit fix updated safe transitive dependencies in `package-lock.json`:

- `brace-expansion` from `5.0.5` to `5.0.6`
- `ws` from `8.20.0` to `8.21.0`

After those safe fixes, `npm audit` still reported unresolved findings:

- 1 moderate severity finding
- 1 high severity finding

## Dedicated Next.js/PostCSS Review

See [docs/NEXT_POSTCSS_AUDIT_REVIEW.md](./docs/NEXT_POSTCSS_AUDIT_REVIEW.md) for the dedicated investigation notes that were merged before this follow-up.

A follow-up local package metadata investigation is documented in [docs/NEXT_FRAMEWORK_UPGRADE_ATTEMPT.md](./docs/NEXT_FRAMEWORK_UPGRADE_ATTEMPT.md).

That local investigation tested a minimal framework patch update path:

```json
"next": "16.2.7",
"eslint-config-next": "16.2.7"
```

The local `npm audit --json` result after the attempted update changed from:

```text
1 moderate + 1 high
```

to:

```text
2 moderate
```

This suggests the patch update addresses the high-severity Next.js finding, but it does not fully clear all remaining PostCSS-related audit findings.

## Remaining Affected Dependency Categories

The remaining audit output after the local attempt still involves:

- Next.js framework dependency path
- PostCSS transitive dependency advisory through Next.js

## Why Dependency Changes Are Not Committed in This Documentation Branch

A real framework upgrade PR should include a complete, repository-generated `package-lock.json` from `npm install` in the actual repository checkout, followed by lint, build, audit, and manual app-flow testing.

The GitHub connector available in this chat can update text files, but it is not a safe substitute for committing a fully regenerated dependency lockfile from a proper repository checkout. To avoid a partially valid dependency update, this branch documents the investigation result and recommended next actions instead of committing dependency changes.

## Recommended Next Action

Use Codex or a local checkout to create the actual framework dependency PR:

```bash
git checkout master
git pull
git checkout -b deps/next-framework-upgrade
npm install next@16.2.7 eslint-config-next@16.2.7
npm run lint
npm run build
git diff --check
npm audit
```

Then manually test:

- authentication register/login/logout;
- protected dashboard access;
- project creation;
- brainstorming autosave;
- blueprint generation;
- preview page;
- HTML/Markdown export;
- delete project flow.

The maintainer can then decide whether to merge a patch update that removes the high finding while keeping any remaining moderate PostCSS findings documented, or wait for a dependency path that clears all findings.
