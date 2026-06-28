import AppointmentForm from '../components/AppointmentForm'
import { Phone, Clock, MapPin, CheckCircle2 } from 'lucide-react'

const steps = [
  { no: '01', title: 'Fill the Form', desc: 'Provide your details and preferred appointment date.' },
  { no: '02', title: 'Confirmation Call', desc: 'Our team will call to confirm your slot within 2–4 hours.' },
  { no: '03', title: 'Visit the Clinic', desc: 'Arrive at the clinic at your confirmed time.' },
  { no: '04', title: 'Get Treated', desc: 'Receive personalised, expert care from Dr. Pratik Bhagat.' },
]

export default function Appointment() {
  return (
    <>
      {/* Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-teal-800 pt-28 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-2">Home / Appointment</p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">Book an Appointment</h1>
          <p className="text-white/70 mt-3 max-w-2xl">
            Schedule a consultation with Dr. Pratik Bhagat – easy, quick, and confirmed within hours.
          </p>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-5 gap-12">
          {/* Sidebar info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <p className="section-subtitle">How It Works</p>
              <h2 className="section-title mb-6">Simple <span className="gradient-text">4-Step Process</span></h2>
              <ol className="space-y-5">
                {steps.map(({ no, title, desc }) => (
                  <li key={no} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-primary-700 text-white flex items-center justify-center text-sm font-bold shrink-0 shadow-md">
                      {no}
                    </div>
                    <div>
                      <p className="font-semibold text-primary-900 text-sm">{title}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h3 className="font-semibold text-primary-900">Clinic Information</h3>
              {[
                { icon: Phone,  value: '+91-90000-00000',                         href: 'tel:+919000000000' },
                { icon: MapPin, value: 'City Clinic, Ring Road, Surat – 395001' },
                { icon: Clock,  value: 'Mon–Fri 10:30 AM–7 PM | Sat 10:30 AM–5 PM' },
              ].map(({ icon: Icon, value, href }) => (
                <div key={value} className="flex items-start gap-3">
                  <Icon size={16} className="text-teal-600 mt-0.5 shrink-0" />
                  {href
                    ? <a href={href} className="text-sm text-primary-800 hover:text-teal-600 transition-colors">{value}</a>
                    : <p className="text-sm text-gray-600">{value}</p>
                  }
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-primary-50 to-teal-50 border border-teal-200 rounded-2xl p-6">
              <h3 className="font-semibold text-primary-900 mb-3">What to Bring</h3>
              {['Previous medical reports / scan reports', 'List of current medications', 'Insurance / health card (if applicable)', 'Photo ID proof'].map(item => (
                <p key={item} className="flex items-start gap-2 text-sm text-gray-600 mb-1.5">
                  <CheckCircle2 size={14} className="text-teal-600 mt-0.5 shrink-0" /> {item}
                </p>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-8">
            <h3 className="font-semibold text-primary-900 text-xl mb-2">Request Appointment</h3>
            <p className="text-gray-500 text-sm mb-6">Fill in the details below and we will confirm your slot within 2–4 hours.</p>
            <AppointmentForm />
          </div>
        </div>
      </section>
    </>
  )
}
