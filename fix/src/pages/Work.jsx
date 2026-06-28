import { useState } from 'react'
import { Link } from 'react-router-dom'

const allProjects = [
  {
    id: 'bento-3d',
    tag: 'Featured Product',
    title: 'Bento 3D Illustration',
    category: 'Design System',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/bento-3d-illustration.png',
    bg: '#FFD89C',
  },
  {
    id: 'bento-vol2',
    tag: 'Design System',
    title: 'Bento Vol. 2',
    category: 'Branding',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/bento-vol2.png',
    bg: '#E5D4F5',
  },
  {
    id: 'bento-vol3',
    title: 'Bento Vol. 3',
    category: 'Interactive',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/bento-vol3.png',
    bg: '#CDE7F7',
  },
  {
    id: 'sapiens-character',
    tag: 'Featured',
    title: 'Sapiens: The Free Character Builder App.',
    category: 'App Design',
    desc: 'Beautiful library of modular, component-based character illustrations free to use for all your personal or client projects.',
    image: '/sapiens-character.png',
    bg: '#CDE7F7',
  },
  {
    id: 'sapiens-man',
    title: 'Sapiens: Man',
    category: 'Illustration',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/sapiens-man.png',
    bg: '#FBC4D7',
  },
  {
    id: 'bento-laptop',
    title: 'Bento Laptop Series',
    category: 'UI Kit',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/bento-laptop-series.png',
    bg: '#FFE4B8',
  },
]

const categories = ['All', 'Design System', 'Branding', 'Interactive', 'App Design', 'Illustration', 'UI Kit']

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory)

  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-white py-16 lg:py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
              <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
            </div>
            <span className="text-sm text-gray-400">04.</span>
            <span className="text-sm font-medium text-gray-600">Famous Projects</span>
          </div>
          <div className="flex items-end justify-between flex-wrap gap-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-dark leading-tight">
              Our<br />Partnerships
            </h1>
            <Link
              to="/contact"
              className="px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors"
            >
              Contact Us
            </Link>
          </div>
          <p className="text-gray-500 mt-6 max-w-lg">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>

          <div className="flex flex-wrap gap-3 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === activeCategory
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">No projects found in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
            <Link key={project.id} to={`/work/${project.id}`} className="group block">
              <div
                className="relative overflow-hidden rounded-3xl mb-5 h-64 flex items-center justify-center"
                style={{ background: project.bg }}
              >
                {project.tag && (
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-primary text-white text-xs font-semibold z-10">
                    {project.tag}
                  </span>
                )}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute right-4 bottom-4 w-10 h-10 rounded-full border-2 border-white/60 bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#232340" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div>
                <span className="text-xs text-primary font-semibold uppercase tracking-wide">{project.category}</span>
                <h3 className="font-black text-dark text-xl mt-1 mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{project.desc}</p>
              </div>
            </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
