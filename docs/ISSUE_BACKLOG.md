# Issue Backlog

These are ready-to-copy issue drafts for the public repository. Adjust labels and wording to match the repository's final issue workflow.

## docs: add Supabase schema and RLS setup

**Summary**

Document the exact Supabase schema, constraints, indexes, and Row Level Security policies required to run App Dev Planner.

**Why it matters**

The app depends on Supabase tables and ownership policies, but exact migrations are not yet included. Contributors need a reliable setup path.

**Suggested tasks**

- Write SQL migrations for current tables.
- Document required table columns and constraints.
- Add RLS policies for project ownership.
- Include local setup steps and troubleshooting notes.
- Add sample seed data if safe and useful.

**Acceptance criteria**

- A contributor can create the required Supabase schema from documented steps.
- RLS policies restrict users to their own project data.
- The README links to the setup documentation.

**Suggested labels**

`documentation`, `supabase`, `security`, `good first issue`

## docs: add screenshots and demo walkthrough

**Summary**

Add public-ready screenshots and a short demo walkthrough for the main planning flow.

**Why it matters**

Screenshots and a demo help new visitors understand the current MVP without creating an account or reading the full codebase.

**Suggested tasks**

- Capture the landing page.
- Capture the dashboard with safe sample data.
- Capture the new project form.
- Capture the brainstorming flow.
- Capture the blueprint preview.
- Capture the export page.
- Add screenshots to the README or docs.
- Add a short demo walkthrough if available.

**Acceptance criteria**

- Screenshots use safe sample data only.
- Screenshot filenames follow the documented naming convention.
- The README points readers to screenshots or demo materials.

**Suggested labels**

`documentation`, `design`, `demo`, `good first issue`

## chore: review npm audit findings

**Summary**

Review unresolved npm audit findings and decide which dependency updates are safe for this project.

**Why it matters**

The current dependency tree reports audit findings. Some fixes may require dependency upgrades that should be tested separately from documentation work.

**Suggested tasks**

- Run `npm audit`.
- Review advisories for Next.js and transitive dependencies.
- Test `npm audit fix` on a separate branch.
- Evaluate whether forced fixes are safe.
- Run lint and build after dependency changes.
- Document any remaining risk.

**Acceptance criteria**

- The audit findings are reviewed and documented.
- Safe fixes are applied in a dedicated PR, or remaining findings have a clear follow-up plan.
- The app still passes lint and build checks.

**Suggested labels**

`chore`, `dependencies`, `security`

## test: add basic tests for blueprint generation

**Summary**

Add tests for the generated technical blueprint content.

**Why it matters**

Blueprint generation is a core part of the product. Tests can help prevent regressions as planning questions and export formats evolve.

**Suggested tasks**

- Extract blueprint generation logic into a testable helper if needed.
- Add tests for required sections.
- Add tests for missing answers and fallback output.
- Add tests for project metadata rendering.
- Add a test script to `package.json`.

**Acceptance criteria**

- Tests cover basic blueprint generation behavior.
- Tests can run locally with a documented command.
- CI can run the test command once the test script exists.

**Suggested labels**

`test`, `typescript`, `good first issue`

## feat: add app planning templates

**Summary**

Add starter templates for common app types so users can begin with more relevant prompts.

**Why it matters**

Different projects need different planning emphasis. Templates can make the planning flow more useful for SaaS apps, dashboards, marketplaces, content tools, and automation apps.

**Suggested tasks**

- Define initial template categories.
- Draft template-specific planning hints or starter answers.
- Add UI for selecting a template during project creation.
- Store the selected template with the project.
- Document the available templates.

**Acceptance criteria**

- Users can choose a planning template when creating a project.
- The selected template affects the planning experience in a clear way.
- Documentation explains available templates and their intended use.

**Suggested labels**

`feature`, `product`, `templates`

## feat: improve export formats

**Summary**

Improve the export workflow beyond the current client-side HTML and Markdown downloads.

**Why it matters**

Exported planning documents are central to developer handoff. Better formats can make the output easier to share, review, and archive.

**Suggested tasks**

- Improve Markdown formatting.
- Add first-class PDF export if feasible.
- Revisit DOCX export support.
- Decide whether export history should be stored.
- Add tests for export helpers.

**Acceptance criteria**

- Export behavior is documented.
- At least one export format is improved without regressing existing HTML or Markdown export.
- Any new dependencies or browser/server constraints are explained.

**Suggested labels**

`feature`, `export`, `documentation`

## security: validate project ownership checks

**Summary**

Review and validate that users can only access their own projects and related data.

**Why it matters**

The app stores user planning data. Ownership checks and RLS policies are necessary before public production use.

**Suggested tasks**

- Review server-side queries for project ownership filters.
- Review client-side write paths.
- Confirm RLS policies cover related tables.
- Add manual or automated cross-user access tests.
- Document any remaining gaps.

**Acceptance criteria**

- Project routes and related data access paths are reviewed.
- Any missing ownership checks are fixed or tracked.
- RLS assumptions are documented in Supabase setup notes.

**Suggested labels**

`security`, `supabase`, `testing`
