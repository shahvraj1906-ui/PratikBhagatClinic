import { useState, useEffect } from 'react'
import { Phone, MessageCircle, ChevronUp } from 'lucide-react'

export default function FloatingActions() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3 items-end">
      {/* Back to top */}
      {visible && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 rounded-full bg-primary-700 text-white flex items-center justify-center shadow-lg hover:bg-primary-800 transition-colors"
          aria-label="Back to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

      {/* WhatsApp */}
      <a
        href="https://wa.me/919000000000?text=I%20Want%20To%20Book%20An%20Appointment"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-full shadow-lg transition-colors text-sm font-semibold"
        aria-label="WhatsApp"
      >
        <MessageCircle size={18} /> WhatsApp
      </a>

      {/* Call */}
      <a
        href="tel:+919000000000"
        className="flex items-center gap-2 bg-accent hover:bg-orange-600 text-white px-4 py-2.5 rounded-full shadow-lg transition-colors text-sm font-semibold"
        aria-label="Call Us"
      >
        <Phone size={18} /> Call Us
      </a>
    </div>
  )
}
