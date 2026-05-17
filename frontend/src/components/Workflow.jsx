import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const steps = [
  {
    title: 'Briefing',
    description: 'Mengenali kebutuhan, tujuan project, target audiens, timeline, dan referensi visual.',
  },
  {
    title: 'Concept',
    description: 'Menyusun arah visual, mood, pesan utama, dan format output yang paling efektif.',
  },
  {
    title: 'Design / Production',
    description: 'Eksekusi desain, foto, video, editing, atau pengembangan landing page sesuai konsep.',
  },
  {
    title: 'Revision',
    description: 'Penyempurnaan berdasarkan feedback agar hasil akhir lebih presisi dan siap digunakan.',
  },
  {
    title: 'Final Delivery',
    description: 'Pengiriman file final dalam format yang sesuai untuk publikasi, promosi, atau arsip brand.',
  },
]

function Workflow() {
  return (
    <section id="workflow" className="bg-white/[0.02] py-24">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Workflow</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Proses kerja yang jelas dari awal sampai final.</h2>
        </motion.div>

        <div className="relative mt-14 grid gap-5 lg:grid-cols-5">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent lg:block" />
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.07, duration: 0.55 }}
              className="relative rounded-2xl border border-white/10 bg-[#0B1020] p-5 transition hover:-translate-y-1 hover:border-cyan-300/35"
            >
              <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
                <CheckCircle2 size={25} />
              </div>
              <span className="text-sm text-white/42">Step {index + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/58">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Workflow
