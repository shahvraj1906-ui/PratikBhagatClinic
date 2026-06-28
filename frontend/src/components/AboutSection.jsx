import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, GraduationCap, Briefcase } from 'lucide-react'

const credentials = [
  { icon: GraduationCap, text: 'MBBS – Government Medical College' },
  { icon: GraduationCap, text: 'MS General Surgery' },
  { icon: GraduationCap, text: 'MCh – Surgical Gastroenterology' },
  { icon: Briefcase,     text: 'Fellowship – HPB & GI Cancer Surgery' },
]

const achievements = [
  'National Board Certified Surgical Gastroenterologist',
  'Expert in Minimally Invasive & Laparoscopic Surgery',
  'Specialist in GI, Liver & Pancreatic Cancer Surgery',
  'Trained in Robotic Surgery for GI Conditions',
  '15+ years of hands-on surgical experience',
  'Performed 3000+ successful laparoscopic procedures',
]

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        {/* Left: image placeholder with overlapping card */}
        <div className={`relative transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          {/* Main card */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-800 to-teal-700 h-96 shadow-2xl">
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full opacity-10">
              <circle cx="200" cy="200" r="180" fill="white" />
              <circle cx="200" cy="200" r="120" fill="white" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <div className="w-40 h-40 rounded-full bg-white/20 border-4 border-white/30 flex items-end justify-center overflow-hidden mb-4">
                <svg viewBox="0 0 120 140" className="w-32 h-32" fill="none">
                  <ellipse cx="60" cy="45" rx="26" ry="30" fill="#bfdbfe" />
                  <rect x="18" y="68" width="84" height="72" rx="20" fill="#3b82f6" />
                  <rect x="42" y="64" width="36" height="22" rx="6" fill="#60a5fa" />
                  <rect x="52" y="66" width="16" height="18" rx="3" fill="#f0f9ff" />
                  <rect x="55" y="74" width="10" height="30" rx="2" fill="#2dd4bf" />
                </svg>
              </div>
              <p className="font-serif font-bold text-xl">Dr. Pratik Bhagat</p>
              <p className="text-teal-300 text-sm">MBBS, MS, MCh</p>
            </div>
          </div>

          {/* Credentials card */}
          <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 max-w-xs">
            <p className="text-primary-800 font-bold text-sm mb-3">Qualifications</p>
            <ul className="space-y-1.5">
              {credentials.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 text-xs text-gray-600">
                  <Icon size={13} className="text-teal-600 shrink-0" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: text */}
        <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <p className="section-subtitle">About the Doctor</p>
          <h2 className="section-title mb-5">
            Meet <span className="gradient-text">Dr. Pratik Bhagat</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Dr. Pratik Bhagat is a highly skilled and experienced Surgical Gastroenterologist with a passion
            for providing the best possible care to his patients. With over 15 years of expertise, he
            specialises in complex GI surgeries, liver & pancreatic procedures, and minimally invasive
            laparoscopic surgeries.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            He believes in a patient-first approach — combining cutting-edge medical technology with
            compassionate, personalised care. His mission is to make advanced gastro-surgical care
            accessible, affordable, and virtually pain-free.
          </p>

          <ul className="grid sm:grid-cols-2 gap-2.5 mb-8">
            {achievements.map(a => (
              <li key={a} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 size={15} className="text-teal-600 mt-0.5 shrink-0" /> {a}
              </li>
            ))}
          </ul>

          <Link to="/about" className="btn-primary">
            Learn More <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
