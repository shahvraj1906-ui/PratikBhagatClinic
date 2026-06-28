import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    emoji: '🔬',
    title: 'Laparoscopic Surgery',
    desc: 'Minimally invasive keyhole surgery with faster recovery, minimal scarring, and reduced post-op pain.',
    gradient: 'from-blue-500 to-primary-700',
  },
  {
    emoji: '🫀',
    title: 'Liver Surgery',
    desc: 'Expert hepatic resections, liver transplant preparation, and management of benign and malignant liver conditions.',
    gradient: 'from-red-500 to-pink-600',
  },
  {
    emoji: '💎',
    title: 'Gallbladder Surgery',
    desc: 'Laparoscopic cholecystectomy for gallstones, cholecystitis, and all gallbladder disorders.',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    emoji: '🩺',
    title: 'Pancreatic Surgery',
    desc: 'Skilled in Whipple procedures, distal pancreatectomy, and treatment of pancreatitis & pancreatic cancer.',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    emoji: '🎗️',
    title: 'GI Cancer Treatment',
    desc: 'Comprehensive surgical management of colorectal, stomach, esophageal, liver, and pancreatic cancers.',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    emoji: '⚖️',
    title: 'Bariatric Surgery',
    desc: 'Gastric sleeve, bypass, and other weight-loss surgical procedures for long-term health improvement.',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    emoji: '🔭',
    title: 'Colonoscopy & Endoscopy',
    desc: 'Advanced diagnostic and therapeutic endoscopic procedures for the entire GI tract.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    emoji: '🧵',
    title: 'Hernia Repair',
    desc: 'Laparoscopic and open hernia repair (inguinal, umbilical, incisional) with low recurrence rates.',
    gradient: 'from-orange-400 to-accent',
  },
]

export default function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <p className="section-subtitle">What We Offer</p>
          <h2 className="section-title">Our <span className="gradient-text">Specialised Services</span></h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
            From routine endoscopies to complex cancer surgeries, Dr. Pratik Bhagat offers
            a comprehensive range of gastro-surgical services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ emoji, title, desc, gradient }, i) => (
            <div
              key={title}
              style={{ animationDelay: `${i * 80}ms` }}
              className={`card p-6 group hover:-translate-y-2 transition-all duration-300 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                {emoji}
              </div>
              <h3 className="font-semibold text-primary-900 mb-2 text-sm">{title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="btn-primary">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
