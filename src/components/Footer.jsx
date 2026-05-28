function Footer() {
  return (
    <footer className="border-t border-amber-500/10 bg-zinc-950 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        {/* Logo */}
        <div>
          <h2 className="text-3xl font-black text-amber-400">
            Burger<span className="text-white">House</span>
          </h2>

          <p className="mt-3 max-w-md text-zinc-500">
            Hambúrgueres artesanais premium preparados com ingredientes
            selecionados e muito sabor.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-8 text-sm font-semibold text-zinc-400">
          <a href="#" className="transition hover:text-amber-400">
            Início
          </a>

          <a href="#menu" className="transition hover:text-amber-400">
            Cardápio
          </a>

          <a href="#about" className="transition hover:text-amber-400">
            Sobre
          </a>

          <a
            href="#contact"
            className="transition hover:text-amber-400"
          >
            Contato
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-zinc-800 pt-6 text-center text-sm text-zinc-600">
        © 2026 Burger House • Todos os direitos reservados.
      </div>
    </footer>
  )
}

export default Footer