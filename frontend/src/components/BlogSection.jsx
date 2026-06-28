import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { Calendar, ArrowRight, BookOpen } from 'lucide-react'

const fallbackPosts = [
  {
    id: 1, title: 'Understanding Laparoscopic Surgery: What You Need to Know',
    excerpt: 'Laparoscopic surgery offers a minimally invasive alternative with faster recovery times and less post-operative pain.',
    category: 'Surgery', slug: 'understanding-laparoscopic-surgery',
    publishedAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&auto=format',
  },
  {
    id: 2, title: 'Gallbladder Stones: Symptoms, Causes & Treatment',
    excerpt: 'Gallstones affect millions worldwide. Learn about symptoms, risk factors, and when surgery is needed.',
    category: 'Health', slug: 'gallbladder-stones-symptoms-causes-treatment',
    publishedAt: new Date(Date.now() - 20 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format',
  },
  {
    id: 3, title: 'Early Signs of Gastrointestinal Cancer You Should Not Ignore',
    excerpt: 'Early detection of GI cancers significantly improves treatment outcomes. Know these warning signs.',
    category: 'Cancer Awareness', slug: 'early-signs-of-gastrointestinal-cancer',
    publishedAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&auto=format',
  },
]

export default function BlogSection() {
  const [posts, setPosts] = useState(fallbackPosts)

  useEffect(() => {
    axios.get('/api/blog').then(r => { if (r.data?.length) setPosts(r.data.slice(0, 3)) }).catch(() => {})
  }, [])

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="section-subtitle">Latest Articles</p>
            <h2 className="section-title">Health Tips &amp; <span className="gradient-text">Insights</span></h2>
          </div>
          <Link to="/blog" className="btn-primary text-sm">
            View All Blogs <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {posts.map(post => (
            <article key={post.id} className="card group flex flex-col">
              <div className="overflow-hidden h-48 bg-gray-100">
                {post.imageUrl ? (
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary-50">
                    <BookOpen size={40} className="text-primary-200" />
                  </div>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge">{post.category}</span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar size={11} />
                    {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <h3 className="font-semibold text-primary-900 mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1 line-clamp-3">{post.excerpt}</p>
                <Link to="/blog" className="mt-4 text-teal-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
