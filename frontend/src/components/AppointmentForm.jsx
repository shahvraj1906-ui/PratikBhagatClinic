import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Calendar, User, Mail, Phone, MessageSquare, Stethoscope, Send, Loader2 } from 'lucide-react'

const departments = [
  'Laparoscopic Surgery', 'Liver Surgery', 'Gallbladder Surgery', 'Pancreatic Surgery',
  'GI Cancer Treatment', 'Bariatric Surgery', 'Colonoscopy & Endoscopy', 'Hernia Repair', 'General Consultation',
]

export default function AppointmentForm({ compact = false }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', department: '', preferredDate: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('/api/appointment', {
        firstName: form.firstName, lastName: form.lastName,
        email: form.email, phone: form.phone,
        department: form.department, message: form.message,
        preferredDate: form.preferredDate || new Date().toISOString(),
      })
      toast.success('Appointment request sent! We will contact you shortly.')
      setForm({ firstName: '', lastName: '', email: '', phone: '', department: '', preferredDate: '', message: '' })
    } catch {
      toast.error('Unable to submit. Please call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* First name */}
        <div className="relative">
          <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input name="firstName" value={form.firstName} onChange={handleChange} required
            placeholder="First Name" maxLength={100}
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
        </div>
        {/* Last name */}
        <div className="relative">
          <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input name="lastName" value={form.lastName} onChange={handleChange} required
            placeholder="Last Name" maxLength={100}
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div className="relative">
          <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input name="email" type="email" value={form.email} onChange={handleChange} required
            placeholder="Email Address" maxLength={200}
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
        </div>
        {/* Phone */}
        <div className="relative">
          <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} required
            placeholder="Phone Number" maxLength={20}
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Department */}
        <div className="relative">
          <Stethoscope size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select name="department" value={form.department} onChange={handleChange}
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50 appearance-none">
            <option value="">Select Department</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        {/* Preferred date */}
        <div className="relative">
          <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input name="preferredDate" type="date" value={form.preferredDate} onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50" />
        </div>
      </div>

      {!compact && (
        <div className="relative">
          <MessageSquare size={15} className="absolute left-3 top-3.5 text-gray-400 pointer-events-none" />
          <textarea name="message" value={form.message} onChange={handleChange} rows={4}
            placeholder="Describe your symptoms or any special requirements..." maxLength={500}
            className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50 resize-none" />
        </div>
      )}

      <button type="submit" disabled={loading}
        className="w-full flex items-center justify-center gap-2 btn-primary py-3.5">
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {loading ? 'Submitting…' : 'Book Appointment'}
      </button>
    </form>
  )
}
