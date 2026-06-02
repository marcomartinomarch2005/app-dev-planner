'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-browser'

const SECTIONS = [
  {
    key: 'product_foundation',
    title: 'Product Foundation',
    description: 'Dasar-dasar aplikasi yang ingin kamu bangun',
    questions: [
      { key: 'app_name', text: 'Apa nama aplikasi?' },
      { key: 'app_type', text: 'Apa jenis aplikasi yang ingin dibuat?' },
      { key: 'main_goal', text: 'Apa tujuan utama aplikasi?' },
      { key: 'main_output', text: 'Apa output utama dari aplikasi?' },
      { key: 'reason', text: 'Apa alasan aplikasi ini perlu dibuat?' },
    ],
  },
  {
    key: 'target_user',
    title: 'Target User',
    description: 'Siapa yang akan menggunakan aplikasi ini',
    questions: [
      { key: 'main_user', text: 'Siapa pengguna utama aplikasi?' },
      { key: 'biggest_problem', text: 'Apa masalah terbesar mereka?' },
      { key: 'when_use', text: 'Kapan mereka akan menggunakan aplikasi ini?' },
      { key: 'user_type', text: 'Apakah pengguna individu, bisnis, tim, atau organisasi?' },
    ],
  },
  {
    key: 'problem_solution',
    title: 'Problem & Solution',
    description: 'Masalah yang diselesaikan dan cara menyelesaikannya',
    questions: [
      { key: 'problem', text: 'Masalah apa yang ingin diselesaikan?' },
      { key: 'solution', text: 'Bagaimana cara aplikasi menyelesaikan masalah tersebut?' },
      { key: 'manual_process', text: 'Apa proses yang saat ini dilakukan user secara manual?' },
      { key: 'automation', text: 'Bagian mana yang ingin dibuat lebih cepat, rapi, atau otomatis?' },
    ],
  },
  {
    key: 'mvp_scope',
    title: 'MVP Scope',
    description: 'Fitur minimum yang perlu ada di versi pertama',
    questions: [
      { key: 'must_have', text: 'Apa fitur paling wajib?' },
      { key: 'can_wait', text: 'Apa fitur yang bisa ditunda?' },
      { key: 'minimum_result', text: 'Apa hasil minimum yang harus diberikan aplikasi agar berguna?' },
      { key: 'not_in_v1', text: 'Apa fitur yang tidak boleh masuk ke versi pertama?' },
    ],
  },
  {
    key: 'user_flow',
    title: 'User Flow',
    description: 'Alur pengguna dari awal sampai mendapat hasil',
    questions: [
      { key: 'first_step', text: 'Apa langkah pertama user saat membuka aplikasi?' },
      { key: 'main_action', text: 'Apa tindakan utama yang dilakukan user?' },
      { key: 'final_output', text: 'Apa output akhir yang ingin didapatkan user?' },
      { key: 'flow', text: 'Apa alur dari input sampai output?' },
    ],
  },
  {
    key: 'data_requirements',
    title: 'Data Requirements',
    description: 'Data apa saja yang perlu disimpan',
    questions: [
      { key: 'data_needed', text: 'Data apa yang perlu disimpan?' },
      { key: 'is_private', text: 'Apakah data milik user bersifat privat?' },
      { key: 'editable', text: 'Apakah data perlu diedit?' },
      { key: 'deletable', text: 'Apakah data perlu dihapus?' },
      { key: 'versioning', text: 'Apakah data perlu versi atau riwayat?' },
    ],
  },
  {
    key: 'auth',
    title: 'Authentication & Authorization',
    description: 'Sistem login dan hak akses',
    questions: [
      { key: 'need_login', text: 'Apakah aplikasi membutuhkan login?' },
      { key: 'user_roles', text: 'Apakah ada role user?' },
      { key: 'admin', text: 'Apakah ada admin?' },
      { key: 'own_data', text: 'Apakah user hanya boleh melihat datanya sendiri?' },
      { key: 'premium', text: 'Apakah ada fitur premium?' },
    ],
  },
  {
    key: 'api_integration',
    title: 'API & Integration',
    description: 'Kebutuhan API dan integrasi eksternal',
    questions: [
      { key: 'need_api', text: 'Apakah aplikasi membutuhkan API?' },
      { key: 'need_ai', text: 'Apakah perlu integrasi AI?' },
      { key: 'need_payment', text: 'Apakah perlu integrasi pembayaran?' },
      { key: 'need_email', text: 'Apakah perlu integrasi email?' },
      { key: 'need_storage', text: 'Apakah perlu integrasi storage file?' },
    ],
  },
  {
    key: 'security',
    title: 'Security',
    description: 'Keamanan dan perlindungan data',
    questions: [
      { key: 'sensitive_data', text: 'Data apa yang sensitif?' },
      { key: 'access_control', text: 'Bagaimana membatasi akses data?' },
      { key: 'rate_limit', text: 'Apakah perlu rate limiting?' },
      { key: 'validation', text: 'Apakah perlu validasi input?' },
      { key: 'file_upload', text: 'Apakah ada file upload?' },
      { key: 'audit_log', text: 'Apakah perlu audit log?' },
    ],
  },
  {
    key: 'testing',
    title: 'Testing',
    description: 'Strategi pengujian aplikasi',
    questions: [
      { key: 'must_test', text: 'Fitur apa yang wajib dites?' },
      { key: 'error_scenarios', text: 'Apa skenario error yang perlu diuji?' },
      { key: 'mobile_test', text: 'Apa bagian yang harus diuji di mobile?' },
      { key: 'risky_parts', text: 'Apa bagian yang rawan gagal?' },
    ],
  },
  {
    key: 'deployment',
    title: 'Deployment',
    description: 'Rencana deployment aplikasi',
    questions: [
      { key: 'deploy_where', text: 'Di mana aplikasi akan di-deploy?' },
      { key: 'staging', text: 'Apakah perlu staging dan production?' },
      { key: 'domain', text: 'Apakah perlu domain?' },
      { key: 'backup', text: 'Apakah perlu backup?' },
      { key: 'rollback', text: 'Apakah perlu rollback plan?' },
    ],
  },
  {
    key: 'maintenance',
    title: 'Maintenance',
    description: 'Rencana pemeliharaan setelah aplikasi live',
    questions: [
      { key: 'monitor', text: 'Apa yang perlu dimonitor setelah aplikasi live?' },
      { key: 'error_handling', text: 'Bagaimana menangani error?' },
      { key: 'update', text: 'Bagaimana melakukan update?' },
      { key: 'backup_data', text: 'Bagaimana backup data dilakukan?' },
    ],
  },
]

interface BrainstormingAnswerRow {
  section: string
  question_key: string
  answer: string | null
}

export default function BrainstormingPage() {
  const router = useRouter()
  const params = useParams()
  const projectId = params.id as string

  const [currentSection, setCurrentSection] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Record<string, string>>>({})
  const [saving, setSaving] = useState(false)
  const [projectName, setProjectName] = useState('')

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: project } = await supabase
        .from('projects')
        .select('project_name')
        .eq('id', projectId)
        .single()
      if (project) setProjectName(project.project_name)

      const { data: existing } = await supabase
        .from('brainstorming_answers')
        .select('*')
        .eq('project_id', projectId)

      if (existing && existing.length > 0) {
        const loaded: Record<string, Record<string, string>> = {}
        ;(existing as BrainstormingAnswerRow[]).forEach(row => {
          if (!loaded[row.section]) loaded[row.section] = {}
          loaded[row.section][row.question_key] = row.answer || ''
        })
        setAnswers(loaded)
      }
    }
    load()
  }, [projectId])

  function setAnswer(section: string, key: string, value: string) {
    setAnswers(prev => ({
      ...prev,
      [section]: { ...(prev[section] || {}), [key]: value },
    }))
  }

  async function saveSection() {
    setSaving(true)
    const supabase = createClient()
    const section = SECTIONS[currentSection]

    const upserts = section.questions.map(q => ({
      project_id: projectId,
      section: section.key,
      question_key: q.key,
      question_text: q.text,
      answer: answers[section.key]?.[q.key] || '',
    }))

    await supabase.from('brainstorming_answers').upsert(upserts, {
      onConflict: 'project_id,section,question_key',
    })

    setSaving(false)

    if (currentSection < SECTIONS.length - 1) {
      setCurrentSection(prev => prev + 1)
      window.scrollTo(0, 0)
    } else {
      router.push(`/projects/${projectId}/preview`)
    }
  }

  const section = SECTIONS[currentSection]
  const progress = Math.round(((currentSection + 1) / SECTIONS.length) * 100)

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">← Dashboard</Link>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-medium text-gray-700 truncate max-w-xs">{projectName}</span>
        </div>
        <span className="text-sm text-gray-500">{currentSection + 1} / {SECTIONS.length}</span>
      </nav>

      {/* Progress bar */}
      <div className="h-1 bg-gray-200">
        <div
          className="h-1 bg-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="max-w-2xl mx-auto px-6 py-10">
        {/* Section header */}
        <div className="mb-8">
          <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
            Section {currentSection + 1} — {section.title}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mt-1">{section.title}</h1>
          <p className="text-gray-500 text-sm mt-1">{section.description}</p>
        </div>

        {/* Questions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
          {section.questions.map((q, i) => (
            <div key={q.key}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {i + 1}. {q.text}
              </label>
              <textarea
                value={answers[section.key]?.[q.key] || ''}
                onChange={e => setAnswer(section.key, q.key, e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Tulis jawabanmu di sini..."
              />
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mt-6">
          {currentSection > 0 && (
            <button
              onClick={() => { setCurrentSection(prev => prev - 1); window.scrollTo(0, 0) }}
              className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
            >
              ← Kembali
            </button>
          )}
          <button
            onClick={saveSection}
            disabled={saving}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {saving ? 'Menyimpan...' : currentSection < SECTIONS.length - 1 ? 'Simpan & Lanjut →' : 'Selesai & Generate Dokumen →'}
          </button>
        </div>

        {/* Section list */}
        <div className="mt-8 flex flex-wrap gap-2">
          {SECTIONS.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setCurrentSection(i)}
              className={`text-xs px-3 py-1 rounded-full border transition ${
                i === currentSection
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
              }`}
            >
              {i + 1}. {s.title}
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
