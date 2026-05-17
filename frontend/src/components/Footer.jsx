import { AtSign, BriefcaseBusiness, Mail } from 'lucide-react'

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/dancreative.id', icon: AtSign },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: BriefcaseBusiness },
  { label: 'Email', href: 'mailto:hello@dancreative.id', icon: Mail },
]

function Footer() {
  return (
    <footer className="border-t border-[#D9B45F]/15 py-10">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="/"
            className="inline-flex rounded-2xl border border-[#D9B45F]/18 bg-[#D9B45F]/[0.055] px-4 py-3 shadow-lg shadow-[#D9B45F]/10 backdrop-blur-xl transition hover:border-[#D9B45F]/45 hover:bg-[#D9B45F]/[0.08]"
          >
            <img
              src="/assets/dancreative-logo.png"
              alt="Dan Creative"
              className="h-10 w-auto max-w-[210px] object-contain drop-shadow-[0_0_16px_rgba(217,180,95,0.18)]"
            />
          </a>
          <p className="mt-4 text-sm text-white/50">Creative Visual Solution for Modern Brands</p>
          <p className="mt-5 text-sm text-white/45">
            Copyright (c) 2026 Dan Creative. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/#contact"
            className="rounded-full border border-[#D9B45F]/40 bg-[#D9B45F]/10 px-5 py-2.5 text-sm font-semibold text-[#F4D37C] transition hover:-translate-y-0.5 hover:bg-[#D9B45F]/[0.16]"
          >
            Diskusi Project
          </a>
          {socialLinks.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={link.label}
                className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white/72 transition hover:-translate-y-0.5 hover:border-[#D9B45F]/40 hover:text-[#F4D37C]"
              >
                <Icon size={19} />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}

export default Footer
