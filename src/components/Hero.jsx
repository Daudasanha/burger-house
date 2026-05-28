import { motion } from 'framer-motion'
import { FaWhatsapp, FaStar } from 'react-icons/fa'

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black px-6 pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.20),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(220,38,38,0.20),_transparent_35%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 py-20 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-5 py-2 text-sm font-bold text-amber-400">
            <FaStar />
            Hambúrguer artesanal premium
          </div>

          <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-7xl">
            O verdadeiro sabor da burger perfeita.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
            Hambúrgueres artesanais preparados com ingredientes selecionados,
            muito sabor e entrega rápida para sua fome.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="rounded-full bg-amber-400 px-8 py-4 text-center font-black text-black transition hover:bg-amber-300"
            >
              Ver cardápio
            </a>

            <a
              href="https://wa.me/5548996507181?text=Olá! Quero fazer um pedido na Burger House."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-full border border-amber-400 px-8 py-4 font-black text-amber-400 transition hover:bg-amber-400 hover:text-black"
            >
              <FaWhatsapp />
              Pedir agora
            </a>
          </div>

          <div className="mt-10 flex items-center gap-8">
            <div>
              <h3 className="text-3xl font-black text-white">5k+</h3>
              <p className="text-zinc-500">Pedidos entregues</p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-white">4.9</h3>
              <p className="text-zinc-500">Avaliação média</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-3xl" />

          <div className="relative flex min-h-[420px] items-center justify-center rounded-[3rem] border border-amber-500/20 bg-white/[0.04] p-8 backdrop-blur-xl md:min-h-[500px]">
            <img
              src="/images/hero-burger.jpg"
              alt="Hambúrguer artesanal premium da Burger House"
              className="w-full max-w-[500px] rounded-[2rem] object-cover drop-shadow-[0_0_60px_rgba(245,158,11,0.35)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero