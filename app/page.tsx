import Link from 'next/link'

const FEATURES = [
  {
    icon: '🧭',
    title: 'Brainstorming Terpandu',
    desc: '12 section pertanyaan yang membantu kamu memikirkan semua aspek aplikasi dari awal.',
  },
  {
    icon: '📄',
    title: 'Dokumen Teknis Siap Pakai',
    desc: 'Sistem menyusun jawaban kamu menjadi 18 section dokumen teknis yang lengkap dan terstruktur.',
  },
  {
    icon: '⬇️',
    title: 'Export ke HTML & Markdown',
    desc: 'Download dokumen untuk dibagikan ke developer, mentor, atau disimpan sebagai referensi.',
  },
]

const STEPS = [
  { num: '1', title: 'Buat project', desc: 'Masukkan nama dan jenis aplikasi yang ingin dibangun.' },
  { num: '2', title: 'Jawab pertanyaan', desc: 'Ikuti 12 section brainstorming terpandu step-by-step.' },
  { num: '3', title: 'Generate dokumen', desc: 'Sistem otomatis menyusun semua jawaban menjadi dokumen teknis.' },
  { num: '4', title: 'Export & gunakan', desc: 'Download dokumen dan mulai bangun aplikasi dengan panduan yang jelas.' },
]

const FOR_WHO = [
  'Founder pemula yang punya ide tapi bingung mulai dari mana',
  'Solo developer yang ingin memastikan semua aspek teknis sudah dipikirkan',
  'Freelancer yang perlu dokumen requirement untuk klien',
  'Mahasiswa IT yang sedang mengerjakan capstone atau tugas akhir',
  'Product manager yang ingin menyusun brief teknis dengan cepat',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="font-bold text-gray-900 text-lg">App Planner</span>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-gray-600 hover:text-gray-900 transition"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Daftar Gratis
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <p className="text-sm font-medium text-blue-600 mb-4 tracking-wide uppercase">
          Dari ide ke dokumen teknis
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
          Ubah ide aplikasimu<br className="hidden sm:block" /> jadi rencana yang siap dibangun
        </h1>
        <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-2xl mx-auto">
          App Planner memandu kamu melewati 12 section pertanyaan, lalu otomatis menyusun dokumen teknis lengkap — requirement, roadmap, database, security, deployment, dan lebih banyak lagi.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/register"
            className="bg-blue-600 text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
          >
            Mulai Gratis →
          </Link>
          <Link
            href="/login"
            className="border border-gray-200 text-gray-700 px-8 py-3 rounded-xl text-sm font-semibold hover:bg-gray-50 transition"
          >
            Sudah punya akun? Masuk
          </Link>
        </div>
      </section>

      {/* Fitur */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            Semua yang kamu butuhkan, dalam satu tempat
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cara Kerja */}
      <section className="py-16 max-w-4xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Cara kerjanya sederhana</h2>
        <div className="grid sm:grid-cols-4 gap-6">
          {STEPS.map(s => (
            <div key={s.num} className="text-center">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto mb-3">
                {s.num}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 text-sm">{s.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Untuk Siapa */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Cocok untuk kamu yang...</h2>
          <ul className="space-y-3">
            {FOR_WHO.map((item, i) => (
              <li key={i} className="flex items-start gap-3 bg-white rounded-lg border border-gray-100 px-5 py-4">
                <span className="text-green-500 font-bold mt-0.5">✓</span>
                <span className="text-sm text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Siap mulai merencanakan?</h2>
        <p className="text-gray-500 mb-8 text-sm">Gratis. Tidak perlu kartu kredit.</p>
        <Link
          href="/register"
          className="bg-blue-600 text-white px-10 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
        >
          Buat Akun Sekarang →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center">
        <p className="text-xs text-gray-400">© 2026 App Planner. Dibuat untuk membantu ide jadi nyata.</p>
      </footer>
    </div>
  )
}
