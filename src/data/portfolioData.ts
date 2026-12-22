export interface PortfolioContact {
  label: string
  value: string
  href: string | null
}

export interface NodeProject {
  id: string
  code: string
  domain: 'network' | 'ai' | 'data' | 'field'
  domainLabel: string
  title: string
  plainSummary: string
  realImpact: string
  position3D: [number, number, number]
  accent: 'cyan' | 'amber'
  stack: string[]
  folder: string
  files: string[]
}

export interface StoryChapter {
  id: string
  stepLabel: string
  title: string
  subtitle: string
  cameraPosition: [number, number, number]
  globeSpeed: number
  highlightDomain: NodeProject['domain'] | 'all'
}

export const OWNER_PROFILE = {
  name: 'Muhammad Rio Rizqiansyah',
  headline: 'Mahasiswa Sistem Telekomunikasi, Network Engineer & AI Developer',
  introPlain:
    'Saya merancang sistem yang menjaga jaringan tetap terhubung, membantu AI mencari jawaban yang akurat, dan mengubah data mentah menjadi web yang mudah dipakai.',
  education: 'S1 Sistem Telekomunikasi (Angkatan 2023)',
  experienceSummary: [
    'Magang di Telkom Akses: membuat dashboard ONT/TIF dan otomasi validasi data tiang lapangan.',
    'Proyek & kolaborasi Diskominfo: pemantauan koneksi OPD via bot Telegram, web Laravel, dan analisis sentimen publik SmartIKP.',
  ],
  contacts: [
    { label: 'Email', value: '[EMAIL PLACEHOLDER]', href: null },
    { label: 'GitHub', value: 'github.com/rioart12', href: 'https://github.com/rioart12' },
    { label: 'LinkedIn', value: '[LINKEDIN PLACEHOLDER]', href: null },
  ] as PortfolioContact[],
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'universe',
    stepLabel: '01 / DUNIA JARINGAN',
    title: 'Menjaga Koneksi & Sinyal Tetap Hidup',
    subtitle:
      'Klik titik-titik cahaya di bola dunia 3D, atau mulai misi singkat untuk memulihkan node jaringan yang putus.',
    cameraPosition: [0, 0.35, 6.2],
    globeSpeed: 0.14,
    highlightDomain: 'all',
  },
  {
    id: 'network-field',
    stepLabel: '02 / TELEKOMUNIKASI & LAPANGAN',
    title: 'Dari Menara Sinyal ke Dashboard Operasional',
    subtitle:
      'Mengawasi router kantor, mendeteksi gangguan jaringan seluler 3GPP, hingga merapikan validasi tiang lapangan.',
    cameraPosition: [-2.1, 0.9, 5.4],
    globeSpeed: 0.22,
    highlightDomain: 'network',
  },
  {
    id: 'ai-research',
    stepLabel: '03 / AI & RISET TEKNIS',
    title: 'Membuat AI Lebih Jujur, Hemat Biaya & Terukur',
    subtitle:
      'Eksperimen sistem pencari dokumen (RAG), agen penguji keamanan kode otomatis, dan riset NLP lokal.',
    cameraPosition: [2.2, -0.4, 5.2],
    globeSpeed: 0.18,
    highlightDomain: 'ai',
  },
  {
    id: 'archive',
    stepLabel: '04 / RINGKASAN & KONTAK',
    title: 'Semua Karya dalam Satu Daftar Cepat',
    subtitle:
      'Butuh membaca profil dan daftar proyek tanpa animasi 3D? Seluruh rekam jejak tersedia rapi di bawah.',
    cameraPosition: [0, 1.4, 6.6],
    globeSpeed: 0.08,
    highlightDomain: 'data',
  },
]

export const NETWORK_NODES: NodeProject[] = [
  {
    id: 'ns-ran',
    code: 'NET-AI',
    domain: 'network',
    domainLabel: 'Jaringan Seluler',
    title: 'NS-RAN: Agen Optimasi Sinyal BTS',
    plainSummary:
      'Membantu mencari tahu menara sinyal (BTS) mana yang bermasalah dan menguji solusi perbaikannya secara aman sebelum diterapkan.',
    realImpact:
      'Menggabungkan penalaran LLM Qwen3.6 dengan perhitungan fisika radio 3GPP dan graf topologi pada simulator OpenGiuliaSLS.',
    position3D: [1.55, 0.95, 1.15],
    accent: 'cyan',
    stack: ['Python', 'Qwen3.6-35B-A3B', '3GPP Physics', 'LightGBM', 'OpenGiuliaSLS'],
    folder: 'challage',
    files: ['ns_ran/graph_localizer.py', 'ns_ran/physics_surrogate.py', 'ns_ran/orchestrator.py'],
  },
  {
    id: 'telegram-bot',
    code: 'NET-OPS',
    domain: 'network',
    domainLabel: 'Monitoring Otomatis',
    title: 'Bot Telegram & Analisis Jaringan OPD',
    plainSummary:
      'Bot otomatis yang langsung melapor ke Telegram saat koneksi internet kantor atau router MikroTik bermasalah.',
    realImpact:
      'Memantau latensi, firewall, dan SLA jaringan; analisis 117 catatan log menemukan 6 episode putus koneksi dalam 5,2 jam.',
    position3D: [-1.45, 1.05, 1.1],
    accent: 'cyan',
    stack: ['Python', 'Telegram Bot API', 'MikroTik RouterOS', 'Pandas'],
    folder: 'Diskominfotelegrambot / network',
    files: ['alert_manager.py', 'check_opd_connections.py', 'ambildatafirewall.py'],
  },
  {
    id: 'monitoring-domain',
    code: 'NET-WEB',
    domain: 'network',
    domainLabel: 'Pantau Server',
    title: 'Monitoring Domain & IP Gateway Lokal',
    plainSummary:
      'Web terpusat untuk mengecek apakah server, domain, dan gateway IP lokal sedang aktif atau mati.',
    realImpact:
      'Aplikasi Next.js dengan database SQL, impor data CSV otomatis, dan jadwal pengecekan berkala via node-cron.',
    position3D: [-1.7, -0.55, 1.2],
    accent: 'cyan',
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'SQL', 'node-cron'],
    folder: 'Monitoring Domain',
    files: ['import-csv.ts', 'monitoring_domain.sql', 'package.json'],
  },
  {
    id: 'telkom-field',
    code: 'FLD-01',
    domain: 'field',
    domainLabel: 'Sistem Lapangan',
    title: 'Dashboard Telkom Akses & Validasi Tiang',
    plainSummary:
      'Mempercepat pengecekan data tiang jaringan dan perangkat pelanggan (ONT) yang dikirim dari lapangan.',
    realImpact:
      'Mengubah file lapangan mentah menjadi tabel terstruktur lewat parser Python dan Google Apps Script lalu tampil di dashboard Vite.',
    position3D: [0.15, -1.55, 1.3],
    accent: 'cyan',
    stack: ['React', 'Vite', 'Python', 'SQLite', 'Google Apps Script'],
    folder: 'Magang Telkom / bot telkom',
    files: ['Dashboard TelkomAkses/backend/main.py', 'parse_validasi_tiang.py'],
  },
  {
    id: 'diskominfo-web',
    code: 'FLD-02',
    domain: 'field',
    domainLabel: 'Web Instansi',
    title: 'Aplikasi Web Fullstack Diskominfo',
    plainSummary:
      'Portal web operasional instansi dengan sistem login aman dan halaman antarmuka modern.',
    realImpact:
      'Dibangun di atas Laravel 12, Fortify, Inertia.js, dan React agar logika server PHP terhubung rapi dengan tampilan modern.',
    position3D: [-0.75, -1.35, -1.2],
    accent: 'cyan',
    stack: ['Laravel 12', 'PHP 8.2', 'Inertia.js', 'React', 'Wayfinder'],
    folder: 'diskominfo',
    files: ['composer.json', 'artisan', 'components.json'],
  },
  {
    id: 'adaptive-verif',
    code: 'AI-SEC',
    domain: 'ai',
    domainLabel: 'Keamanan Kode AI',
    title: 'Adaptive Verification Intelligence',
    plainSummary:
      'Membantu memilih alat pemeriksa keamanan kode yang paling hemat biaya tapi tetap jitu menemukan celah bug.',
    realImpact:
      'Memodelkan pemilihan verifikator (Semgrep, CodeQL, ESBMC, libFuzzer) sebagai bandit kontekstual LinUCB di bawah batas anggaran.',
    position3D: [1.65, -0.55, 1.1],
    accent: 'amber',
    stack: ['Python', 'LinUCB Bandit', 'Semgrep', 'CodeQL', 'ESBMC'],
    folder: 'Project parte 3',
    files: ['adaptive_verification_intelligence.ipynb', 'configs/experiment_config.json'],
  },
  {
    id: 'bams-rag',
    code: 'AI-RAG',
    domain: 'ai',
    domainLabel: 'Riset Pencarian AI',
    title: 'BAMS-RAG & Meta-Aware AI Coach',
    plainSummary:
      'Melatih AI agar selalu mengambil dokumen dan data terbaru sebelum menjawab, bukan mengarang bebas.',
    realImpact:
      'Eksperimen Agentic RAG pada HotpotQA (BM25 + Cross-Encoder) serta coaching RAG sadar-patch Qwen2.5-1.5B dengan audit halusinasi.',
    position3D: [1.25, 1.25, -1.05],
    accent: 'amber',
    stack: ['Python', 'BM25Okapi', 'Cross-Encoder', 'Qwen2.5 / Qwen3', 'XGBoost'],
    folder: 'llm rag / riset llm coaching ml',
    files: ['bams_rag/baselines/agentic_rag.py', 'example_xgboost_rag_pipeline.py'],
  },
  {
    id: 'formpilot-graphrag',
    code: 'AI-WEB',
    domain: 'ai',
    domainLabel: 'Agen Web & Jaringan',
    title: 'FormPilot & Graph-RAG Network',
    plainSummary:
      'Agen otomatis yang bisa mengisi formulir web yang rumit, serta AI pembaca konfigurasi Cisco/MikroTik.',
    realImpact:
      'FormPilot memakai eksplorasi DOM aman (Playwright + Amazon Bedrock); Graph-RAG memetakan topologi router untuk diagnosa gangguan.',
    position3D: [0.35, 1.65, -1.0],
    accent: 'amber',
    stack: ['Playwright', 'MCP', 'Amazon Bedrock', 'Graph-RAG', 'Cisco/MikroTik'],
    folder: 'hackathon parte 1 / llm project',
    files: ['hackathon parte 1/README.md', 'graph_rag_network_fault_diagnosis_kaggle_v4_2_1.ipynb'],
  },
  {
    id: 'smart-ikp',
    code: 'DAT-PUB',
    domain: 'data',
    domainLabel: 'Suara Publik',
    title: 'SmartIKP v2.0: Pantau Sentimen Warga',
    plainSummary:
      'Mengumpulkan komentar warga di media sosial untuk melihat apakah respon masyarakat terhadap layanan publik positif atau keluhan.',
    realImpact:
      'Dashboard React + Chart.js yang memproses data Twitter/X & Instagram dengan kamus Indonesia-Sunda, IndoBERT, dan LDA.',
    position3D: [-1.15, 0.25, -1.55],
    accent: 'amber',
    stack: ['React 19', 'Tailwind CSS', 'Playwright', 'IndoBERT', 'LDA'],
    folder: 'Project web ikp',
    files: ['src/pages/Dashboard.jsx', 'scraper/sentiment_lexicon.py', 'scraper/bert_sentiment.py'],
  },
  {
    id: 'bot-crypto-rsa',
    code: 'DAT-FIN',
    domain: 'data',
    domainLabel: 'Trading, Kripto & IoT',
    title: 'BotCrypto, RSA Vault & Simulasi Sinyal',
    plainSummary:
      'Robot penguji strategi trading EURUSD, brankas enkripsi RSA, dan simulasi trafik serta sensor perangkat keras.',
    realImpact:
      'Pipeline backtesting & eksekutor MT5, enkripsi RSA berbasis Python + SQLite, serta simulasi modulasi MATLAB & trafik telekomunikasi.',
    position3D: [0.1, 0.15, -1.85],
    accent: 'cyan',
    stack: ['Python', 'MetaTrader5', 'RSA', 'MATLAB', 'Arduino/Fritzing'],
    folder: 'BotCrypto / magang / rektraf / MATLAB',
    files: ['BotCrypto/main.py', 'magang/day2_rsa_crypto.py', 'rektraf/simulasi_trafik_telekomunikasi.py'],
  },
]
