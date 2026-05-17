import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { testimonials } from '../data/testimonials'

function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Testimonials</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Cerita singkat dari client yang pernah dibantu.</h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <Quote className="text-cyan-300" size={28} />
                <div className="flex gap-1 text-cyan-200">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={15} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="mt-6 leading-8 text-white/68">"{testimonial.quote}"</p>
              <div className="mt-7 border-t border-white/10 pt-5">
                <h3 className="font-semibold">{testimonial.name}</h3>
                <p className="mt-1 text-sm text-white/50">{testimonial.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
