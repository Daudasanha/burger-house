import { FaWhatsapp } from 'react-icons/fa'

function WhatsappButton() {
  return (
    <a
      href="https://wa.me/5548996507181?text=Olá! Quero fazer um pedido na Burger House."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[999] flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl text-white shadow-[0_0_30px_rgba(34,197,94,0.5)] transition hover:scale-110"
    >
      <FaWhatsapp />
    </a>
  )
}

export default WhatsappButton