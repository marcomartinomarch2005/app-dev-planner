# App Dev Planner

App Dev Planner is an open-source planning workspace for turning rough app ideas into structured technical specifications, implementation roadmaps, and exportable development briefs.

The project is designed for solo developers, indie hackers, small teams, and AI-assisted builders who need a repeatable way to clarify product scope before writing code. Instead of starting with a blank document, App Dev Planner guides users through product, technical, and implementation questions, then converts the answers into a structured technical planning document.

## Why this exists

Many early-stage app ideas fail because the planning stage is scattered across chat logs, notes, docs, screenshots, and unfinished prompts. App Dev Planner aims to make that process more consistent by providing a focused workflow for:

- defining the app concept and target users;
- clarifying core features and MVP scope;
- documenting authentication, data, UI, and architecture needs;
- generating a technical development brief from guided answers;
- exporting planning output for developers, AI coding agents, or project handoff.

## Current MVP scope

The current MVP includes the foundation for:

- user authentication flow;
- dashboard and project list;
- new project creation with app type selection;
- guided brainstorming across multiple planning sections;
- autosaved planning answers;
- generated technical documentation from user answers;
- document preview;
- HTML and Markdown export workflow;
- project progress tracking and project detail actions;
- landing page with product positioning.

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- DOCX/document export utilities

## Getting started

Clone the repository and install dependencies:

```bash
git clone https://github.com/marcomartinomarch2005/app-dev-planner.git
cd app-dev-planner
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment variables

This project uses Supabase. Create a `.env.local` file and add the required Supabase values for your local environment.

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Do not commit real API keys, database credentials, service-role keys, or private environment values.

## Roadmap

Planned improvements include:

- stronger README screenshots and demo flow;
- public demo deployment;
- issue templates and pull request template;
- richer document export options;
- AI-assisted specification review;
- implementation task generation;
- project templates for SaaS, internal tools, content tools, and automation apps;
- test coverage and CI workflow;
- security hardening around auth and data access.

## How AI/Codex can help this project

App Dev Planner is a strong candidate for AI-assisted maintenance because its core workflow is about structured planning, specification generation, and developer handoff. Codex/API support could help with:

- reviewing generated technical specifications;
- creating implementation task lists from planning answers;
- improving test coverage;
- detecting gaps in app architecture documents;
- maintaining documentation and examples;
- improving contributor onboarding;
- automating issue triage and release preparation.

## Contributing

Contributions are welcome once the repository is made public. Please read `CONTRIBUTING.md` before opening an issue or pull request.

Good first contribution areas include:

- improving documentation;
- adding screenshots or demo walkthroughs;
- refining question flows;
- improving export formatting;
- adding tests;
- improving accessibility and UI clarity.

## Security

Please do not open public issues for sensitive security reports. See `SECURITY.md` for responsible disclosure guidance.

## License

This project is released under the MIT License. See `LICENSE` for details.
