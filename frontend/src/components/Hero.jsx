import { motion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, MessageCircle, Play, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(54,116,255,0.2),transparent_34%),radial-gradient(circle_at_78%_22%,rgba(185,103,255,0.18),transparent_30%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:70px_70px] opacity-30" />

      <div className="section-shell relative grid min-h-[calc(100vh-8rem)] items-center gap-14 pb-20 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-100">
            <Sparkles size={16} className="text-cyan-300" />
            Creative Visual Solution for Modern Brands
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Creative Digital Portfolio &{' '}
            <span className="gradient-text">Visual Branding Services</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
            Membantu brand, bisnis, dan personal creator tampil lebih profesional melalui desain,
            konten visual, dan strategi digital yang tepat.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-500/25 transition hover:-translate-y-1 hover:shadow-blue-500/35"
            >
              Lihat Portfolio
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.07] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-white/12"
            >
              <MessageCircle size={18} />
              Hubungi Saya
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.75, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -inset-8 rotate-6 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-violet-500/20 blur-xl" />
          <div className="glass-card relative rounded-2xl p-6">
            <div className="mb-6 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#10182A] p-4">
              <div className="grid h-full grid-cols-5 grid-rows-5 gap-3">
                <div className="col-span-3 row-span-3 rounded-2xl bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-600 p-5 shadow-2xl shadow-blue-500/20">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-white/18">
                    <Play size={20} fill="currentColor" />
                  </div>
                </div>
                <div className="col-span-2 row-span-2 rounded-2xl border border-white/10 bg-white/8" />
                <div className="col-span-2 row-span-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/10" />
                <div className="col-span-3 row-span-2 rounded-2xl border border-violet-300/20 bg-violet-300/10" />
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500">
                <BriefcaseBusiness size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">Mohamad Ardana</h2>
                <p className="mt-2 text-sm leading-6 text-white/64">
                  Creative Designer • Digital Marketing • Visual Storyteller
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
