import { motion } from 'framer-motion'
import { services } from '../data/services'

function Services() {
  return (
    <section id="services" className="bg-white/[0.02] py-24">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Services</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Layanan kreatif yang siap dipakai brand modern.</h2>
          <p className="mt-5 leading-8 text-white/62">
            Dari identitas brand sampai konten harian, setiap layanan dibuat untuk membantu visual
            kamu terasa konsisten, jelas, dan punya daya tarik.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            const Card = service.link ? motion.a : motion.article

            return (
              <Card
                key={service.title}
                href={service.link === '/sertifikasi-dosen' ? '/' : service.link}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.075]"
              >
                <div className="flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-200 transition group-hover:scale-105">
                  <Icon size={25} />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 leading-7 text-white/60">{service.description}</p>
                {service.link && (
                  <span className="mt-5 inline-flex text-sm font-semibold text-cyan-200">
                    Lihat layanan
                  </span>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
