import { motion } from 'framer-motion'
import { FaWhatsapp, FaClock, FaMapMarkerAlt } from 'react-icons/fa'

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black px-6 py-28"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(245,158,11,0.18),_transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[3rem] border border-amber-500/10 bg-white/[0.03] p-10 backdrop-blur-xl md:p-16"
        >
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left */}
            <div>
              <span className="text-sm font-black uppercase tracking-[6px] text-amber-400">
                Faça seu pedido
              </span>

              <h2 className="mt-6 text-5xl font-black leading-tight text-white md:text-6xl">
                O burger perfeito está te esperando.
              </h2>

              <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                Peça agora mesmo pelo WhatsApp e receba hambúrgueres artesanais
                preparados com ingredientes premium e muito sabor.
              </p>

              <a
                href="https://wa.me/5548996507181?text=Olá! Quero fazer um pedido na Burger House."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-4 rounded-full bg-amber-400 px-8 py-5 text-lg font-black text-black transition hover:scale-105 hover:bg-amber-300"
              >
                <FaWhatsapp className="text-2xl" />
                Pedir no WhatsApp
              </a>
            </div>

            {/* Right */}
            <div className="grid gap-6">
              <div className="rounded-[2rem] border border-amber-500/10 bg-black/40 p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-2xl text-amber-400">
                    <FaClock />
                  </div>

                  <div>
                    <h3 className="text-2xl font-black text-white">
                      Horário
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      Todos os dias • 18h às 00h
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-amber-500/10 bg-black/40 p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-2xl text-amber-400">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h3 className="text-2xl font-black text-white">
                      Localização
                    </h3>

                    <p className="mt-2 text-zinc-400">
                      Palhoça • Santa Catarina
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-amber-500/10 bg-black/40 p-8">
                <h3 className="text-2xl font-black text-white">
                  Delivery rápido ⚡
                </h3>

                <p className="mt-4 text-zinc-400">
                  Entregamos seu pedido quente, rápido e com qualidade premium.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact