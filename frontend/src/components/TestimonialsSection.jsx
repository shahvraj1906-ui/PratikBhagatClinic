import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { Star, Quote } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const testimonials = [
  {
    name: 'Ramesh Mehta',
    location: 'Surat, Gujarat',
    rating: 5,
    text: 'Dr. Pratik Bhagat performed my gallbladder surgery with exceptional precision. I was back on my feet within 3 days! His explanations were clear and his bedside manner is truly outstanding.',
    procedure: 'Laparoscopic Cholecystectomy',
  },
  {
    name: 'Sunita Patel',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
    text: 'I was diagnosed with colorectal cancer and was terrified. Dr. Bhagat walked me through every step of the treatment. His expertise and care gave me confidence. I am now cancer-free!',
    procedure: 'Colorectal Cancer Surgery',
  },
  {
    name: 'Dinesh Verma',
    location: 'Baroda, Gujarat',
    rating: 5,
    text: 'After suffering from pancreatitis for years, Dr. Bhagat finally found a lasting solution. The surgery was minimally invasive and recovery was quick. I highly recommend him.',
    procedure: 'Pancreatic Surgery',
  },
  {
    name: 'Kavita Shah',
    location: 'Surat, Gujarat',
    rating: 5,
    text: 'World-class doctor with a humble approach. He takes time to listen and never rushes. My liver surgery went perfectly and all the post-op care was top-notch.',
    procedure: 'Liver Resection',
  },
  {
    name: 'Mahesh Gupta',
    location: 'Mumbai, Maharashtra',
    rating: 5,
    text: "I travelled from Mumbai after hearing about Dr. Bhagat's expertise. Best decision of my life! The hernia repair was seamless, and I recovered completely within a week.",
    procedure: 'Laparoscopic Hernia Repair',
  },
]

export default function TestimonialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <p className="section-subtitle">Testimonials</p>
          <h2 className="section-title">What Our <span className="gradient-text">Patients Say</span></h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
            Real stories from real patients who trusted Dr. Pratik Bhagat for their care.
          </p>
        </div>

        <div className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            spaceBetween={24}
            breakpoints={{
              640:  { slidesPerView: 1 },
              768:  { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map(({ name, location, rating, text, procedure }) => (
              <SwiperSlide key={name}>
                <div className="card p-6 h-full flex flex-col">
                  <Quote size={28} className="text-primary-200 mb-3" />
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">{text}</p>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="badge mb-3">{procedure}</span>
                  <div>
                    <p className="font-semibold text-primary-900 text-sm">{name}</p>
                    <p className="text-gray-400 text-xs">{location}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
