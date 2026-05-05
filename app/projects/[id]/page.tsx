import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-server'
import DeleteProjectButton from './DeleteProjectButton'

const TOTAL_QUESTIONS = 55

const SECTION_LABELS: Record<string, string> = {
  product_foundation: 'Product Foundation',
  target_user: 'Target User',
  problem_solution: 'Problem & Solution',
  mvp_scope: 'MVP Scope',
  user_flow: 'User Flow',
  data_requirements: 'Data Requirements',
  auth: 'Authentication & Authorization',
  api_integration: 'API & Integration',
  security: 'Security',
  testing: 'Testing',
  deployment: 'Deployment',
  maintenance: 'Maintenance',
}

const STATUS_LABEL: Record<string, string> = {
  draft: 'Draft',
  in_progress: 'Sedang Dikerjakan',
  completed: 'Selesai',
}

const STATUS_COLOR: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-600',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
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

  if (!project) notFound()

  const { data: answers } = await supabase
    .from('brainstorming_answers')
    .select('section, question_key')
    .eq('project_id', id)

  const { data: document } = await supabase
    .from('generated_documents')
    .select('id, created_at')
    .eq('project_id', id)
    .maybeSingle()

  const answeredCount = answers?.length ?? 0
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100)

  const answeredSections = new Set(answers?.map(a => a.section) ?? [])
  const allSectionKeys = Object.keys(SECTION_LABELS)

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">
          ← Dashboard
        </Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-medium text-gray-700 truncate max-w-xs">
          {project.project_name}
        </span>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-10 space-y-6">

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-gray-900">{project.project_name}</h1>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLOR[project.status] ?? 'bg-gray-100 text-gray-600'}`}>
                {STATUS_LABEL[project.status] ?? project.status}
              </span>
            </div>
            <p className="text-sm text-gray-500">{project.app_type}</p>
            {project.description && (
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">{project.description}</p>
            )}
            <p className="text-xs text-gray-400 mt-2">
              Dibuat {new Date(project.created_at).toLocaleDateString('id-ID', {
                day: 'numeric', month: 'long', year: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Progress Brainstorming */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-900">Progress Brainstorming</h2>
            <span className="text-sm text-gray-500">{answeredCount} / {TOTAL_QUESTIONS} pertanyaan dijawab</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 mb-5">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {allSectionKeys.map((key, i) => {
              const done = answeredSections.has(key)
              return (
                <div
                  key={key}
                  className={`flex items-center gap-2 text-xs rounded-lg px-3 py-2 ${
                    done ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-500'
                  }`}
                >
                  <span>{done ? '✓' : `${i + 1}.`}</span>
                  <span className="truncate">{SECTION_LABELS[key]}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Aksi Utama */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-3">
          <h2 className="font-semibold text-gray-900 mb-4">Aksi</h2>

          <Link
            href={`/projects/${id}/brainstorming`}
            className="flex items-center justify-between w-full bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            <div>
              <p className="font-medium text-sm">
                {answeredCount === 0 ? 'Mulai Brainstorming' : 'Lanjut Brainstorming'}
              </p>
              <p className="text-xs text-blue-200 mt-0.5">
                {answeredCount === 0
                  ? 'Jawab 12 section pertanyaan untuk generate dokumen'
                  : `${TOTAL_QUESTIONS - answeredCount} pertanyaan tersisa`}
              </p>
            </div>
            <span className="text-lg">→</span>
          </Link>

          <Link
            href={`/projects/${id}/preview`}
            className="flex items-center justify-between w-full border border-gray-200 text-gray-700 px-5 py-3 rounded-lg hover:bg-gray-50 transition"
          >
            <div>
              <p className="font-medium text-sm">Preview & Generate Dokumen</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {document
                  ? `Dokumen tersedia — dibuat ${new Date(document.created_at).toLocaleDateString('id-ID')}`
                  : 'Buat dokumen teknis dari jawaban brainstorming'}
              </p>
            </div>
            <span className="text-lg text-gray-400">→</span>
          </Link>

          {document && (
            <Link
              href={`/projects/${id}/export`}
              className="flex items-center justify-between w-full border border-gray-200 text-gray-700 px-5 py-3 rounded-lg hover:bg-gray-50 transition"
            >
              <div>
                <p className="font-medium text-sm">Export Dokumen</p>
                <p className="text-xs text-gray-400 mt-0.5">Download dalam format HTML atau Markdown</p>
              </div>
              <span className="text-lg text-gray-400">↓</span>
            </Link>
          )}
        </div>

        {/* Zona Berbahaya */}
        <div className="bg-white border border-red-100 rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700">Hapus Project</p>
            <p className="text-xs text-gray-400 mt-0.5">Menghapus project beserta seluruh jawaban dan dokumen yang sudah dibuat.</p>
          </div>
          <DeleteProjectButton projectId={id} />
        </div>

      </main>
    </div>
  )
}
