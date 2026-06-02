# Supabase Setup

This document explains how Supabase is used by App Dev Planner and what a maintainer or contributor should prepare for local development.

## Purpose

Supabase provides the app's authentication and database layer.

In the current codebase, Supabase is used for:

- email/password user registration and login;
- server-side session checks for protected routes;
- storing user projects;
- storing guided brainstorming answers;
- storing generated technical blueprint documents;
- supporting future export history records.

## Required Environment Variables

Create `.env.local` from `.env.example` and fill in the public Supabase values for your project:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

These values are used by both browser and server Supabase clients in the current app.

Do not commit `.env.local`, Supabase service-role keys, database passwords, JWT secrets, or any other private credentials.

## Tables Referenced by Code

The current app references these tables:

- `projects`
- `brainstorming_answers`
- `generated_documents`
- `export_history`

Exact SQL migrations are not yet included in this repository. The outline below is based on current app usage and should be converted into reviewed migrations before production use.

## Suggested Schema Outline

### `projects`

Used by the dashboard, project creation, project detail page, and ownership checks.

Suggested fields based on current usage:

- `id` UUID primary key
- `user_id` UUID referencing `auth.users(id)`
- `project_name` text, required
- `app_type` text
- `description` text
- `status` text, default `draft`
- `created_at` timestamptz, default now
- `updated_at` timestamptz, default now

### `brainstorming_answers`

Used by the guided brainstorming flow and blueprint generation.

Suggested fields based on current usage:

- `id` UUID primary key
- `project_id` UUID referencing `projects(id)`
- `section` text, required
- `question_key` text, required
- `question_text` text
- `answer` text
- `created_at` timestamptz, default now
- `updated_at` timestamptz, default now

The app upserts on `project_id, section, question_key`, so that combination should be unique.

### `generated_documents`

Used by the blueprint preview and export pages.

Suggested fields based on current usage:

- `id` UUID primary key
- `project_id` UUID referencing `projects(id)`, unique
- `title` text
- `content` text
- `format` text, default `markdown`
- `version` integer, default `1`
- `created_at` timestamptz, default now
- `updated_at` timestamptz, default now

### `export_history`

Referenced by the project deletion flow. The current export UI downloads files client-side and does not yet write export history records.

Suggested fields if this table remains in scope:

- `id` UUID primary key
- `project_id` UUID referencing `projects(id)`
- `document_id` UUID referencing `generated_documents(id)`
- `export_format` text
- `file_url` text
- `created_at` timestamptz, default now

## RLS Reminder

Row Level Security should be enabled for app-owned tables.

Authenticated users should only be able to access their own project data. Policies should account for related records by checking ownership through the parent `projects.user_id`.

Before public use, validate policies for:

- selecting projects;
- inserting projects for the authenticated user;
- updating only owned projects;
- deleting only owned projects;
- selecting, inserting, updating, and deleting answers only for owned projects;
- selecting and upserting generated documents only for owned projects;
- accessing export history only for owned projects.

## Local Setup Steps

1. Create a Supabase project for local development.
2. Enable email/password authentication in Supabase Auth.
3. Create the required tables using reviewed SQL based on the outline above.
4. Enable Row Level Security on app tables.
5. Add RLS policies that restrict access to each user's own project data.
6. Copy `.env.example` to `.env.local`.
7. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
8. Run `npm install`.
9. Run `npm run dev`.
10. Register a test user and create a sample project.

## Production Security Checklist

- Confirm RLS is enabled on every app-owned table.
- Confirm users cannot read, update, or delete another user's projects.
- Confirm related records are protected through project ownership checks.
- Review delete behavior for related answers, generated documents, and export history.
- Use least-privilege Supabase keys in each environment.
- Store real environment values in the hosting provider's secret manager.
- Do not expose service-role keys to browser code.
- Do not commit service-role keys, database passwords, `.env.local`, SQL dump files with secrets, or private connection strings.
- Review Supabase Auth settings before public launch.
- Add database migrations to version control before production use.
- Add security tests or manual test cases for cross-user access.
