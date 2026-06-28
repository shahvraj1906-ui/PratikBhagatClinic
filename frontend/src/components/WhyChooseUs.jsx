import { useInView } from 'react-intersection-observer'
import { CheckCircle2, Zap, Shield, Heart, Clock, HeartHandshake } from 'lucide-react'

const reasons = [
  { icon: Zap,           title: 'Advanced Technology',       desc: 'State-of-the-art surgical equipment and 3D imaging for precise pre-surgical planning.' },
  { icon: Shield,        title: 'Safe & Proven Procedures',  desc: 'Every procedure follows evidence-based protocols ensuring the highest patient safety standards.' },
  { icon: Heart,         title: 'Patient-Centred Care',      desc: "Personalised treatment plans tailored to each patient's unique condition and lifestyle needs." },
  { icon: Clock,         title: '24/7 Emergency Support',    desc: 'Round-the-clock availability for post-operative queries and urgent medical situations.' },
  { icon: HeartHandshake,title: 'Compassionate Approach',    desc: 'We believe in treating the whole person – not just the disease – with empathy and respect.' },
  { icon: CheckCircle2,  title: 'Proven Outcomes',           desc: 'Thousands of successful surgeries with high patient satisfaction and minimal complication rates.' },
]

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-teal-900">
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <p className="section-subtitle text-teal-400">Why Choose Us</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">
            Why Patients Trust <span className="text-teal-400">Dr. Pratik Bhagat</span>
          </h2>
          <p className="text-white/60 mt-3 max-w-xl mx-auto text-sm">
            We combine surgical excellence with heartfelt compassion to deliver care that transforms lives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              style={{ animationDelay: `${i * 100}ms` }}
              className={`bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
            >
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center mb-4">
                <Icon size={22} className="text-teal-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
