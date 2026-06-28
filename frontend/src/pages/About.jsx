import { CheckCircle2, Award, GraduationCap, Briefcase, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'

const qualifications = [
  { year: '2004', degree: 'MBBS', institute: 'Government Medical College, Surat' },
  { year: '2008', degree: 'MS – General Surgery', institute: 'Seth G.S. Medical College, Mumbai' },
  { year: '2012', degree: 'MCh – Surgical Gastroenterology', institute: 'SGPGI, Lucknow' },
  { year: '2013', degree: 'Fellowship – HPB & GI Cancer', institute: 'Tata Memorial Hospital, Mumbai' },
]

const expertise = [
  'Laparoscopic & Robotic GI Surgery',
  'Hepatopancreaticobiliary (HPB) Surgery',
  'GI Oncological Surgery',
  'Bariatric & Metabolic Surgery',
  'Advanced Therapeutic Endoscopy',
  'Colorectal Surgery',
  'Esophageal & Gastric Surgery',
  'Emergency GI Surgery',
]

const memberships = [
  'Association of Surgeons of India (ASI)',
  'Society of Gastrointestinal Endoscopy of India (SGEI)',
  'Indian Association of Surgical Oncology (IASO)',
  'Gujarat State Surgical Society',
]

export default function About() {
  return (
    <>
      {/* Page Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-teal-800 pt-28 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-2">Home / About Us</p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">About Dr. Pratik Bhagat</h1>
          <p className="text-white/70 mt-3 max-w-2xl">
            Super-Specialist Gastroenterologist & GI Surgeon with 15+ years of transforming lives through expert surgical care.
          </p>
        </div>
      </div>

      {/* Main About */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-5 gap-14 items-start">
          {/* Photo placeholder */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-primary-800 to-teal-700 h-[420px] shadow-2xl flex flex-col items-center justify-center relative">
              <div className="w-48 h-48 rounded-full bg-white/20 border-4 border-white/30 flex items-end justify-center overflow-hidden mb-4">
                <svg viewBox="0 0 120 140" className="w-40 h-40" fill="none">
                  <ellipse cx="60" cy="45" rx="26" ry="30" fill="#bfdbfe" />
                  <rect x="18" y="68" width="84" height="72" rx="20" fill="#3b82f6" />
                  <rect x="42" y="64" width="36" height="22" rx="6" fill="#60a5fa" />
                  <rect x="52" y="66" width="16" height="18" rx="3" fill="#f0f9ff" />
                  <rect x="55" y="74" width="10" height="30" rx="2" fill="#2dd4bf" />
                </svg>
              </div>
              <p className="text-white font-serif font-bold text-xl">Dr. Pratik Bhagat</p>
              <p className="text-teal-300 text-sm">MBBS, MS, MCh (Surg. Gastro)</p>
              <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-primary-900/60 to-transparent" />
            </div>

            {/* Memberships */}
            <div className="mt-6 bg-gray-50 rounded-2xl p-6">
              <h3 className="font-semibold text-primary-900 mb-4 flex items-center gap-2">
                <Award size={17} className="text-teal-600" /> Professional Memberships
              </h3>
              <ul className="space-y-2">
                {memberships.map(m => (
                  <li key={m} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle2 size={14} className="text-teal-600 mt-0.5 shrink-0" /> {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-3">
            <p className="section-subtitle">About the Doctor</p>
            <h2 className="section-title mb-5">Who Is <span className="gradient-text">Dr. Pratik Bhagat?</span></h2>

            <div className="space-y-4 text-gray-600 leading-relaxed text-sm mb-8">
              <p>
                Dr. Pratik Bhagat is a National Board-Certified Surgical Gastroenterologist who has dedicated
                his career to providing exceptional care for patients with gastrointestinal, liver, and pancreatic
                diseases. With over 15 years of clinical experience, he has successfully performed more than
                5,000 procedures ranging from routine colonoscopies to complex GI cancer surgeries.
              </p>
              <p>
                He trained at some of India's premier institutions including Tata Memorial Hospital, Mumbai,
                where he gained specialised expertise in GI oncological surgery. He is a strong believer in
                minimally invasive surgical techniques that reduce patient trauma, shorten hospital stays,
                and accelerate recovery.
              </p>
              <p>
                His philosophy is simple: every patient deserves personalised, compassionate, and evidence-based
                care. He takes time to thoroughly explain diagnoses and treatment options, ensuring patients feel
                informed and empowered throughout their journey.
              </p>
            </div>

            {/* Area of expertise */}
            <div className="mb-8">
              <h3 className="font-semibold text-primary-900 mb-4 flex items-center gap-2">
                <Briefcase size={17} className="text-teal-600" /> Areas of Expertise
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {expertise.map(e => (
                  <div key={e} className="flex items-center gap-2 bg-primary-50 rounded-xl px-3 py-2 text-xs font-medium text-primary-800">
                    <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" /> {e}
                  </div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <blockquote className="bg-gradient-to-r from-primary-50 to-teal-50 border-l-4 border-teal-500 rounded-r-2xl p-5 mb-8">
              <HeartHandshake size={20} className="text-teal-600 mb-2" />
              <p className="text-primary-900 font-serif font-semibold italic leading-relaxed">
                "My goal is not just to perform surgery – it's to restore quality of life. Every patient
                who walks through my door deserves the best possible outcome, and I am committed to
                delivering exactly that."
              </p>
              <p className="text-teal-700 text-sm font-semibold mt-2">— Dr. Pratik Bhagat</p>
            </blockquote>

            <Link to="/appointment" className="btn-primary">Book a Consultation</Link>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <p className="section-subtitle">Education</p>
            <h2 className="section-title">Academic <span className="gradient-text">Qualifications</span></h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-primary-200" />
            <ul className="space-y-8">
              {qualifications.map(({ year, degree, institute }) => (
                <li key={degree} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary-700 text-white flex items-center justify-center text-xs font-bold shrink-0 z-10 shadow-md">
                    {year}
                  </div>
                  <div className="bg-white rounded-2xl shadow-sm p-5 flex-1 border border-gray-100">
                    <h3 className="font-semibold text-primary-900 flex items-center gap-2">
                      <GraduationCap size={16} className="text-teal-600" /> {degree}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">{institute}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
