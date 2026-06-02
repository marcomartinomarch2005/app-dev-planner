'use client'

import { saveAs } from 'file-saver'
import { useState } from 'react'

interface ParsedSection {
  key: string
  title: string
  items: { label: string; value: string }[]
  plain: string[]
}

function parseMarkdown(content: string): { h1: string; subtitle: string; sections: ParsedSection[] } {
  const lines = content.split('\n')
  const sections: ParsedSection[] = []
  let current: ParsedSection | null = null
  let h1 = ''
  let subtitle = ''
  let sectionIndex = 0

  for (const line of lines) {
    if (line.startsWith('# ')) { h1 = line.slice(2); continue }
    if (line.startsWith('**Jenis Aplikasi:**')) { subtitle = line.replace('**Jenis Aplikasi:**', '').trim(); continue }
    if (line.startsWith('## ')) {
      if (current) sections.push(current)
      const title = line.slice(3).replace(/^\d+\.\s*/, '')
      current = { key: `section_${sectionIndex++}`, title, items: [], plain: [] }
      continue
    }
    if (!current) continue
    if (line.startsWith('---') || line.trim() === '') continue
    const bold = line.match(/^\*\*(.+?)\*\*[:\s]*(.+)$/)
    if (bold) {
      current.items.push({ label: bold[1].replace(/:$/, ''), value: bold[2] })
    } else if (!line.startsWith('*')) {
      current.plain.push(line)
    }
  }
  if (current) sections.push(current)
  return { h1, subtitle, sections }
}

function getVal(sections: ParsedSection[], sectionTitle: string, labelContains: string): string {
  const sec = sections.find(s => s.title.toLowerCase().includes(sectionTitle.toLowerCase()))
  if (!sec) return ''
  if (labelContains === '') return sec.plain.join(' ') || sec.items[0]?.value || ''
  const item = sec.items.find(i => i.label.toLowerCase().includes(labelContains.toLowerCase()))
  return item?.value || ''
}

function generateTechStackMermaid(sections: ParsedSection[]): string {
  const getSec = (title: string) => {
    const sec = sections.find(s => s.title.toLowerCase().includes(title.toLowerCase()))
    const all = [...(sec?.plain || []), ...(sec?.items.map(i => `${i.label} ${i.value}`) || [])].join(' ').toLowerCase()
    return all
  }

  const api = getSec('api')
  const deploy = getSec('deployment')
  const auth = getSec('auth')
  const security = getSec('security')

  // Detect hosting
  const frontend = deploy.includes('vercel') ? 'Vercel' : deploy.includes('railway') ? 'Railway' : 'Hosting'
  const db = deploy.includes('supabase') ? 'Supabase' : deploy.includes('firebase') ? 'Firebase' : deploy.includes('railway') ? 'Railway DB' : 'Database'
  const cron = deploy.includes('cron') || deploy.includes('scheduler') ? true : false

  // Detect auth method
  const authMethod = auth.includes('oauth') ? 'OAuth / SSO' : auth.includes('google') ? 'Google OAuth' : auth.includes('email') ? 'Email & Password' : 'Auth'
  const needsAuth = auth.includes('login') || auth.includes('perlu')

  // Detect external APIs
  const externalNodes: string[] = []
  const externalEdges: string[] = []

  if (api.includes('youtube')) {
    externalNodes.push('    YT["📺 YouTube\nData API v3"]')
    externalNodes.push('    YTL["🔴 YouTube\nLive Streaming API"]')
    externalEdges.push('    APP --> YT')
    externalEdges.push('    APP --> YTL')
    if (cron) externalEdges.push('    CRON --> YTL')
  }
  if (api.includes('ai') || api.includes('openai') || api.includes('claude') || api.includes('gpt')) {
    externalNodes.push('    AI["🤖 AI API\n(LLM)"]')
    externalEdges.push('    APP --> AI')
  }
  if (api.includes('email') || api.includes('smtp') || api.includes('sendgrid') || api.includes('resend')) {
    externalNodes.push('    EMAIL["📧 Email\nService"]')
    externalEdges.push('    APP --> EMAIL')
  }
  if (api.includes('storage') || api.includes('thumbnail') || api.includes('file') || api.includes('gambar')) {
    externalNodes.push('    STORE["🗂 Storage\n(Files/Images)"]')
    externalEdges.push('    APP --> STORE')
  }
  if (api.includes('payment') || api.includes('stripe') || api.includes('midtrans') || api.includes('bayar')) {
    externalNodes.push('    PAY["💳 Payment\nGateway"]')
    externalEdges.push('    APP --> PAY')
  }
  if (api.includes('whatsapp') || api.includes('telegram') || api.includes('notif')) {
    externalNodes.push('    NOTIF["🔔 Notification\nService"]')
    externalEdges.push('    APP --> NOTIF')
  }

  const hasRLS = security.includes('rls') || security.includes('row level') || db === 'Supabase'
  const cronBlock = cron ? `
    subgraph SCHED["⏱ Scheduler"]
        CRON["Cron Job"]
    end` : ''

  const authBlock = needsAuth ? `
    subgraph AUTH_SVC["🔐 Auth"]
        AUTHSVC["${authMethod}"]
    end
    APP --> AUTHSVC
    USER --> AUTHSVC` : ''

  const externalBlock = externalNodes.length > 0 ? `
    subgraph EXT["🌐 External APIs"]
${externalNodes.join('\n')}
    end` : ''

  return `flowchart TB
    subgraph CLIENT["👤 Client"]
        USER([User])
        BROWSER[Browser]
    end

    subgraph FE["⚡ Frontend · ${frontend}"]
        APP["Next.js App\n(App Router)"]
        MW["Middleware\n(Auth Guard)"]
    end

    subgraph BE["🗄 Backend · ${db}"]
        DB[("${db}\n(Database)")]
        ${hasRLS ? 'RLS["Row Level\nSecurity"]' : ''}
    end
${authBlock}
${externalBlock}
${cronBlock}

    USER --> BROWSER
    BROWSER --> MW
    MW --> APP
    APP --> DB
    ${hasRLS ? 'DB --> RLS' : ''}
    ${externalEdges.join('\n    ')}

    style APP fill:#3b82f6,color:#fff,stroke:none
    style DB fill:#8b5cf6,color:#fff,stroke:none
    style MW fill:#0f172a,color:#fff,stroke:none`
}

function generateUserFlowMermaid(flowText: string): string {
  const steps = flowText.split(/→/).map(s => s.trim()).filter(Boolean)
  if (steps.length < 2) return ''
  const nodeId = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 20)
  const nodes = steps.map((s, i) => {
    const id = `N${i}_${nodeId(s)}`
    if (i === 0) return `    ${id}([${s}])`
    if (i === steps.length - 1) return `    ${id}([${s}])`
    return `    ${id}[${s}]`
  })
  const edges = steps.map((s, i) => {
    if (i === steps.length - 1) return ''
    const fromId = `N${i}_${nodeId(s)}`
    const toId = `N${i + 1}_${nodeId(steps[i + 1])}`
    return `    ${fromId} --> ${toId}`
  }).filter(Boolean)

  const firstId = `N0_${nodeId(steps[0])}`
  const lastId = `N${steps.length - 1}_${nodeId(steps[steps.length - 1])}`

  return `flowchart LR
${nodes.join('\n')}
${edges.join('\n')}
    style ${firstId} fill:#3b82f6,color:#fff,stroke:none
    style ${lastId} fill:#22c55e,color:#fff,stroke:none`
}

function generateProblemSolutionMermaid(problem: string, solution: string, manual: string, auto: string): string {
  const p = problem.slice(0, 60).replace(/"/g, "'")
  const s = solution.slice(0, 60).replace(/"/g, "'")
  const m = manual.slice(0, 50).replace(/"/g, "'")
  const a = auto.slice(0, 50).replace(/"/g, "'")
  return `flowchart TD
    A["😣 Masalah\\n${p}..."] --> B["⚙️ Proses Manual\\n${m}..."]
    B --> C["💡 Solusi\\n${s}..."]
    C --> D["🚀 Yang Diotomasi\\n${a}..."]
    style A fill:#fee2e2,stroke:#fca5a5,color:#7f1d1d
    style B fill:#fef3c7,stroke:#fcd34d,color:#78350f
    style C fill:#dbeafe,stroke:#93c5fd,color:#1e3a8a
    style D fill:#dcfce7,stroke:#86efac,color:#14532d`
}

function flowStepsHTML(flowText: string): string {
  const steps = flowText.split(/→|\n|→/).map(s => s.trim()).filter(Boolean)
  if (steps.length < 2) return `<p class="plain">${flowText}</p>`
  return `<div class="flow-steps">${steps.map((s, i) => `
    <div class="flow-step-wrap">
      <div class="flow-step">${s}</div>
      ${i < steps.length - 1 ? '<div class="flow-arrow">→</div>' : ''}
    </div>`).join('')}</div>`
}

function mvpHTML(mustHave: string, canWait: string): string {
  const mustList = mustHave.split(/\n|\d+\./).map(s => s.trim()).filter(Boolean)
  const waitList = canWait.split(/\n|,/).map(s => s.trim()).filter(Boolean)
  return `<div class="mvp-grid">
    <div class="mvp-col mvp-must">
      <div class="mvp-col-title">✓ Wajib di MVP</div>
      ${mustList.map(s => `<div class="mvp-item">${s}</div>`).join('')}
    </div>
    <div class="mvp-col mvp-wait">
      <div class="mvp-col-title">⏳ Ditunda</div>
      ${waitList.map(s => `<div class="mvp-item">${s}</div>`).join('')}
    </div>
  </div>`
}

function generateHTML(content: string): string {
  const { h1, subtitle, sections } = parseMarkdown(content)

  const sectionColors = [
    '#3b82f6','#8b5cf6','#06b6d4','#10b981','#f59e0b',
    '#ef4444','#6366f1','#ec4899','#14b8a6','#f97316',
    '#84cc16','#a855f7','#0ea5e9','#22c55e','#eab308','#d946ef','#64748b','#dc2626',
  ]

  // User Flow: teks alur ada di plain[] karena "**Alur Lengkap:**" tidak punya value di baris yang sama
  const userFlowSec = sections.find(s => s.title.toLowerCase().includes('user flow'))
  const flowText = userFlowSec?.plain.join(' ') || ''

  // MVP
  const mustHave = getVal(sections, 'MVP', 'Wajib')
  const canWait = getVal(sections, 'MVP', 'Ditunda')

  // Executive summary
  const execSummary = sections.find(s => s.title.toLowerCase().includes('executive'))?.plain.join(' ')
    || getVal(sections, 'Product Overview', 'Tujuan')

  // Problem & Solution: problem ada di plain[], solution juga di plain[]
  const problemSec = sections.find(s => s.title.toLowerCase().includes('problem statement'))
  const solutionSec = sections.find(s => s.title.toLowerCase().includes('proposed solution') || s.title.toLowerCase().includes('problem & solution') || s.title.toLowerCase().includes('problem'))
  const problem = problemSec?.plain.join(' ') || ''
  const solution = solutionSec?.plain.join(' ') || ''
  const manual = getVal(sections, 'Proposed Solution', 'Manual') || getVal(sections, 'Problem', 'Manual')
  const auto = getVal(sections, 'Proposed Solution', 'Diotomasi') || getVal(sections, 'Problem', 'Diotomasi')

  const userFlowMermaid = flowText ? generateUserFlowMermaid(flowText) : ''
  const problemMermaid = (problem || solution) ? generateProblemSolutionMermaid(problem, solution, manual, auto) : ''
  const techStackMermaid = generateTechStackMermaid(sections)
  const planningDiagramsHTML = [
    problemMermaid ? `
<div class="divider"><h2>Problem and Solution Flow</h2></div>
<div class="diagram-box">
<div class="mermaid">${problemMermaid}</div>
</div>` : '',
    userFlowMermaid ? `
<div class="divider"><h2>User Flow Diagram</h2></div>
<div class="diagram-box">
<div class="mermaid">${userFlowMermaid}</div>
</div>` : '',
  ].join('')

  const sectionsHTML = sections.map((sec, i) => {
    const color = sectionColors[i % sectionColors.length]
    const isMVP = sec.title.toLowerCase().includes('mvp')
    const isFlow = sec.title.toLowerCase().includes('flow')

    let bodyHTML = ''
    if (isMVP && mustHave && canWait) {
      bodyHTML = mvpHTML(mustHave, canWait)
    } else if (isFlow && flowText) {
      bodyHTML = flowStepsHTML(flowText) +
        sec.items.filter(it => !it.label.toLowerCase().includes('alur')).map(it =>
          `<div class="item"><div class="item-label">${it.label}</div><div class="item-value">${it.value}</div></div>`
        ).join('')
    } else {
      bodyHTML = sec.plain.map(p => `<p class="plain">${p}</p>`).join('') +
        sec.items.map(it =>
          `<div class="item"><div class="item-label">${it.label}</div><div class="item-value">${it.value.replace(/\n/g, '<br>')}</div></div>`
        ).join('')
    }

    return `
    <div class="card" style="--c:${color}">
      <div class="card-header">
        <span class="card-num" style="background:${color}">${i + 1}</span>
        <h3>${sec.title}</h3>
      </div>
      <div class="card-body">${bodyHTML}</div>
    </div>`
  }).join('')

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${h1} — Technical Blueprint</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f1f5f9;color:#1e293b;padding:32px 24px}

.header{background:linear-gradient(135deg,#0f172a,#1e3a5f);color:white;border-radius:16px;padding:36px 40px;margin-bottom:28px}
.header h1{font-size:28px;font-weight:700;margin-bottom:6px;line-height:1.3}
.header .sub{color:rgba(255,255,255,0.45);font-size:13px;margin-bottom:14px}
.badges{display:flex;gap:10px;flex-wrap:wrap}
.badge{background:rgba(255,255,255,0.12);border-radius:20px;padding:4px 14px;font-size:12px;font-weight:500}
.header .date{font-size:11px;color:rgba(255,255,255,0.3);margin-top:16px}

.summary-box{background:white;border-radius:12px;border-left:4px solid #3b82f6;padding:20px 24px;margin-bottom:24px;font-size:14px;color:#334155;line-height:1.7}
.summary-box .summary-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#3b82f6;margin-bottom:8px}

.divider{margin:28px 0 16px;display:flex;align-items:center;gap:12px}
.divider h2{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#64748b;white-space:nowrap}
.divider::after{content:'';flex:1;height:1px;background:#e2e8f0}

.grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}

.card{background:white;border-radius:12px;border:1px solid #e2e8f0;overflow:hidden;border-top:3px solid var(--c,#3b82f6)}
.card-header{display:flex;align-items:center;gap:10px;padding:12px 18px;background:#f8fafc;border-bottom:1px solid #f1f5f9}
.card-num{color:white;font-size:11px;font-weight:700;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.card h3{font-size:13px;font-weight:600;color:#1e293b}
.card-body{padding:16px 18px}

.item{margin-bottom:10px}
.item:last-child{margin-bottom:0}
.item-label{font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px}
.item-value{font-size:13px;color:#334155;line-height:1.5}
.plain{font-size:13px;color:#334155;line-height:1.6;margin-bottom:6px}

.flow-steps{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-bottom:12px}
.flow-step-wrap{display:flex;align-items:center;gap:4px}
.flow-step{background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:500;color:#1d4ed8;white-space:nowrap}
.flow-arrow{color:#94a3b8;font-size:14px;flex-shrink:0}

.mvp-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mvp-col{border-radius:8px;padding:12px}
.mvp-must{background:#f0fdf4}
.mvp-wait{background:#fff7ed}
.mvp-col-title{font-size:11px;font-weight:700;margin-bottom:8px}
.mvp-must .mvp-col-title{color:#15803d}
.mvp-wait .mvp-col-title{color:#c2410c}
.mvp-item{font-size:12px;color:#475569;padding:3px 0;border-bottom:1px solid rgba(0,0,0,0.05)}
.mvp-item:last-child{border-bottom:none}

.diagram-box{background:white;border:1px solid #e2e8f0;border-radius:12px;padding:32px;margin-top:4px;display:flex;justify-content:center;overflow:auto;min-height:400px;align-items:center}
.diagram-box .mermaid{width:100%;max-width:1200px}
.diagram-box svg{width:100% !important;height:auto !important;min-height:350px}
.footer{text-align:center;margin-top:36px;padding-bottom:24px;font-size:11px;color:#94a3b8}

@media print{
  body{background:white;padding:16px}
  .header{border-radius:8px}
}
</style>
<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"><\/script>
</head>
<body>

<div class="header">
  <h1>${h1}</h1>
  <div class="sub">Technical Blueprint & Planning Document</div>
  <div class="badges">
    ${subtitle ? `<span class="badge">${subtitle}</span>` : ''}
    <span class="badge">Technical Blueprint</span>
    <span class="badge">${sections.length} Seksi</span>
  </div>
  <div class="date">Dibuat oleh App Planning & Technical Guidance Builder • ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
</div>

${execSummary ? `
<div class="summary-box">
  <div class="summary-label">Executive Summary</div>
  ${execSummary}
</div>` : ''}

<div class="divider"><h2>Dokumen Perencanaan Teknis</h2></div>
<div class="grid-2">${sectionsHTML}</div>

${planningDiagramsHTML}

<div class="divider"><h2>Tech Stack Interaction Diagram</h2></div>
<div class="diagram-box">
<div class="mermaid">${techStackMermaid}</div>
</div>


<div class="footer">App Planning & Technical Guidance Builder — Seluruh konten dokumen ini berasal dari hasil sesi brainstorming</div>

<script>mermaid.initialize({startOnLoad:true,theme:'neutral',flowchart:{useMaxWidth:false,htmlLabels:true,curve:'basis'},fontSize:16})<\/script>
</body>
</html>`
}

export default function ExportButtons({ content, projectName }: { content: string; projectName: string }) {
  const [loadingHtml, setLoadingHtml] = useState(false)
  const [loadingMd, setLoadingMd] = useState(false)

  function exportHTML() {
    setLoadingHtml(true)
    const html = generateHTML(content)
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    saveAs(blob, `${projectName.replace(/\s+/g, '_')}_Blueprint.html`)
    setLoadingHtml(false)
  }

  function exportMarkdown() {
    setLoadingMd(true)
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
    saveAs(blob, `${projectName.replace(/\s+/g, '_')}_Blueprint.md`)
    setLoadingMd(false)
  }

  return (
    <div className="space-y-4">
      <button
        onClick={exportHTML}
        disabled={loadingHtml}
        className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-sm transition disabled:opacity-50"
      >
        <div className="text-left">
          <p className="font-semibold text-gray-900">Export ke HTML Visual</p>
          <p className="text-sm text-gray-500 mt-1">Desain visual — semua konten dari hasil brainstorming, siap presentasi</p>
        </div>
        <span className="text-blue-600 font-medium text-sm ml-4 whitespace-nowrap">
          {loadingHtml ? 'Membuat...' : 'Download →'}
        </span>
      </button>

      <button
        onClick={exportMarkdown}
        disabled={loadingMd}
        className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-sm transition disabled:opacity-50"
      >
        <div className="text-left">
          <p className="font-semibold text-gray-900">Export ke Markdown (.md)</p>
          <p className="text-sm text-gray-500 mt-1">Format teks, bisa paste ke Notion atau GitHub</p>
        </div>
        <span className="text-blue-600 font-medium text-sm ml-4 whitespace-nowrap">
          {loadingMd ? 'Membuat...' : 'Download →'}
        </span>
      </button>

      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 opacity-60">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-700">Export ke PDF</p>
            <p className="text-sm text-gray-500 mt-1">Buka file HTML → Ctrl+P → Save as PDF</p>
          </div>
          <span className="text-gray-400 text-sm">Via browser print</span>
        </div>
      </div>
    </div>
  )
}
