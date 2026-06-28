import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    emoji: '🔬', title: 'Laparoscopic Surgery', gradient: 'from-blue-500 to-primary-700',
    desc: 'Laparoscopic (keyhole) surgery is a modern, minimally invasive surgical technique that uses small incisions and a camera to perform procedures inside the abdomen. Benefits include less pain, minimal scarring, reduced blood loss, and faster recovery.',
    points: ['Laparoscopic cholecystectomy', 'Lap. appendectomy', 'Lap. hernia repair', 'Lap. colectomy', 'Lap. splenectomy'],
  },
  {
    emoji: '🫀', title: 'Liver Surgery', gradient: 'from-red-500 to-pink-600',
    desc: 'Dr. Bhagat specialises in both benign and malignant liver conditions. Procedures range from simple cyst removals to complex multi-segment liver resections and preparation for liver transplantation.',
    points: ['Hepatic resection', 'Liver cyst surgery', 'Liver abscess drainage', 'Liver cancer surgery', 'Pre-transplant workup'],
  },
  {
    emoji: '💎', title: 'Gallbladder Surgery', gradient: 'from-yellow-500 to-orange-500',
    desc: 'Gallbladder surgery, or cholecystectomy, is one of the most commonly performed surgeries. Dr. Bhagat performs it laparoscopically, allowing patients to return home the same or next day with minimal discomfort.',
    points: ['Laparoscopic cholecystectomy', 'Open cholecystectomy', 'Choledocholithiasis treatment', 'Acute cholecystitis management', 'Gallbladder polyp removal'],
  },
  {
    emoji: '🩺', title: 'Pancreatic Surgery', gradient: 'from-purple-500 to-indigo-600',
    desc: 'The pancreas is one of the most complex organs to operate on. Dr. Bhagat is experienced in the full spectrum of pancreatic surgical procedures including the Whipple operation for pancreatic cancer.',
    points: ['Whipple procedure (PPPD)', 'Distal pancreatectomy', 'Cystogastrostomy', 'Chronic pancreatitis surgery', 'Pancreatic cancer surgery'],
  },
  {
    emoji: '🎗️', title: 'GI Cancer Treatment', gradient: 'from-teal-500 to-cyan-600',
    desc: 'Dr. Bhagat offers comprehensive surgical management for all gastrointestinal cancers. Early detection and timely surgical intervention are key to successful outcomes.',
    points: ['Colorectal cancer surgery', 'Stomach cancer surgery', 'Esophageal cancer surgery', 'Liver cancer resection', 'Pancreatic cancer (Whipple)'],
  },
  {
    emoji: '⚖️', title: 'Bariatric Surgery', gradient: 'from-green-500 to-emerald-600',
    desc: 'Bariatric surgery is a life-changing procedure for patients with morbid obesity. These procedures help patients achieve significant weight loss and improve obesity-related health conditions.',
    points: ['Laparoscopic sleeve gastrectomy', 'Roux-en-Y gastric bypass', 'Mini gastric bypass', 'Revision bariatric surgery', 'Pre-bariatric counselling'],
  },
  {
    emoji: '🔭', title: 'Colonoscopy & Endoscopy', gradient: 'from-cyan-500 to-blue-500',
    desc: 'Advanced endoscopic procedures for diagnosis and treatment of diseases of the entire GI tract, from the esophagus to the rectum.',
    points: ['Diagnostic colonoscopy', 'Polypectomy', 'Upper GI endoscopy', 'ERCP', 'Capsule endoscopy'],
  },
  {
    emoji: '🧵', title: 'Hernia Repair', gradient: 'from-orange-400 to-accent',
    desc: 'Hernia occurs when an organ pushes through a weak spot in the surrounding muscle or connective tissue. Dr. Bhagat performs both laparoscopic and open hernia repairs with very low recurrence rates.',
    points: ['Inguinal hernia repair', 'Umbilical hernia repair', 'Incisional hernia repair', 'Hiatal hernia surgery', 'Sports hernia treatment'],
  },
]

export default function Services() {
  return (
    <>
      {/* Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-teal-800 pt-28 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-2">Home / Services</p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">Our Services</h1>
          <p className="text-white/70 mt-3 max-w-2xl">
            Comprehensive gastro-surgical care from expert hands – minimally invasive, evidence-based, and patient-centred.
          </p>
        </div>
      </div>

      {/* Services grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map(({ emoji, title, gradient, desc, points }) => (
              <div key={title} className="card p-7 flex gap-5 hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl shrink-0 shadow-md`}>
                  {emoji}
                </div>
                <div>
                  <h3 className="font-semibold text-primary-900 text-lg mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                  <ul className="space-y-1.5">
                    {points.map(p => (
                      <li key={p} className="text-xs text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-primary-800 py-14 text-center px-4">
        <h2 className="font-serif text-2xl md:text-3xl text-white font-bold mb-3">
          Ready to Get the Best Gastro Care?
        </h2>
        <p className="text-white/70 mb-7 max-w-lg mx-auto text-sm">
          Book a consultation with Dr. Pratik Bhagat and take the first step towards recovery.
        </p>
        <Link to="/appointment" className="btn-primary">
          Book Appointment <ArrowRight size={16} />
        </Link>
      </div>
    </>
  )
}
