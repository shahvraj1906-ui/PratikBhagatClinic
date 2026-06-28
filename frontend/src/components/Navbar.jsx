import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Calendar } from 'lucide-react'

const navLinks = [
  { to: '/',           label: 'Home' },
  { to: '/about',      label: 'About Us' },
  { to: '/services',   label: 'Services' },
  { to: '/blog',       label: 'Blog' },
  { to: '/contact',    label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [pathname])

  const isHome = pathname === '/'

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
    >
      {/* Top bar */}
      <div className={`hidden lg:flex justify-end items-center px-8 py-1.5 text-xs font-medium gap-6
        ${scrolled || !isHome ? 'bg-primary-800 text-white' : 'bg-primary-900/60 text-white'}`}>
        <span className="flex items-center gap-1.5">
          <Phone size={12} /> Mon–Fri: 10:30 AM – 7:00 PM &nbsp;|&nbsp; Sat: 10:30 AM – 5:00 PM
        </span>
        <a href="tel:+919000000000" className="flex items-center gap-1.5 hover:text-teal-300 transition-colors">
          <Phone size={12} /> +91-90000-00000
        </a>
      </div>

      {/* Main bar */}
      <div className="flex items-center justify-between px-4 md:px-8 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-700 to-teal-500 flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">PB</span>
          </div>
          <div>
            <p className={`font-serif font-bold leading-none text-base md:text-lg ${scrolled || !isHome ? 'text-primary-900' : 'text-white'}`}>
              Dr. Pratik Bhagat
            </p>
            <p className={`text-xs font-medium ${scrolled || !isHome ? 'text-teal-600' : 'text-teal-300'}`}>
              GI Surgeon &amp; Gastroenterologist
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-primary-700 text-white'
                    : scrolled || !isHome
                    ? 'text-gray-700 hover:text-primary-700 hover:bg-primary-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <Link
          to="/appointment"
          className="hidden lg:flex items-center gap-2 bg-accent hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          <Calendar size={15} /> Book Appointment
        </Link>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled || !isHome ? 'text-primary-800' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t shadow-lg px-4 pb-5 pt-3 animate-fade-in">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `block py-3 px-4 rounded-lg text-sm font-medium mb-1 transition-colors ${
                  isActive ? 'bg-primary-700 text-white' : 'text-gray-700 hover:bg-primary-50 hover:text-primary-700'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/appointment"
            className="mt-3 flex items-center justify-center gap-2 btn-primary w-full"
          >
            <Calendar size={15} /> Book Appointment
          </Link>
        </div>
      )}
    </header>
  )
}
