import { motion } from 'framer-motion'
import { Award, Layers3 } from 'lucide-react'

const stats = [
  '3+ Tahun Pengalaman',
  '50+ Project Kreatif',
  '20+ Brand/Client',
  '100% Custom Design',
]

function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="glass-card rounded-2xl p-7"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-500/15 text-cyan-300">
            <Layers3 size={26} />
          </div>
          <h2 className="mt-7 text-3xl font-semibold sm:text-4xl">
            Personal creative studio untuk brand yang ingin tampil lebih matang.
          </h2>
          <p className="mt-5 leading-8 text-white/65">
            Dan Creative adalah personal creative studio yang membantu kebutuhan visual brand,
            mulai dari desain grafis, konten media sosial, branding, fotografi, videografi,
            editing, hingga strategi digital untuk membantu brand tampil lebih profesional dan
            dipercaya.
          </p>
        </motion.div>

        <div className="grid content-center gap-4 sm:grid-cols-2">
          {stats.map((stat, index) => (
            <motion.div
              key={stat}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.07]"
            >
              <Award className="mb-5 text-cyan-300" size={24} />
              <p className="text-2xl font-semibold">{stat.split(' ')[0]}</p>
              <p className="mt-2 text-sm text-white/58">{stat.replace(stat.split(' ')[0], '').trim()}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
