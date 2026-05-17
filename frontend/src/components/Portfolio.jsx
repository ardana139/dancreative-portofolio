import { motion } from 'framer-motion'
import { ArrowUpRight, Image } from 'lucide-react'
import { portfolioItems } from '../data/portfolio'

function Portfolio() {
  return (
    <section id="portfolio" className="py-24">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Portfolio</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Selected work dengan visual yang punya arah.</h2>
          </motion.div>
          <p className="max-w-md leading-8 text-white/62">
            Contoh project untuk desain, video, foto, branding, dan landing page yang bisa dikembangkan sesuai kebutuhan brand.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.05, duration: 0.55 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.07]"
            >
              <div className={`relative aspect-[4/3] bg-gradient-to-br ${item.gradient}`}>
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.28),transparent_45%),linear-gradient(45deg,rgba(7,10,19,0.12),rgba(7,10,19,0.45))]" />
                <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/18 bg-black/20 px-4 py-3 backdrop-blur-xl">
                  <Image size={18} />
                  <span className="text-sm font-medium">Visual Preview</span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-cyan-300">{item.category}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/60">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/65">
                      {tool}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-cyan-200"
                >
                  View Detail
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
