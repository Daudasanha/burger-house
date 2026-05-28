import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const links = [
    { name: 'Início', href: '#' },
    { name: 'Cardápio', href: '#menu' },
    { name: 'Sobre', href: '#about' },
    { name: 'Avaliações', href: '#testimonials' },
    { name: 'Contato', href: '#contact' },
  ]

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-[999] w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-amber-500/10 bg-black/85 py-1 backdrop-blur-2xl'
            : 'bg-transparent py-3'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <a href="#" className="text-2xl font-black text-amber-400">
            Burger<span className="text-white">House</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-zinc-300 transition hover:text-amber-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Button */}
          <a
            href="https://wa.me/5548996507181?text=Olá! Quero fazer um pedido."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-amber-400 px-6 py-3 font-black text-black transition hover:scale-105 hover:bg-amber-300 md:inline-flex"
          >
            Pedir agora
          </a>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="rounded-xl border border-amber-500/20 bg-white/[0.04] p-3 text-xl text-amber-400 md:hidden"
          >
            <FaBars />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[2000] bg-black px-6 py-6 md:hidden">
          <div className="flex items-center justify-between">
            <a href="#" className="text-3xl font-black text-amber-400">
              Burger<span className="text-white">House</span>
            </a>

            <button
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl border border-amber-500/20 bg-white/[0.04] p-4 text-2xl text-amber-400"
            >
              <FaTimes />
            </button>
          </div>

          <div className="mt-16 flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-3xl border border-amber-500/10 bg-zinc-900 px-6 py-6 text-xl font-black text-zinc-100 transition hover:border-amber-400/30"
              >
                {link.name}
              </a>
            ))}

            <a
              href="https://wa.me/5548996507181?text=Olá! Quero fazer um pedido."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 rounded-full bg-amber-400 px-6 py-5 text-center text-lg font-black text-black"
            >
              Pedir agora
            </a>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar