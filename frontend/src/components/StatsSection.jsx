import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { Users, Award, Stethoscope, Star } from 'lucide-react'

const stats = [
  { icon: Users,       value: 5000, suffix: '+', label: 'Patients Treated',    color: 'from-blue-500 to-primary-700' },
  { icon: Award,       value: 15,   suffix: '+', label: 'Years Experience',    color: 'from-teal-500 to-teal-700' },
  { icon: Stethoscope, value: 12,   suffix: '+', label: 'Specialised Services',color: 'from-purple-500 to-indigo-700' },
  { icon: Star,        value: 4.9,  suffix: '★', label: 'Average Rating',      color: 'from-orange-400 to-accent',   decimals: 1 },
]

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section ref={ref} className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, suffix, label, color, decimals }) => (
            <div key={label}
              className="card p-6 md:p-8 text-center hover:-translate-y-1 transition-transform duration-300">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-4 shadow-md`}>
                <Icon size={26} className="text-white" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-primary-900">
                {inView ? (
                  <CountUp end={value} decimals={decimals ?? 0} duration={2.5} suffix={suffix} />
                ) : '0'}
              </p>
              <p className="text-gray-500 text-sm mt-1 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
