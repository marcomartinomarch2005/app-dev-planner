import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://blioznsfawdbhqaaugud.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJsaW96bnNmYXdkYmhxYWF1Z3VkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4ODk0NjIsImV4cCI6MjA5MzQ2NTQ2Mn0.JI59rOcXKqcj0EVJBwqdleomFPgczAh_QlVY6DVdvEc'
)

const PROJECT_ID = '62b65699-5079-41a2-a294-d17145dc52b1'

const answers = [
  // Section 1 - Product Foundation
  { section: 'product_foundation', question_key: 'app_name', question_text: 'Apa nama aplikasi?', answer: 'YTLive Control Panel' },
  { section: 'product_foundation', question_key: 'app_type', question_text: 'Apa jenis aplikasi yang ingin dibuat?', answer: 'Web App / Dashboard Tool' },
  { section: 'product_foundation', question_key: 'main_goal', question_text: 'Apa tujuan utama aplikasi?', answer: 'Memudahkan creator dan agency untuk mengelola, menjadwalkan, dan mengontrol konten live streaming YouTube secara terpusat dari banyak channel sekaligus dalam satu dashboard.' },
  { section: 'product_foundation', question_key: 'main_output', question_text: 'Apa output utama dari aplikasi?', answer: 'Live stream yang berjalan sesuai jadwal di berbagai channel YouTube, dengan konten yang sudah dikonfigurasi, dipantau, dan dikontrol dari satu tempat.' },
  { section: 'product_foundation', question_key: 'reason', question_text: 'Apa alasan aplikasi ini perlu dibuat?', answer: 'Mengelola banyak channel YouTube secara manual sangat tidak efisien. Tidak ada tool terpusat yang bisa mengatur jadwal live, mengontrol konten, dan memantau status semua channel sekaligus tanpa harus pindah-pindah akun.' },

  // Section 2 - Target User
  { section: 'target_user', question_key: 'main_user', question_text: 'Siapa pengguna utama aplikasi?', answer: 'YouTube creator dengan banyak channel, agency konten digital, broadcaster, streamer profesional, dan tim media yang mengelola beberapa akun YouTube sekaligus.' },
  { section: 'target_user', question_key: 'biggest_problem', question_text: 'Apa masalah terbesar mereka?', answer: 'Harus login ke setiap akun satu per satu, tidak bisa menjadwalkan live di banyak channel bersamaan, tidak ada monitoring terpusat untuk memantau status semua stream secara real-time.' },
  { section: 'target_user', question_key: 'when_use', question_text: 'Kapan mereka akan menggunakan aplikasi ini?', answer: 'Sebelum live (setup dan scheduling), selama live berlangsung (monitoring dan kontrol), dan sesudah live (review performa dan riwayat stream).' },
  { section: 'target_user', question_key: 'user_type', question_text: 'Apakah pengguna individu, bisnis, tim, atau organisasi?', answer: 'Campuran — dari creator individu dengan beberapa channel, hingga agency dan tim produksi konten yang mengelola puluhan channel klien.' },

  // Section 3 - Problem & Solution
  { section: 'problem_solution', question_key: 'problem', question_text: 'Masalah apa yang ingin diselesaikan?', answer: 'Tidak ada cara efisien untuk mengontrol dan menjadwalkan live streaming di banyak channel YouTube secara bersamaan. Setiap channel harus dikelola secara manual dan terpisah, menghabiskan banyak waktu dan rentan error.' },
  { section: 'problem_solution', question_key: 'solution', question_text: 'Bagaimana cara aplikasi menyelesaikan masalah tersebut?', answer: 'Menyediakan dashboard terpusat yang terhubung ke banyak akun YouTube via OAuth. User bisa membuat, menjadwalkan, dan memulai live stream dari satu tempat untuk semua channel, lengkap dengan kontrol konten dan monitoring status real-time.' },
  { section: 'problem_solution', question_key: 'manual_process', question_text: 'Apa proses yang saat ini dilakukan user secara manual?', answer: 'Login ke setiap akun YouTube satu per satu, membuat live event secara manual di YouTube Studio, menyalin stream key ke OBS/software streaming, memantau komentar dan status tiap channel di tab browser terpisah.' },
  { section: 'problem_solution', question_key: 'automation', question_text: 'Bagian mana yang ingin dibuat lebih cepat, rapi, atau otomatis?', answer: 'Penjadwalan live di banyak channel sekaligus, pembuatan live event otomatis via YouTube API, monitoring status semua stream dalam satu layar, dan notifikasi jika ada stream yang bermasalah.' },

  // Section 4 - MVP Scope
  { section: 'mvp_scope', question_key: 'must_have', question_text: 'Apa fitur paling wajib?', answer: '1. Koneksi ke banyak akun YouTube via OAuth\n2. Buat dan jadwalkan live event per channel\n3. Dashboard monitoring status semua stream\n4. Kontrol dasar: start, stop, update title/description\n5. Kalender jadwal stream' },
  { section: 'mvp_scope', question_key: 'can_wait', question_text: 'Apa fitur yang bisa ditunda?', answer: 'Analitik performa stream, moderasi komentar otomatis, template konten, integrasi OBS langsung, notifikasi Telegram/email, multi-user/tim dengan role, laporan bulanan.' },
  { section: 'mvp_scope', question_key: 'minimum_result', question_text: 'Apa hasil minimum yang harus diberikan aplikasi agar berguna?', answer: 'User bisa menghubungkan minimal 2 channel YouTube, membuat jadwal live di kedua channel dari satu dashboard, dan memantau status streaming semua channel di satu layar.' },
  { section: 'mvp_scope', question_key: 'not_in_v1', question_text: 'Apa fitur yang tidak boleh masuk ke versi pertama?', answer: 'Pembayaran/subscription, integrasi platform lain (Twitch, TikTok), AI content generator, manajemen tim dengan permission granular, white-label.' },

  // Section 5 - User Flow
  { section: 'user_flow', question_key: 'first_step', question_text: 'Apa langkah pertama user saat membuka aplikasi?', answer: 'Login ke aplikasi, lalu menghubungkan akun-akun YouTube mereka via Google OAuth.' },
  { section: 'user_flow', question_key: 'main_action', question_text: 'Apa tindakan utama yang dilakukan user?', answer: 'Membuat jadwal live baru — pilih channel, atur judul/deskripsi/thumbnail, tentukan waktu, lalu simpan. Sistem otomatis membuat live event di YouTube pada waktu yang ditentukan.' },
  { section: 'user_flow', question_key: 'final_output', question_text: 'Apa output akhir yang ingin didapatkan user?', answer: 'Semua channel live sesuai jadwal dengan konten yang benar, terpantau dari satu dashboard tanpa perlu membuka YouTube Studio masing-masing.' },
  { section: 'user_flow', question_key: 'flow', question_text: 'Apa alur dari input sampai output?', answer: 'Login → Hubungkan channel YouTube → Dashboard (lihat semua channel) → Buat jadwal live baru → Atur detail konten → Simpan jadwal → Sistem buat live event di YouTube otomatis → Monitor status stream dari dashboard → Stream selesai → Lihat riwayat' },

  // Section 6 - Data Requirements
  { section: 'data_requirements', question_key: 'data_needed', question_text: 'Data apa yang perlu disimpan?', answer: 'Akun user, daftar channel YouTube yang terhubung (beserta OAuth token), jadwal live stream (judul, deskripsi, waktu, channel tujuan), riwayat stream, status stream real-time.' },
  { section: 'data_requirements', question_key: 'is_private', question_text: 'Apakah data milik user bersifat privat?', answer: 'Ya, sangat privat. OAuth token channel YouTube adalah data sensitif yang tidak boleh diakses oleh user lain. Setiap user hanya boleh melihat channel dan jadwal miliknya sendiri.' },
  { section: 'data_requirements', question_key: 'editable', question_text: 'Apakah data perlu diedit?', answer: 'Ya — jadwal live yang belum dimulai harus bisa diedit (judul, deskripsi, waktu). Channel yang terhubung bisa di-disconnect dan reconnect.' },
  { section: 'data_requirements', question_key: 'deletable', question_text: 'Apakah data perlu dihapus?', answer: 'Ya — jadwal yang dibatalkan perlu dihapus, channel bisa di-disconnect. Riwayat stream sebaiknya disimpan minimal 90 hari.' },
  { section: 'data_requirements', question_key: 'versioning', question_text: 'Apakah data perlu versi atau riwayat?', answer: 'Riwayat stream perlu disimpan untuk referensi. Perubahan jadwal tidak perlu full versioning di MVP.' },

  // Section 7 - Auth
  { section: 'auth', question_key: 'need_login', question_text: 'Apakah aplikasi membutuhkan login?', answer: 'Ya, wajib. Aplikasi mengelola akun YouTube dan jadwal live yang bersifat personal dan sensitif.' },
  { section: 'auth', question_key: 'user_roles', question_text: 'Apakah ada role user?', answer: 'Untuk MVP cukup satu role (user biasa). Role admin dan team member ditambahkan di versi berikutnya.' },
  { section: 'auth', question_key: 'admin', question_text: 'Apakah ada admin?', answer: 'Ada super admin internal untuk pengelolaan platform, tapi tidak terekspos ke user biasa di MVP.' },
  { section: 'auth', question_key: 'own_data', question_text: 'Apakah user hanya boleh melihat datanya sendiri?', answer: 'Ya, mutlak. User hanya bisa mengakses channel dan jadwal yang ia tambahkan sendiri.' },
  { section: 'auth', question_key: 'premium', question_text: 'Apakah ada fitur premium?', answer: 'Rencana ada — free tier dibatasi jumlah channel, premium bisa connect unlimited channel. Tapi billing tidak masuk MVP.' },

  // Section 8 - API & Integration
  { section: 'api_integration', question_key: 'need_api', question_text: 'Apakah aplikasi membutuhkan API?', answer: 'Ya, sangat bergantung pada YouTube Data API v3 dan YouTube Live Streaming API untuk membuat, mengatur, dan memantau live event.' },
  { section: 'api_integration', question_key: 'need_ai', question_text: 'Apakah perlu integrasi AI?', answer: 'Belum di MVP. Ke depan bisa untuk generate judul/deskripsi otomatis dan deteksi konten bermasalah.' },
  { section: 'api_integration', question_key: 'need_payment', question_text: 'Apakah perlu integrasi pembayaran?', answer: 'Belum di MVP. Ditambahkan saat fitur premium diluncurkan.' },
  { section: 'api_integration', question_key: 'need_email', question_text: 'Apakah perlu integrasi email?', answer: 'Ya, untuk notifikasi stream dimulai, stream error, dan konfirmasi akun. Bisa pakai Resend atau SendGrid.' },
  { section: 'api_integration', question_key: 'need_storage', question_text: 'Apakah perlu integrasi storage file?', answer: 'Ya, untuk upload thumbnail custom per jadwal live stream.' },

  // Section 9 - Security
  { section: 'security', question_key: 'sensitive_data', question_text: 'Data apa yang sensitif?', answer: 'OAuth access token dan refresh token YouTube — ini yang paling kritis. Harus dienkripsi saat disimpan di database.' },
  { section: 'security', question_key: 'access_control', question_text: 'Bagaimana membatasi akses data?', answer: 'Row Level Security di Supabase — setiap query otomatis difilter berdasarkan user_id. OAuth token tidak pernah dikirim ke frontend.' },
  { section: 'security', question_key: 'rate_limit', question_text: 'Apakah perlu rate limiting?', answer: 'Ya, terutama untuk endpoint yang memanggil YouTube API agar tidak melebihi quota harian Google.' },
  { section: 'security', question_key: 'validation', question_text: 'Apakah perlu validasi input?', answer: 'Ya — validasi judul (maks 100 karakter), waktu jadwal (tidak boleh di masa lalu), format thumbnail, dan channel ID.' },
  { section: 'security', question_key: 'file_upload', question_text: 'Apakah ada file upload?', answer: 'Ya, upload thumbnail. Perlu validasi tipe file (JPG/PNG), ukuran maks 2MB, dan scan basic untuk keamanan.' },
  { section: 'security', question_key: 'audit_log', question_text: 'Apakah perlu audit log?', answer: 'Di MVP cukup log aksi penting: channel connect/disconnect, jadwal dibuat/diedit/dihapus, stream dimulai/dihentikan.' },

  // Section 10 - Testing
  { section: 'testing', question_key: 'must_test', question_text: 'Fitur apa yang wajib dites?', answer: 'Koneksi OAuth YouTube, pembuatan jadwal live, trigger start/stop stream via API, isolasi data antar user, dan tampilan dashboard di mobile.' },
  { section: 'testing', question_key: 'error_scenarios', question_text: 'Apa skenario error yang perlu diuji?', answer: 'OAuth token expired, YouTube API quota habis, jadwal bentrok di channel yang sama, stream gagal dimulai, koneksi internet putus saat stream berlangsung.' },
  { section: 'testing', question_key: 'mobile_test', question_text: 'Apa bagian yang harus diuji di mobile?', answer: 'Dashboard monitoring (harus bisa dipantau dari HP), notifikasi status stream, dan tampilan kalender jadwal.' },
  { section: 'testing', question_key: 'risky_parts', question_text: 'Apa bagian yang rawan gagal?', answer: 'Integrasi YouTube API (quota dan rate limit), penjadwalan otomatis (cron job harus reliable), refresh OAuth token (jika expired saat stream berlangsung).' },

  // Section 11 - Deployment
  { section: 'deployment', question_key: 'deploy_where', question_text: 'Di mana aplikasi akan di-deploy?', answer: 'Frontend dan API di Vercel, database di Supabase, cron job untuk scheduler di Vercel Cron atau Railway.' },
  { section: 'deployment', question_key: 'staging', question_text: 'Apakah perlu staging dan production?', answer: 'Ya. Staging untuk test integrasi YouTube API tanpa takut mempengaruhi channel production. Supabase punya fitur branch untuk ini.' },
  { section: 'deployment', question_key: 'domain', question_text: 'Apakah perlu domain?', answer: 'Ya, domain custom diperlukan karena Google OAuth membutuhkan redirect URI yang terdaftar — tidak bisa pakai domain Vercel default untuk production.' },
  { section: 'deployment', question_key: 'backup', question_text: 'Apakah perlu backup?', answer: 'Ya. Supabase punya auto backup harian di free tier. Data OAuth token dan jadwal stream adalah data kritis yang wajib di-backup.' },
  { section: 'deployment', question_key: 'rollback', question_text: 'Apakah perlu rollback plan?', answer: 'Ya. Vercel otomatis menyimpan deployment history sehingga rollback ke versi sebelumnya bisa dilakukan dalam hitungan detik.' },

  // Section 12 - Maintenance
  { section: 'maintenance', question_key: 'monitor', question_text: 'Apa yang perlu dimonitor setelah aplikasi live?', answer: 'Status cron job penjadwalan, YouTube API quota usage harian, error rate OAuth token refresh, uptime aplikasi, dan jumlah stream yang berhasil vs gagal.' },
  { section: 'maintenance', question_key: 'error_handling', question_text: 'Bagaimana menangani error?', answer: 'Error YouTube API dicatat di log dan user dinotifikasi via dashboard. Token expired otomatis di-refresh menggunakan refresh token. Jika gagal, user diminta reconnect channel.' },
  { section: 'maintenance', question_key: 'update', question_text: 'Bagaimana melakukan update?', answer: 'Deploy via Vercel dari GitHub — push ke main branch otomatis trigger deployment. Untuk perubahan database, gunakan Supabase migration.' },
  { section: 'maintenance', question_key: 'backup_data', question_text: 'Bagaimana backup data dilakukan?', answer: 'Supabase auto backup harian. Untuk OAuth token, enkripsi tambahan diterapkan sebelum disimpan. Export manual bisa dilakukan dari Supabase dashboard.' },
]

const upserts = answers.map(a => ({
  project_id: PROJECT_ID,
  ...a,
}))

const { error } = await supabase.from('brainstorming_answers').upsert(upserts, {
  onConflict: 'project_id,section,question_key',
})

if (error) {
  console.error('Error:', error.message)
} else {
  console.log(`✓ ${upserts.length} jawaban berhasil disimpan`)
}
