import { motion } from 'framer-motion'
import {
  ArrowRight,
  BriefcaseBusiness,
  Camera,
  CheckCircle2,
  Clapperboard,
  Image,
  MessageCircle,
  PenTool,
  Send,
  Sparkles,
} from 'lucide-react'

const whatsappLink =
  'https://wa.me/628xxxxxxxxxx?text=Halo%20Dan%20Creative,%20saya%20ingin%20konsultasi%20jasa%20video%20sertifikasi%20dosen'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

const problems = [
  'Bingung mulai rekaman dari mana',
  'Tidak terbiasa berbicara di depan kamera',
  'Kualitas audio dan pencahayaan kurang maksimal',
  'Tidak punya waktu untuk editing',
  'Kesulitan membuat cover/thumbnail yang rapi',
  'Butuh bantuan upload dan finalisasi file',
]

const solutions = [
  {
    icon: Camera,
    title: 'Shooting Video',
    description:
      'Proses pengambilan video dengan arahan angle, pencahayaan, audio, dan framing yang rapi.',
  },
  {
    icon: Clapperboard,
    title: 'Editing Video',
    description:
      'Editing video agar lebih nyaman ditonton, termasuk cutting, audio clean-up, teks, lower third, dan penyesuaian visual.',
  },
  {
    icon: Image,
    title: 'Desain Cover / Thumbnail',
    description:
      'Pembuatan cover video profesional berisi nama dosen, program studi, bidang, dan identitas institusi.',
  },
  {
    icon: Send,
    title: 'Upload & Finalisasi',
    description:
      'Bantuan export video, kompres file jika diperlukan, dan pendampingan upload sesuai kebutuhan.',
  },
]

const portfolios = [
  {
    title: 'Video Sertifikasi Dosen 2025',
    subtitle: 'Bidang Pengajaran',
    client: 'Dosen STIKes Bogor Husada',
    note: 'Video berhasil digunakan dalam proses Serdos 2025.',
    gradient: 'from-[#FFF1B8] via-[#D9B45F] to-[#8A6728]',
    image: '/assets/serdos-2025.jpg',
    url: 'https://youtu.be/npw1DF1qaPI?si=KA6bR2iEawdhTvfh',
  },
  {
    title: 'Video Sertifikasi Dosen 2023',
    subtitle: 'Bidang Pengajaran',
    client: 'Dosen Universitas Bina Sarana Informatika',
    note: 'Pernah menangani kebutuhan video sertifikasi dosen pada tahun 2023.',
    gradient: 'from-[#F4D37C] via-[#C9963A] to-[#5D4420]',
    image: '/assets/serdos-2023.jpg',
    url: 'https://youtu.be/v9WnRZnUPoI?si=UIQYgvCgXn4SZtNE',
  },
]

const workflow = [
  'Konsultasi kebutuhan',
  'Persiapan konsep dan naskah singkat',
  'Shooting video',
  'Editing dan desain cover',
  'Revisi',
  'Export dan upload/finalisasi',
]

const packages = [
  {
    name: 'Paket Basic',
    description: 'Untuk dosen yang sudah punya rekaman sendiri.',
    features: [
      'Editing video',
      'Penyesuaian audio sederhana',
      'Tambahan teks/lower third',
      'Desain cover video',
      'Export final video',
      'Revisi 1x',
    ],
  },
  {
    name: 'Paket Standard',
    description: 'Untuk dosen yang butuh shooting dan editing.',
    featured: true,
    features: [
      'Shooting video',
      'Pengarahan saat rekaman',
      'Editing video',
      'Desain cover video',
      'Export final video',
      'Revisi 2x',
    ],
  },
  {
    name: 'Paket Complete',
    description: 'Untuk dosen yang ingin dibantu dari awal sampai siap upload.',
    features: [
      'Konsultasi konsep',
      'Shooting video',
      'Editing video',
      'Desain cover/thumbnail',
      'Export dan kompres file',
      'Pendampingan upload',
      'Revisi 2x',
    ],
  },
]

const reasons = [
  'Berpengalaman membuat video Serdos 2023 dan 2025',
  'Memahami kebutuhan visual dosen dan institusi pendidikan',
  'Proses lebih praktis dan terarah',
  'Hasil video rapi, formal, dan profesional',
  'Bisa bantu dari shooting sampai upload',
  'Komunikasi fleksibel dan mudah',
]

const faqs = [
  {
    question: 'Apakah bisa hanya editing saja?',
    answer: 'Bisa, jika dosen sudah memiliki rekaman video.',
  },
  {
    question: 'Apakah bisa dibantu dari shooting sampai upload?',
    answer:
      'Bisa, tersedia paket lengkap dari shooting, editing, cover, sampai pendampingan upload.',
  },
  {
    question: 'Apakah layanan ini menentukan hasil akhir Serdos?',
    answer:
      'Layanan ini membantu menyiapkan video agar lebih rapi dan profesional, namun hasil akhir proses sertifikasi tetap mengikuti penilaian dan ketentuan resmi.',
  },
  {
    question: 'Apakah bisa menyesuaikan identitas kampus?',
    answer: 'Bisa, desain cover dan elemen visual dapat menyesuaikan identitas institusi.',
  },
]

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <motion.div {...fadeUp} className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#D9B45F]">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">{title}</h2>
      {description && <p className="mt-5 leading-8 text-white/62">{description}</p>}
    </motion.div>
  )
}

function SerdosService() {
  return (
    <section id="sertifikasi-dosen" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(217,180,95,0.18),transparent_32%),radial-gradient(circle_at_88%_8%,rgba(164,122,45,0.16),transparent_28%)]" />
      <div className="section-shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D9B45F]/25 bg-[#D9B45F]/10 px-4 py-2 text-sm text-[#F4D37C]">
              <Sparkles size={16} className="text-[#D9B45F]" />
              Layanan Khusus Dosen
            </div>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-6xl">
              Jasa Pembuatan Video <span className="gradient-text">Sertifikasi Dosen</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
              Bantu dosen menyiapkan video sertifikasi dengan proses yang lebih praktis, rapi, dan
              profesional. Mulai dari shooting, editing, desain cover, hingga upload video.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFF1B8] via-[#D9B45F] to-[#A47A2D] px-6 py-3.5 text-sm font-semibold text-[#120F08] shadow-xl shadow-[#D9B45F]/20 transition hover:-translate-y-1 hover:shadow-[#D9B45F]/30"
              >
                Konsultasi Sekarang
                <MessageCircle size={18} />
              </a>
              <a
                href="#serdos-portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9B45F]/25 bg-[#D9B45F]/[0.07] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#D9B45F]/12 hover:text-[#F4D37C]"
              >
                Lihat Portofolio
                <ArrowRight size={18} />
              </a>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70">
              <CheckCircle2 size={16} className="text-[#D9B45F]" />
              Pernah menangani video Serdos 2023 & 2025
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="overflow-hidden rounded-2xl border border-[#D9B45F]/15 bg-[#14100A]">
              <div className="relative aspect-video">
                <img
                  src="/assets/serdos-2025.jpg"
                  alt="Thumbnail video sertifikasi dosen 2025"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0906]/74 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-[#D9B45F]/20 bg-black/35 p-4 backdrop-blur-xl">
                  <div>
                    <p className="text-xs text-white/60">Project Highlight</p>
                    <p className="mt-1 font-semibold">Video Serdos 2025</p>
                  </div>
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#D9B45F]/18 text-[#F4D37C]">
                    <Camera size={20} />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-sm text-white/50">Output</p>
                <p className="mt-2 font-semibold">Video rapi siap digunakan</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-sm text-white/50">Support</p>
                <p className="mt-2 font-semibold">Shooting sampai upload</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-24">
          <SectionHeading
            eyebrow="Problem"
            title="Tidak Semua Dosen Punya Waktu dan Peralatan untuk Produksi Video Sendiri"
            description="Proses video sertifikasi membutuhkan kesiapan teknis, visual, dan waktu produksi yang sering kali cukup menyita perhatian."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem, index) => (
              <motion.article
                key={problem}
                {...fadeUp}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition hover:-translate-y-1 hover:border-[#D9B45F]/35 hover:bg-[#D9B45F]/[0.07]"
              >
                <CheckCircle2 size={22} className="mb-4 text-[#D9B45F]" />
                <p className="leading-7 text-white/72">{problem}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading
            eyebrow="Solution"
            title="Solusi Lengkap dari Rekaman sampai Video Siap Upload"
            description="Layanan dibuat untuk membantu dosen menyiapkan video sertifikasi secara lebih rapi dan profesional."
            centered
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map((solution, index) => {
              const Icon = solution.icon

              return (
                <motion.article
                  key={solution.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.06, duration: 0.55 }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-1 hover:border-[#D9B45F]/35 hover:bg-[#D9B45F]/[0.07]"
                >
                  <div className="flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D9B45F]/22 to-[#8A6728]/20 text-[#F4D37C] transition group-hover:scale-105">
                    <Icon size={25} />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{solution.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">{solution.description}</p>
                </motion.article>
              )
            })}
          </div>
        </div>

        <div id="serdos-portfolio" className="mt-24 scroll-mt-28">
          <SectionHeading eyebrow="Portfolio" title="Portofolio Video Sertifikasi Dosen" centered />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {portfolios.map((item, index) => (
              <motion.article
                key={item.title}
                {...fadeUp}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] transition hover:-translate-y-1 hover:border-[#D9B45F]/35 hover:bg-[#D9B45F]/[0.06]"
              >
                <div className={`relative aspect-video bg-gradient-to-br ${item.gradient}`}>
                  {item.image && (
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_42%),linear-gradient(45deg,rgba(7,10,19,0.08),rgba(7,10,19,0.58))]" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/18 bg-black/20 p-4 backdrop-blur-xl">
                    <p className="text-sm text-white/72">Preview Project</p>
                    <p className="mt-1 font-semibold">{item.subtitle}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-[#D9B45F]">{item.subtitle}</p>
                  <p className="mt-4 text-sm text-white/52">{item.client}</p>
                  <p className="mt-3 leading-7 text-white/64">{item.note}</p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/[0.1]"
                  >
                    Lihat Detail Project
                    <ArrowRight size={17} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div id="serdos-workflow" className="mt-24 scroll-mt-28">
          <SectionHeading eyebrow="Workflow" title="Alur Pengerjaan" centered />
          <div className="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {workflow.map((step, index) => (
              <motion.article
                key={step}
                {...fadeUp}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                className="rounded-2xl border border-white/10 bg-[#120F08] p-5 transition hover:-translate-y-1 hover:border-[#D9B45F]/35"
              >
                <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#D9B45F]/10 text-[#F4D37C]">
                  <span className="text-lg font-semibold">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold">{step}</h3>
              </motion.article>
            ))}
          </div>
        </div>

        <div id="serdos-packages" className="mt-24 scroll-mt-28">
          <SectionHeading
            eyebrow="Packages"
            title="Paket Layanan"
            description="Pilih bentuk bantuan sesuai kondisi rekaman dan kebutuhan finalisasi video."
            centered
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((item, index) => (
              <motion.article
                key={item.name}
                {...fadeUp}
                transition={{ delay: index * 0.07, duration: 0.55 }}
                className={`rounded-2xl border p-6 transition hover:-translate-y-1 ${
                  item.featured
                    ? 'border-[#D9B45F]/45 bg-[#D9B45F]/[0.08] shadow-2xl shadow-[#D9B45F]/12'
                    : 'border-white/10 bg-white/[0.045]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{item.name}</h3>
                    <p className="mt-3 min-h-14 leading-7 text-white/58">{item.description}</p>
                  </div>
                  {item.featured && (
                    <span className="rounded-full bg-[#D9B45F]/15 px-3 py-1 text-xs font-semibold text-[#F4D37C]">
                      Populer
                    </span>
                  )}
                </div>
                <div className="mt-7 grid gap-3">
                  {item.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm text-white/70">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#D9B45F]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D9B45F] px-5 py-3 text-sm font-semibold text-[#120F08] transition hover:-translate-y-0.5 hover:bg-[#F4D37C]"
                >
                  Konsultasi Harga
                  <MessageCircle size={17} />
                </a>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Kenapa Memilih Dan Creative?"
            description="Pendekatan produksi dibuat terarah, komunikatif, dan menyesuaikan kebutuhan formal dosen maupun institusi."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason}
                {...fadeUp}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4"
              >
                <CheckCircle2 size={21} className="mt-0.5 shrink-0 text-[#D9B45F]" />
                <p className="leading-7 text-white/68">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          {...fadeUp}
          className="mt-24 overflow-hidden rounded-2xl border border-[#D9B45F]/18 bg-gradient-to-br from-[#D9B45F]/16 via-[#8A6728]/12 to-[#21170A]/40 p-8 text-center shadow-2xl shadow-[#D9B45F]/10 sm:p-12"
        >
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-[#D9B45F]/12 text-[#F4D37C]">
            <BriefcaseBusiness size={28} />
          </div>
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold sm:text-5xl">
            Siapkan Video Sertifikasi Dosen dengan Lebih Tenang
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/68">
            Tidak perlu repot rekam dan edit sendiri. Ceritakan kebutuhan videonya, kami bantu
            proses produksi sampai video siap digunakan.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#D9B45F] px-6 py-3.5 text-sm font-semibold text-[#120F08] transition hover:-translate-y-1 hover:bg-[#F4D37C]"
          >
            Chat WhatsApp Sekarang
            <MessageCircle size={18} />
          </a>
        </motion.div>

        <div id="serdos-faq" className="mt-24 scroll-mt-28">
          <SectionHeading eyebrow="FAQ" title="Pertanyaan yang Sering Ditanyakan" centered />
          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {faqs.map((faq, index) => (
              <motion.article
                key={faq.question}
                {...fadeUp}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                className="rounded-2xl border border-white/10 bg-white/[0.045] p-6"
              >
                <div className="flex gap-4">
                  <PenTool size={21} className="mt-1 shrink-0 text-[#D9B45F]" />
                  <div>
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                    <p className="mt-3 leading-7 text-white/62">{faq.answer}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SerdosService
