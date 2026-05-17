import { useState } from 'react'
import { motion } from 'framer-motion'
import { AtSign, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { contactApi, shouldUseBackend } from '../lib/api'

const contactInfo = [
  { icon: Phone, label: 'WhatsApp', value: '+62 851-5613-6263', href: 'https://wa.me/6285156136263' },
  { icon: Mail, label: 'Email', value: 'hello@dancreative.id', href: 'mailto:hello@dancreative.id' },
  { icon: AtSign, label: 'Instagram', value: '@dan.creative.id', href: 'https://instagram.com/dan.creative.id' },
]

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    service: '',
    budget: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (shouldUseBackend) {
      try {
        await contactApi.create({
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp,
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
        })
        alert('Pesan berhasil dikirim. Terima kasih, kami akan menghubungi Anda kembali.')
        return
      } catch {
        alert('Pesan belum bisa dikirim ke server. Silakan hubungi melalui WhatsApp untuk respon lebih cepat.')
        return
      }
    }

    alert('Pesan berhasil disiapkan. Silakan hubungi melalui WhatsApp untuk respon lebih cepat.')
  }

  const whatsappMessage = encodeURIComponent(
    `Halo Dan Creative, saya ${formData.name || 'ingin konsultasi'} tertarik dengan layanan ${
      formData.service || 'kreatif'
    }. ${formData.message || 'Saya ingin berdiskusi tentang project.'}`,
  )

  return (
    <section id="contact" className="bg-white/[0.02] py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#D9B45F]">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Siap bikin visual brand kamu lebih percaya diri?</h2>
          <p className="mt-5 leading-8 text-white/64">
            Ceritakan kebutuhan project kamu. Untuk respon lebih cepat, kirim pesan melalui WhatsApp setelah mengisi form.
          </p>

          <div className="mt-9 grid gap-4">
            {contactInfo.map((item) => {
              const Icon = item.icon

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:-translate-y-1 hover:border-[#D9B45F]/35 hover:bg-[#D9B45F]/[0.07]"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[#D9B45F]/10 text-[#F4D37C]">
                    <Icon size={21} />
                  </span>
                  <span>
                    <span className="block text-sm text-white/48">{item.label}</span>
                    <span className="block font-semibold">{item.value}</span>
                  </span>
                </a>
              )
            })}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.1, duration: 0.65 }}
          onSubmit={handleSubmit}
          className="glass-card rounded-2xl p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm text-white/62">Nama</span>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[#D9B45F]/60"
                placeholder="Nama lengkap"
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/62">Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[#D9B45F]/60"
                placeholder="nama@email.com"
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/62">Nomor WhatsApp</span>
              <input
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                className="rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[#D9B45F]/60"
                placeholder="+62..."
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/62">Layanan yang dibutuhkan</span>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="rounded-2xl border border-white/10 bg-[#120F08] px-4 py-3 text-white outline-none transition focus:border-[#D9B45F]/60"
                required
              >
                <option value="">Pilih layanan</option>
                <option>Graphic Design</option>
                <option>Branding & Logo</option>
                <option>Social Media Content</option>
                <option>Video Editing</option>
                <option>Photography & Videography</option>
                <option>Digital Marketing</option>
                <option>Landing Page / Website</option>
                <option>Jasa Video Sertifikasi Dosen</option>
              </select>
            </label>
            <label className="grid gap-2 sm:col-span-2">
              <span className="text-sm text-white/62">Estimasi budget</span>
              <input
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[#D9B45F]/60"
                placeholder="Contoh: Rp 1.000.000 - Rp 3.000.000"
              />
            </label>
            <label className="grid gap-2 sm:col-span-2">
              <span className="text-sm text-white/62">Pesan</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="resize-none rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-[#D9B45F]/60"
                placeholder="Ceritakan kebutuhan project kamu..."
                required
              />
            </label>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFF1B8] via-[#D9B45F] to-[#A47A2D] px-6 py-3.5 text-sm font-semibold text-[#120F08] shadow-xl shadow-[#D9B45F]/20 transition hover:-translate-y-1"
            >
              <Send size={18} />
              Kirim Pesan
            </button>
            <a
              href={`https://wa.me/6285156136263?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-white/[0.1]"
            >
              <MessageCircle size={18} />
              Chat WhatsApp
            </a>
          </div>
        </motion.form>
      </div>
    </section>
  )
}

export default Contact
