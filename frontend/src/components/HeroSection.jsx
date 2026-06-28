import { Link } from 'react-router-dom'
import { Calendar, Phone, Award, Users, Clock, Star, ArrowRight, CheckCircle2 } from 'lucide-react'

const highlights = [
  'MCh – Surgical Gastroenterology',
  'Laparoscopic & Robotic Surgery Expert',
  'GI & HPB Cancer Specialist',
  '15+ Years of Clinical Experience',
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-teal-800">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="animate-fade-up">
          <span className="inline-block bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Super-Specialist GI Surgeon
          </span>

          <h1 className="font-serif text-4xl md:text-5xl xl:text-6xl font-bold text-white leading-tight mb-5">
            Expert Care for Your&nbsp;
            <span className="text-teal-400">Digestive</span>
            &nbsp;&amp;&nbsp;
            <span className="text-teal-400">GI Health</span>
          </h1>

          <p className="text-white/75 text-lg leading-relaxed mb-7 max-w-lg">
            Dr. Pratik Bhagat is a renowned gastroenterologist and GI surgeon providing advanced,
            minimally-invasive care for all gastrointestinal, liver, and pancreatic conditions.
          </p>

          <ul className="mb-8 space-y-2.5">
            {highlights.map(h => (
              <li key={h} className="flex items-center gap-3 text-white/85 text-sm">
                <CheckCircle2 size={16} className="text-teal-400 shrink-0" /> {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <Link to="/appointment" className="btn-primary">
              <Calendar size={16} /> Book Appointment
            </Link>
            <a href="tel:+919000000000" className="btn-outline">
              <Phone size={16} /> Call Now
            </a>
          </div>
        </div>

        {/* Stats card + doctor avatar */}
        <div className="flex flex-col items-center gap-6 animate-fade-in">
          {/* Doctor avatar placeholder */}
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/40 to-primary-600/40 blur-2xl" />
            <div className="relative w-full h-full rounded-full bg-gradient-to-b from-primary-700 to-primary-900 border-4 border-teal-400/40 flex items-end justify-center overflow-hidden shadow-2xl">
              {/* Silhouette-style doctor illustration */}
              <svg viewBox="0 0 200 220" className="w-56 h-56 opacity-90" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="100" cy="70" rx="38" ry="42" fill="#93c5fd" />
                <rect x="42" y="105" width="116" height="115" rx="28" fill="#3b82f6" />
                <rect x="72" y="100" width="56" height="30" rx="8" fill="#60a5fa" />
                <rect x="85" y="118" width="30" height="42" rx="4" fill="#2dd4bf" />
                <rect x="94" y="100" width="12" height="20" rx="3" fill="#f0f9ff" />
              </svg>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl px-5 py-3 text-center whitespace-nowrap">
              <p className="text-primary-800 font-bold text-lg leading-none">Dr. Pratik Bhagat</p>
              <p className="text-teal-600 text-xs font-medium mt-0.5">MBBS, MS, MCh (Surg. Gastro)</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 w-full max-w-sm mt-8">
            {[
              { icon: Users,  value: '5000+', label: 'Patients Treated' },
              { icon: Award,  value: '15+',   label: 'Years Experience' },
              { icon: Star,   value: '4.9★',  label: 'Patient Rating' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4 text-center">
                <Icon size={20} className="text-teal-400 mx-auto mb-1" />
                <p className="text-white font-bold text-xl leading-tight">{value}</p>
                <p className="text-white/60 text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 80" className="w-full fill-gray-50" preserveAspectRatio="none">
          <path d="M0,80L60,66.7C120,53,240,27,360,26.7C480,27,600,53,720,58.7C840,64,960,48,1080,42.7C1200,37,1320,43,1380,45.3L1440,48L1440,80L0,80Z" />
        </svg>
      </div>
    </section>
  )
}
