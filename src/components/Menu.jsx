import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'

const burgers = [
  {
    id: 1,
    name: 'Classic Burger',
    price: 'R$ 32',
    desc: 'Pão brioche, carne artesanal, cheddar e molho especial.',
    image: '/images/burger1.jpg',
  },
  {
    id: 2,
    name: 'Double Smash',
    price: 'R$ 39',
    desc: 'Duplo smash burger com cheddar cremoso e bacon.',
    image: '/images/burger2.jpg',
  },
  {
    id: 3,
    name: 'Premium Bacon',
    price: 'R$ 42',
    desc: 'Burger premium com bacon crocante e cebola caramelizada.',
    image: '/images/burger3.jpg',
  },
]

function Menu() {
  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-zinc-950 px-6 py-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.15),_transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <span className="text-sm font-black uppercase tracking-[6px] text-amber-400">
            Cardápio
          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight text-white md:text-6xl">
            Os burgers mais pedidos da casa.
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            Combinação perfeita entre ingredientes premium, sabor artesanal e
            experiência única em cada pedido.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {burgers.map((burger, index) => (
            <motion.div
              key={burger.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-[2rem] border border-amber-500/10 bg-white/[0.03] backdrop-blur-xl transition hover:-translate-y-3 hover:border-amber-400/30"
            >
              <div className="overflow-hidden">
                <img
                  src={burger.image}
                  alt={burger.name}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 text-amber-400">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <h3 className="mt-6 text-3xl font-black text-white">
                  {burger.name}
                </h3>

                <p className="mt-4 leading-relaxed text-zinc-400">
                  {burger.desc}
                </p>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-3xl font-black text-amber-400">
                    {burger.price}
                  </span>

                  <a
                    href={`https://wa.me/5548996507181?text=Olá! Quero pedir o ${burger.name}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-amber-400 px-6 py-3 font-black text-black transition hover:bg-amber-300"
                  >
                    Pedir
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu