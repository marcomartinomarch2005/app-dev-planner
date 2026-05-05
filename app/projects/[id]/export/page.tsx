import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase-server'
import ExportButtons from './ExportButtons'

export default async function ExportPage({ params }: { params: Promise<{ id: string }> }) {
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

  const { data: doc } = await supabase
    .from('generated_documents')
    .select('*')
    .eq('project_id', id)
    .single()

  if (!doc) redirect(`/projects/${id}/preview`)

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">← Dashboard</Link>
        <span className="text-gray-300">/</span>
        <Link href={`/projects/${id}/preview`} className="text-gray-400 hover:text-gray-600 text-sm">{project.project_name}</Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-medium text-gray-700">Export</span>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Export Dokumen</h1>
        <p className="text-gray-500 text-sm mb-8">Unduh dokumen technical blueprint dalam format yang kamu butuhkan.</p>

        <ExportButtons content={doc.content} projectName={project.project_name} />
      </main>
    </div>
  )
}
