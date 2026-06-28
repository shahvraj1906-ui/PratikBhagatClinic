import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, Twitter, Heart } from 'lucide-react'

const services = [
  'Laparoscopic Surgery',
  'Liver Surgery',
  'Gallbladder Surgery',
  'Pancreatic Surgery',
  'GI Cancer Treatment',
  'Bariatric Surgery',
  'Colonoscopy & Endoscopy',
  'Hernia Repair',
]

const quickLinks = [
  { to: '/',            label: 'Home' },
  { to: '/about',       label: 'About Us' },
  { to: '/services',    label: 'Services' },
  { to: '/blog',        label: 'Blog' },
  { to: '/contact',     label: 'Contact Us' },
  { to: '/appointment', label: 'Book Appointment' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-gray-300">
      {/* CTA band */}
      <div className="bg-gradient-to-r from-accent to-orange-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-bold text-xl">Need Emergency Consultation?</h3>
            <p className="text-white/80 text-sm">Call us now – our team is ready to help you.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:+919000000000" className="btn-outline text-sm whitespace-nowrap">
              <Phone size={15} /> Call Now
            </a>
            <Link to="/appointment" className="bg-white text-accent font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-gray-100 transition-colors whitespace-nowrap">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-teal-500 flex items-center justify-center">
              <span className="text-white font-bold">PB</span>
            </div>
            <div>
              <p className="text-white font-serif font-bold leading-tight">Dr. Pratik Bhagat</p>
              <p className="text-teal-400 text-xs">GI Surgeon & Gastroenterologist</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-5">
            Super-specialist in Gastro Surgery with expertise in liver, pancreatic, laparoscopic, and
            gastrointestinal cancer surgeries. Committed to affordable, patient-first care.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: Facebook,  href: '#', label: 'Facebook' },
              { Icon: Instagram, href: '#', label: 'Instagram' },
              { Icon: Twitter,   href: '#', label: 'Twitter' },
              { Icon: Youtube,   href: '#', label: 'YouTube' },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-teal-500 flex items-center justify-center transition-colors">
                <Icon size={16} className="text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-widest">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-sm hover:text-teal-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 inline-block" /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-widest">Our Services</h4>
          <ul className="space-y-2">
            {services.map(s => (
              <li key={s}>
                <Link to="/services" className="text-sm hover:text-teal-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 inline-block" /> {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-widest">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={16} className="text-teal-400 mt-0.5 shrink-0" />
              <span>Ground Floor, City Clinic, Ring Road, Near City Hospital, Surat, Gujarat – 395001</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="text-teal-400 shrink-0" />
              <a href="tel:+919000000000" className="hover:text-teal-400 transition-colors">+91-90000-00000</a>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="text-teal-400 shrink-0" />
              <a href="mailto:dr.pratikbhagat@gmail.com" className="hover:text-teal-400 transition-colors">dr.pratikbhagat@gmail.com</a>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="text-teal-400 shrink-0" />
              <span>Mon–Fri: 10:30 AM – 7:00 PM<br />Sat: 10:30 AM – 5:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Dr. Pratik Bhagat Clinic. All rights reserved.</p>
          <p className="flex items-center gap-1">Made with <Heart size={12} className="text-red-400" /> for better healthcare</p>
        </div>
      </div>
    </footer>
  )
}
