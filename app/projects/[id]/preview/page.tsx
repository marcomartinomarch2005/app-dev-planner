import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-server'

interface ProjectRecord {
  project_name: string
  app_type: string | null
  description: string | null
}

interface AnswerRecord {
  section: string
  question_key: string
  answer: string | null
}

function generateDocument(project: ProjectRecord, answers: AnswerRecord[]) {
  const get = (section: string, key: string) =>
    answers.find(a => a.section === section && a.question_key === key)?.answer || '-'

  return `# ${project.project_name}
**Jenis Aplikasi:** ${project.app_type || '-'}

---

## 1. Executive Summary

${project.description || get('product_foundation', 'reason')}

---

## 2. Product Overview

**Nama Aplikasi:** ${get('product_foundation', 'app_name')}
**Jenis:** ${get('product_foundation', 'app_type')}
**Tujuan Utama:** ${get('product_foundation', 'main_goal')}
**Output Utama:** ${get('product_foundation', 'main_output')}
**Alasan Dibuat:** ${get('product_foundation', 'reason')}

---

## 3. Target Users

**Pengguna Utama:** ${get('target_user', 'main_user')}
**Masalah Terbesar:** ${get('target_user', 'biggest_problem')}
**Kapan Digunakan:** ${get('target_user', 'when_use')}
**Tipe Pengguna:** ${get('target_user', 'user_type')}

---

## 4. Problem Statement

${get('problem_solution', 'problem')}

---

## 5. Proposed Solution

${get('problem_solution', 'solution')}

**Proses Manual Saat Ini:** ${get('problem_solution', 'manual_process')}
**Yang Diotomasi:** ${get('problem_solution', 'automation')}

---

## 6. MVP Scope

**Fitur Wajib:**
${get('mvp_scope', 'must_have')}

**Fitur yang Ditunda:**
${get('mvp_scope', 'can_wait')}

**Hasil Minimum:**
${get('mvp_scope', 'minimum_result')}

**Tidak Masuk V1:**
${get('mvp_scope', 'not_in_v1')}

---

## 7. User Flow

**Langkah Pertama:** ${get('user_flow', 'first_step')}
**Tindakan Utama:** ${get('user_flow', 'main_action')}
**Output Akhir:** ${get('user_flow', 'final_output')}
**Alur Lengkap:**
${get('user_flow', 'flow')}

---

## 8. Data Requirements

**Data yang Disimpan:** ${get('data_requirements', 'data_needed')}
**Privat:** ${get('data_requirements', 'is_private')}
**Bisa Diedit:** ${get('data_requirements', 'editable')}
**Bisa Dihapus:** ${get('data_requirements', 'deletable')}
**Versioning:** ${get('data_requirements', 'versioning')}

---

## 9. Authentication & Authorization

**Perlu Login:** ${get('auth', 'need_login')}
**Role User:** ${get('auth', 'user_roles')}
**Admin:** ${get('auth', 'admin')}
**Data Pribadi:** ${get('auth', 'own_data')}
**Fitur Premium:** ${get('auth', 'premium')}

---

## 10. API & Integration Plan

**Butuh API:** ${get('api_integration', 'need_api')}
**Integrasi AI:** ${get('api_integration', 'need_ai')}
**Pembayaran:** ${get('api_integration', 'need_payment')}
**Email:** ${get('api_integration', 'need_email')}
**Storage:** ${get('api_integration', 'need_storage')}

---

## 11. Security Plan

**Data Sensitif:** ${get('security', 'sensitive_data')}
**Kontrol Akses:** ${get('security', 'access_control')}
**Rate Limiting:** ${get('security', 'rate_limit')}
**Validasi Input:** ${get('security', 'validation')}
**File Upload:** ${get('security', 'file_upload')}
**Audit Log:** ${get('security', 'audit_log')}

---

## 12. Testing Strategy

**Wajib Dites:** ${get('testing', 'must_test')}
**Skenario Error:** ${get('testing', 'error_scenarios')}
**Mobile Testing:** ${get('testing', 'mobile_test')}
**Bagian Rawan:** ${get('testing', 'risky_parts')}

---

## 13. Deployment Plan

**Deploy Di:** ${get('deployment', 'deploy_where')}
**Staging:** ${get('deployment', 'staging')}
**Domain:** ${get('deployment', 'domain')}
**Backup:** ${get('deployment', 'backup')}
**Rollback:** ${get('deployment', 'rollback')}

---

## 14. Maintenance Plan

**Yang Dimonitor:** ${get('maintenance', 'monitor')}
**Error Handling:** ${get('maintenance', 'error_handling')}
**Update:** ${get('maintenance', 'update')}
**Backup Data:** ${get('maintenance', 'backup_data')}

---

## 15. Tech Stack

**Frontend:**
- Next.js 16 (App Router) — framework React full-stack
- TypeScript — type safety
- Tailwind CSS v4 — styling utility-first

**Backend & Database:**
- Supabase (PostgreSQL) — database utama
- Supabase Auth — autentikasi user
- Row Level Security (RLS) — isolasi data per user
- Next.js API Routes — server-side logic
- @supabase/ssr — auth di server component

**Export:**
- docx.js — generate file Word (.docx)
- file-saver — download file di browser

**Infrastructure:**
- Vercel — hosting & deployment
- GitHub — version control & CI/CD
- Supabase Cloud — database & auth hosting

---

## 16. Struktur Halaman

- / — Landing page
- /login — Halaman login
- /register — Halaman register
- /dashboard — Daftar semua project
- /projects/new — Buat project baru
- /projects/[id]/brainstorming — Guided brainstorming (12 section)
- /projects/[id]/preview — Preview & generate dokumen
- /projects/[id]/export — Export ke Word / Markdown
- /settings — Pengaturan akun

---

## 17. Database Schema

**Tabel: projects**
- id (UUID, PK)
- user_id (FK → auth.users)
- project_name, app_type, description, status
- created_at, updated_at

**Tabel: brainstorming_answers**
- id (UUID, PK)
- project_id (FK → projects)
- section, question_key, question_text, answer
- created_at, updated_at

**Tabel: generated_documents**
- id (UUID, PK)
- project_id (FK → projects, UNIQUE)
- title, content (markdown), format, version
- created_at, updated_at

**Tabel: export_history**
- id (UUID, PK)
- project_id (FK → projects)
- document_id (FK → generated_documents)
- export_format, file_url, created_at

---

## 18. Security Architecture

**Autentikasi:** Supabase Auth dengan email + password. Session disimpan di cookie HTTP-only, dikelola oleh @supabase/ssr.

**Otorisasi:** Row Level Security (RLS) aktif di semua tabel. Setiap query otomatis difilter berdasarkan auth.uid() — user tidak bisa mengakses data milik user lain meski tahu ID-nya.

**Proteksi Route:** Next.js Middleware memvalidasi session sebelum halaman dashboard dirender. Jika tidak login, otomatis redirect ke /login.

---

*Dokumen ini dibuat otomatis oleh App Planning & Technical Guidance Builder*`
}

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!project) redirect('/dashboard')

  const { data: answers } = await supabase
    .from('brainstorming_answers')
    .select('*')
    .eq('project_id', id)

  const content = generateDocument(project, answers || [])

  await supabase.from('generated_documents').upsert({
    project_id: id,
    title: `${project.project_name} — Technical Blueprint`,
    content,
    format: 'markdown',
    version: 1,
  }, { onConflict: 'project_id' })

  const lines = content.split('\n')

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">← Dashboard</Link>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-medium text-gray-700">{project.project_name}</span>
          <span className="text-gray-300">/</span>
          <span className="text-sm text-gray-500">Preview Dokumen</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/projects/${id}/brainstorming`}
            className="text-sm border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
          >
            Edit Jawaban
          </Link>
          <Link
            href={`/projects/${id}/export`}
            className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Export Dokumen →
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div className="prose prose-gray max-w-none">
            {lines.map((line, i) => {
              if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-gray-900 mb-2">{line.slice(2)}</h1>
              if (line.startsWith('## ')) return <h2 key={i} className="text-lg font-semibold text-gray-800 mt-8 mb-3 border-b pb-2">{line.slice(3)}</h2>
              if (line.startsWith('---')) return <hr key={i} className="my-4 border-gray-100" />
              if (line.trim() === '') return <div key={i} className="h-1" />
              // Render inline bold: **label:** value
              const boldMatch = line.match(/^\*\*(.+?)\*\*\s*(.*)$/)
              if (boldMatch) return (
                <p key={i} className="text-sm text-gray-700 leading-relaxed mt-1">
                  <span className="font-semibold text-gray-800">{boldMatch[1]}</span>
                  {boldMatch[2] ? ` ${boldMatch[2]}` : ''}
                </p>
              )
              if (line.startsWith('*') && line.endsWith('*')) return <p key={i} className="text-xs text-gray-400 mt-6 italic">{line.slice(1, -1)}</p>
              return <p key={i} className="text-gray-700 text-sm leading-relaxed">{line}</p>
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
