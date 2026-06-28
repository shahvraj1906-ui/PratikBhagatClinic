import { useState } from 'react'
import api from '../api'
import toast from 'react-hot-toast'
import { Mail, Phone, MapPin, Clock, Send, User, MessageSquare, Loader2, FileText } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/api/appointment', form)
      toast.success('Message sent! We\'ll respond within 24 hours.')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch {
      toast.error('Unable to send. Please call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-teal-800 pt-28 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-2">Home / Contact</p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">Contact Us</h1>
          <p className="text-white/70 mt-3 max-w-2xl">
            We're here to help. Reach out for appointments, queries, or any medical concerns.
          </p>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <p className="section-subtitle">Get In Touch</p>
              <h2 className="section-title mb-4">We'd Love to <span className="gradient-text">Hear From You</span></h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Whether you have a question, need to book an appointment, or require urgent consultation,
                our team is always ready to assist.
              </p>
            </div>

            {[
              { icon: MapPin, title: 'Clinic Address',   value: 'Ground Floor, City Clinic, Ring Road, Near City Hospital, Khatodra Wadi, Surat, Gujarat – 395001' },
              { icon: Phone,  title: 'Phone',            value: '+91-90000-00000', href: 'tel:+919000000000' },
              { icon: Mail,   title: 'Email',            value: 'dr.pratikbhagat@gmail.com', href: 'mailto:dr.pratikbhagat@gmail.com' },
              { icon: Clock,  title: 'Working Hours',    value: 'Mon–Fri: 10:30 AM – 7:00 PM\nSat: 10:30 AM – 5:00 PM\nSun: Closed' },
            ].map(({ icon: Icon, title, value, href }) => (
              <div key={title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-4 items-start">
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  <Icon size={19} className="text-primary-700" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{title}</p>
                  {href ? (
                    <a href={href} className="text-primary-800 font-medium hover:text-teal-600 transition-colors text-sm">{value}</a>
                  ) : (
                    <p className="text-gray-700 text-sm whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-8">
            <h3 className="font-semibold text-primary-900 text-lg mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input name="name" value={form.name} onChange={handleChange} required maxLength={150}
                    placeholder="Full Name"
                    className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
                </div>
                <div className="relative">
                  <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} maxLength={20}
                    placeholder="Phone Number"
                    className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
                </div>
              </div>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input name="email" type="email" value={form.email} onChange={handleChange} required maxLength={200}
                  placeholder="Email Address"
                  className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
              </div>
              <div className="relative">
                <FileText size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input name="subject" value={form.subject} onChange={handleChange} required maxLength={200}
                  placeholder="Subject"
                  className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
              </div>
              <div className="relative">
                <MessageSquare size={15} className="absolute left-3 top-3.5 text-gray-400 pointer-events-none" />
                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} maxLength={2000}
                  placeholder="Write your message here..."
                  className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50 resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 btn-primary py-3.5">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {loading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* Embedded map placeholder */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12">
          <div className="bg-primary-100 rounded-3xl overflow-hidden h-72 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={40} className="text-primary-400 mx-auto mb-3" />
              <p className="text-primary-700 font-semibold">Map Embed</p>
              <p className="text-primary-500 text-sm">Replace this with a Google Maps embed iframe for your clinic location</p>
            </div>
          </div>
          {/* ↑ Replace the div above with:
          <iframe
            src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
            className="w-full h-72 rounded-3xl border-0"
            allowFullScreen loading="lazy"
          /> */}
        </div>
      </section>
    </>
  )
}
