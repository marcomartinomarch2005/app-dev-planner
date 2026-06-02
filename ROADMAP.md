# Roadmap

App Dev Planner is an early MVP under active development. This roadmap is intentionally realistic and may change as the project matures.

## Phase 1: Public Release Readiness

- Polish README, contribution, security, and project metadata.
- Add safe environment variable examples.
- Add issue and pull request templates.
- Add a concise code of conduct.
- Confirm no secrets or private deployment details are committed.

## Phase 2: Documentation and Demo

- Add screenshots for the landing page, dashboard, brainstorming flow, preview, and export.
- Add a short demo walkthrough.
- Document the required Supabase schema and RLS policies.
- Add sample planning data for local development.

## Phase 3: Export Improvements

- Improve generated Markdown formatting.
- Add richer HTML export examples.
- Add first-class PDF export.
- Revisit DOCX export support and document the expected output formats.
- Add export history behavior if it remains part of the product scope.

## Phase 4: AI-Assisted Specification Review

- Explore AI-assisted review of generated technical blueprints.
- Identify missing requirements, security gaps, and unclear implementation steps.
- Generate implementation task lists from planning answers.
- Keep AI features optional and clearly documented.

## Phase 5: Testing and CI

- Add unit tests for document generation and export helpers.
- Add integration tests for auth-protected flows where practical.
- Add end-to-end coverage for the core planning journey.
- Expand CI beyond lint and build once tests exist.

## Phase 6: Security Hardening

- Document Supabase RLS policies.
- Validate project ownership checks across all project routes.
- Review delete behavior and cascading data cleanup.
- Add security-focused tests for cross-user data access.
- Document responsible disclosure and supported versions.

## Phase 7: App Planning Templates

- Add templates for SaaS apps, marketplaces, internal tools, dashboards, content tools, and automation apps.
- Let users start from a template instead of a blank planning flow.
- Add examples of completed technical blueprints.
