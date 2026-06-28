import { useState, useEffect } from 'react'
import axios from 'axios'
import { Calendar, BookOpen, ArrowRight } from 'lucide-react'

const fallbackPosts = [
  {
    id: 1, title: 'Understanding Laparoscopic Surgery: What You Need to Know',
    excerpt: 'Laparoscopic surgery offers a minimally invasive alternative with faster recovery times and less post-operative pain. Learn what to expect before and after your procedure.',
    category: 'Surgery', slug: 'understanding-laparoscopic-surgery',
    publishedAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&auto=format',
  },
  {
    id: 2, title: 'Gallbladder Stones: Symptoms, Causes & Treatment',
    excerpt: 'Gallstones affect millions worldwide. Learn about symptoms, risk factors, dietary changes, and when surgical intervention is necessary for your condition.',
    category: 'Health', slug: 'gallbladder-stones-symptoms-causes-treatment',
    publishedAt: new Date(Date.now() - 20 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format',
  },
  {
    id: 3, title: 'Early Signs of Gastrointestinal Cancer You Should Not Ignore',
    excerpt: 'Early detection of GI cancers significantly improves treatment outcomes. Know these warning signs that warrant immediate medical attention.',
    category: 'Cancer Awareness', slug: 'early-signs-of-gastrointestinal-cancer',
    publishedAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&auto=format',
  },
  {
    id: 4, title: 'Bariatric Surgery: Is It Right for You?',
    excerpt: 'Bariatric surgery can be life-changing for people with morbid obesity. Explore the types, eligibility criteria, and long-term outcomes.',
    category: 'Surgery', slug: 'bariatric-surgery-right-for-you',
    publishedAt: new Date(Date.now() - 40 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format',
  },
  {
    id: 5, title: 'Colonoscopy: What to Expect & How to Prepare',
    excerpt: 'A colonoscopy is an essential tool for early detection of colorectal cancer. Here is everything you need to know to prepare for the procedure.',
    category: 'Health', slug: 'colonoscopy-what-to-expect',
    publishedAt: new Date(Date.now() - 50 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=600&auto=format',
  },
  {
    id: 6, title: 'Managing Pancreatitis: Diet, Lifestyle & Medical Treatment',
    excerpt: 'Pancreatitis can be acute or chronic and requires careful management. Learn how diet changes and medical treatment can help control the condition.',
    category: 'Health', slug: 'managing-pancreatitis',
    publishedAt: new Date(Date.now() - 60 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&auto=format',
  },
]

const categories = ['All', 'Health', 'Surgery', 'Cancer Awareness']

export default function Blog() {
  const [posts, setPosts] = useState(fallbackPosts)
  const [active, setActive] = useState('All')

  useEffect(() => {
    axios.get('/api/blog').then(r => { if (r.data?.length) setPosts(r.data) }).catch(() => {})
  }, [])

  const filtered = active === 'All' ? posts : posts.filter(p => p.category === active)

  return (
    <>
      {/* Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-teal-800 pt-28 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-2">Home / Blog</p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white">Health Blog & Insights</h1>
          <p className="text-white/70 mt-3 max-w-2xl">
            Expert articles on gastroenterology, surgical procedures, and healthy living from Dr. Pratik Bhagat.
          </p>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map(c => (
              <button key={c} onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === c
                    ? 'bg-primary-700 text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-700'
                }`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map(post => (
              <article key={post.id} className="card group flex flex-col">
                <div className="overflow-hidden h-52 bg-gray-100">
                  {post.imageUrl ? (
                    <img src={post.imageUrl} alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary-50">
                      <BookOpen size={40} className="text-primary-200" />
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="badge">{post.category}</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar size={11} />
                      {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="font-semibold text-primary-900 mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors text-sm">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 line-clamp-3">{post.excerpt}</p>
                  <button className="mt-4 text-teal-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all self-start">
                    Read More <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
