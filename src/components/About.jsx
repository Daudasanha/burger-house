import { motion } from 'framer-motion'
import { FaBurger, FaMotorcycle, FaPepperHot } from 'react-icons/fa6'

function About() {
  const items = [
    {
      icon: <FaBurger />,
      title: 'Ingredientes Premium',
      desc: 'Selecionamos ingredientes frescos e carnes artesanais para garantir qualidade máxima.',
    },
    {
      icon: <FaMotorcycle />,
      title: 'Entrega Rápida',
      desc: 'Seu pedido chega quente, rápido e pronto para surpreender seu paladar.',
    },
    {
      icon: <FaPepperHot />,
      title: 'Sabor Único',
      desc: 'Receitas especiais criadas para entregar uma experiência marcante em cada burger.',
    },
  ]

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black px-6 py-28"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(245,158,11,0.15),_transparent_35%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-black uppercase tracking-[6px] text-amber-400">
            Sobre nós
          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight text-white md:text-6xl">
            Muito mais que hambúrguer.
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            A Burger House nasceu para criar uma experiência moderna,
            artesanal e premium para quem ama hambúrguer de verdade.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            Unimos sabor, qualidade e identidade visual forte para entregar
            muito mais do que apenas comida: entregamos experiência.
          </p>

          <div className="mt-10 flex gap-10">
            <div>
              <h3 className="text-4xl font-black text-amber-400">
                5+
              </h3>

              <p className="mt-2 text-zinc-500">
                Anos de experiência
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-amber-400">
                20k+
              </h3>

              <p className="mt-2 text-zinc-500">
                Clientes satisfeitos
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <div className="grid gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="rounded-[2rem] border border-amber-500/10 bg-white/[0.03] p-8 backdrop-blur-xl transition hover:border-amber-400/30"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-3xl text-amber-400">
                {item.icon}
              </div>

              <h3 className="mt-6 text-2xl font-black text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-relaxed text-zinc-400">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About