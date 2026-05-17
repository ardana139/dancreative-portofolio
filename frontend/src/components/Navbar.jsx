import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/#serdos-portfolio' },
  { label: 'Workflow', href: '/#serdos-workflow' },
  { label: 'Paket', href: '/#serdos-packages' },
  { label: 'FAQ', href: '/#serdos-faq' },
  { label: 'Creative Studio', href: '/creative-studio' },
  { label: 'Contact', href: '/#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D9B45F]/15 bg-[#0B0906]/82 backdrop-blur-2xl">
      <nav className="section-shell flex h-20 items-center justify-between">
        <a
          href="/"
          className="flex items-center rounded-2xl border border-[#D9B45F]/18 bg-[#D9B45F]/[0.055] px-3 py-2 shadow-lg shadow-[#D9B45F]/10 backdrop-blur-xl transition hover:border-[#D9B45F]/45 hover:bg-[#D9B45F]/[0.08]"
        >
          <img
            src="/assets/dancreative-logo.png"
            alt="Dan Creative"
            className="h-9 w-auto max-w-[170px] object-contain drop-shadow-[0_0_14px_rgba(217,180,95,0.18)]"
          />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-white/68 transition hover:bg-[#D9B45F]/10 hover:text-[#F4D37C]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/#contact"
          className="hidden rounded-full bg-[#D9B45F] px-5 py-2.5 text-sm font-semibold text-[#120F08] transition hover:-translate-y-0.5 hover:bg-[#F4D37C] md:inline-flex"
        >
          Mulai Project
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-2xl border border-[#D9B45F]/18 bg-[#D9B45F]/[0.055] text-white transition hover:bg-[#D9B45F]/10 lg:hidden"
          aria-label="Toggle mobile menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-[#D9B45F]/15 bg-[#0B0906]/95 px-4 pb-5 pt-2 backdrop-blur-2xl lg:hidden">
          <div className="mx-auto grid max-w-md gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm text-white/75 transition hover:bg-[#D9B45F]/10 hover:text-[#F4D37C]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
