@AGENTS.md

# App Planning & Technical Guidance Builder

Web app yang membantu pengguna mengubah ide aplikasi mentah menjadi dokumen perencanaan teknis yang lengkap, terstruktur, dan siap digunakan sebagai panduan membangun aplikasi dari tahap ide sampai deploy.

---

## Tech Stack

| Layer | Pilihan |
|-------|---------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database + Auth | Supabase (PostgreSQL + RLS) |
| Auth helper | @supabase/ssr |
| Export | file-saver, docx |
| Hosting | Vercel ✅ — app-dev-planner.vercel.app |

---

## Status Build (per 5 Mei 2026)

### Selesai ✅
- Next.js 16 + TypeScript + Tailwind CSS v4 setup
- Supabase project terhubung (`blioznsfawdbhqaaugud.supabase.co`)
- Database schema: `projects`, `brainstorming_answers`, `generated_documents`, `export_history`
- Row Level Security aktif di semua tabel
- Unique constraint: `brainstorming_answers(project_id, section, question_key)` dan `generated_documents(project_id)`
- Auth: register, login, logout, proxy proteksi route (Next.js 16 convention)
- Dashboard: list project, empty state
- Halaman buat project baru (`/projects/new`)
- Guided brainstorming 12 section, 55 pertanyaan (`/projects/[id]/brainstorming`)
- Generate & preview dokumen (`/projects/[id]/preview`)
- Export ke HTML visual + Markdown (`/projects/[id]/export`)
- HTML export berisi: brainstorming grid, tech stack interaction diagram (Mermaid, auto-detect dari jawaban)
- Halaman detail project (`/projects/[id]`) — progress tracker, aksi, hapus project
- Landing page (`/`) — hero, fitur, cara kerja, CTA
- Push ke GitHub: `github.com/marcomartinomarch2005/app-dev-planner`
- Deploy ke Vercel: `app-dev-planner.vercel.app`
- File arsitektur: `docs/architecture.html`

### Belum dibuat ❌
- Halaman settings (`/settings`)
- Export ke Word (.docx) — dependency `docx` sudah terpasang, belum diimplementasi

---

## Struktur File Penting

```
app/
  (auth)/login/page.tsx          ← halaman login
  (auth)/register/page.tsx       ← halaman register
  auth/logout/route.ts           ← route logout
  dashboard/page.tsx             ← daftar project
  projects/new/page.tsx          ← buat project baru
  projects/[id]/brainstorming/page.tsx  ← 12 section brainstorming
  projects/[id]/preview/page.tsx        ← generate & preview dokumen
  projects/[id]/export/page.tsx         ← halaman export
  projects/[id]/export/ExportButtons.tsx ← logic export HTML/MD
  projects/[id]/page.tsx                ← detail project, progress, hapus
  projects/[id]/DeleteProjectButton.tsx ← tombol hapus dengan konfirmasi

lib/
  supabase-server.ts   ← client untuk server component
  supabase-browser.ts  ← client untuk client component
  supabase.ts          ← client dasar

proxy.ts               ← proteksi route dashboard/projects/settings (Next.js 16)
docs/architecture.html ← diagram arsitektur statis
scripts/seed-answers.mjs ← script seed (sudah tidak dipakai)
```

---

## Database

**Supabase project:** `blioznsfawdbhqaaugud.supabase.co`

Tabel yang sudah ada:
- `projects` — project milik user
- `brainstorming_answers` — jawaban per section/question
- `generated_documents` — dokumen hasil generate (unique per project)
- `export_history` — riwayat export

Unique constraints yang sudah ditambahkan via SQL:
```sql
-- Sudah dijalankan:
UNIQUE (project_id, section, question_key) -- di brainstorming_answers
UNIQUE (project_id) -- di generated_documents
```

---

## MVP Scope

**Masuk MVP:**
1. Login & register ✅
2. Buat project baru ✅
3. Guided brainstorming form (12 section) ✅
4. Simpan jawaban user ✅
5. Generate dokumen guidance ✅
6. Preview dokumen ✅
7. Export dokumen ke HTML visual ✅
8. Riwayat project (dashboard) ✅

**Ditunda:**
- Kolaborasi tim, payment, export Google Docs, AI chat, multi-language

---

## Panduan Kerja dengan Claude

- Selalu prioritaskan fitur MVP sebelum fitur lanjutan
- User adalah pemula di web app — jelaskan setiap langkah dengan jelas
- Struktur dokumen output mengikuti 18 section yang sudah ditetapkan
- Setiap entitas data harus punya `id`, `created_at`, `updated_at`
- User hanya boleh akses data project miliknya sendiri (RLS)
- Export HTML adalah prioritas utama — sudah selesai
- Jangan tambah fitur di luar MVP tanpa konfirmasi
- Bahasa komunikasi: Bahasa Indonesia
