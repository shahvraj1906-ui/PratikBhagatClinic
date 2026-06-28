import HeroSection from '../components/HeroSection'
import StatsSection from '../components/StatsSection'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import WhyChooseUs from '../components/WhyChooseUs'
import TestimonialsSection from '../components/TestimonialsSection'
import BlogSection from '../components/BlogSection'
import AppointmentForm from '../components/AppointmentForm'
import { Phone, MapPin, Clock } from 'lucide-react'

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <BlogSection />

      {/* Appointment CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-14 items-start">
          {/* Info */}
          <div>
            <p className="section-subtitle">Get In Touch</p>
            <h2 className="section-title mb-5">
              Book Your <span className="gradient-text">Consultation Today</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Take the first step towards better health. Fill in the form and our team will
              confirm your appointment within 24 hours. For urgent cases, call us directly.
            </p>
            <ul className="space-y-4">
              {[
                { icon: Phone,  label: 'Phone',   value: '+91-90000-00000',                      href: 'tel:+919000000000' },
                { icon: MapPin, label: 'Address',  value: 'Ground Floor, City Clinic, Ring Road, Surat – 395001' },
                { icon: Clock,  label: 'Hours',    value: 'Mon–Fri: 10:30 AM – 7 PM | Sat: 10:30 AM – 5 PM' },
              ].map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-primary-700" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
                    {href ? (
                      <a href={href} className="text-primary-800 font-medium hover:text-teal-600 transition-colors">{value}</a>
                    ) : (
                      <p className="text-gray-700 font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="font-semibold text-primary-900 text-lg mb-6">Request Appointment</h3>
            <AppointmentForm />
          </div>
        </div>
      </section>
    </>
  )
}
