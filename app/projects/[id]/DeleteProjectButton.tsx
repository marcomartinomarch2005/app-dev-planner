'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-browser'

export default function DeleteProjectButton({ projectId }: { projectId: string }) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleDelete() {
    setLoading(true)
    const supabase = createClient()
    await supabase.from('brainstorming_answers').delete().eq('project_id', projectId)
    await supabase.from('generated_documents').delete().eq('project_id', projectId)
    await supabase.from('export_history').delete().eq('project_id', projectId)
    await supabase.from('projects').delete().eq('id', projectId)
    router.push('/dashboard')
    router.refresh()
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Yakin hapus project ini?</span>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="text-sm bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 disabled:opacity-50 transition"
        >
          {loading ? 'Menghapus...' : 'Ya, Hapus'}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-sm border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition"
        >
          Batal
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-sm text-red-500 hover:text-red-700 hover:underline transition"
    >
      Hapus Project
    </button>
  )
}
