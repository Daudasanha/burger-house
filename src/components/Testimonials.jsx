import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'

const testimonials = [
  {
    id: 1,
    name: 'Carlos Henrique',
    text: 'Melhor hambúrguer da cidade. Atendimento rápido e sabor absurdo.',
  },
  {
    id: 2,
    name: 'Amanda Silva',
    text: 'Entrega super rápida e o burger chegou perfeito. Experiência incrível.',
  },
  {
    id: 3,
    name: 'Lucas Martins',
    text: 'Ambiente moderno, burger artesanal e qualidade premium em tudo.',
  },
]

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-zinc-950 px-6 py-28"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.12),_transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-black uppercase tracking-[6px] text-amber-400">
            Avaliações
          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight text-white md:text-6xl">
            O que nossos clientes dizem.
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            Feedbacks reais de clientes apaixonados pelos nossos burgers
            artesanais e experiência premium.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="rounded-[2rem] border border-amber-500/10 bg-white/[0.03] p-8 backdrop-blur-xl transition hover:-translate-y-3 hover:border-amber-400/30"
            >
              {/* Stars */}
              <div className="flex gap-2 text-amber-400">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              {/* Text */}
              <p className="mt-6 text-lg leading-relaxed text-zinc-300">
                "{item.text}"
              </p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-xl font-black text-amber-400">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3 className="font-black text-white">
                    {item.name}
                  </h3>

                  <p className="text-sm text-zinc-500">
                    Cliente Burger House
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials