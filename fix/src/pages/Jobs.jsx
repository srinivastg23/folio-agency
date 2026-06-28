import { useState } from 'react'
import { Link } from 'react-router-dom'

const jobs = [
  {
    id: 1,
    title: 'Graphic Designer',
    department: 'Design',
    type: 'Full-time',
    location: 'Remote',
    exp: '2 years experience',
    openings: 2,
    featured: false,
    desc: 'We are looking for a talented Graphic Designer to join our growing team. You will be responsible for creating visual concepts that communicate ideas that inspire and inform consumers.',
    skills: ['Adobe Creative Suite', 'Typography', 'Brand Identity', 'Print Design'],
  },
  {
    id: 2,
    title: 'Visual Designer',
    department: 'Design',
    type: 'Full-time',
    location: 'Hybrid',
    exp: '2 years experience',
    openings: null,
    featured: true,
    image: '/job-thumbnail.png',
    desc: 'We need a Visual Designer who can translate complex concepts into clean, compelling visuals. You will work closely with our product and marketing teams.',
    skills: ['Figma', 'Motion Design', 'UI Design', 'Design Systems'],
  },
  {
    id: 3,
    title: 'Art Director',
    department: 'Creative',
    type: 'Full-time',
    location: 'On-site',
    exp: '2 years experience',
    openings: null,
    featured: false,
    desc: 'As Art Director, you will lead our creative team to develop and maintain the visual language of our brand across all channels and touchpoints.',
    skills: ['Creative Direction', 'Team Leadership', 'Brand Strategy', 'Campaign Design'],
  },
  {
    id: 4,
    title: 'Web Designer',
    department: 'Development',
    type: 'Full-time',
    location: 'Remote',
    exp: '2 years experience',
    openings: 6,
    featured: false,
    desc: 'We are hiring a Web Designer to create beautiful, responsive websites and web applications. You will collaborate with developers to bring designs to life.',
    skills: ['HTML/CSS', 'Responsive Design', 'Figma', 'User Experience'],
  },
]

const benefits = [
  { icon: '🏠', title: 'Remote First', desc: 'Work from anywhere in the world with flexible hours.' },
  { icon: '📚', title: 'Learning Budget', desc: '$2,000 annual budget for courses, books, and conferences.' },
  { icon: '🏥', title: 'Health Insurance', desc: 'Comprehensive health, dental, and vision coverage.' },
  { icon: '🎨', title: 'Design Tools', desc: 'All the tools and software you need, paid for by us.' },
]

export default function Jobs() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="pt-20 min-h-screen">
      <section className="bg-[#F4F3FF] py-24 relative overflow-hidden">
        <div className="absolute right-8 top-1/4 w-64 h-64 rounded-full border border-primary/10" />
        <div className="absolute right-20 top-1/3 w-40 h-40 rounded-full border border-primary/10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
              <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
            </div>
            <span className="text-sm text-gray-400">05.</span>
            <span className="text-sm font-medium text-gray-600">We are hiring</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-7xl sm:text-8xl font-black text-dark mb-6 leading-none">Jobs</h1>
              <p className="text-gray-500 mb-8 max-w-md leading-relaxed">
                Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences. Join us!
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-gray-600 font-medium">Available jobs</span>
              </div>
            </div>

            <div className="relative bg-primary rounded-3xl p-8 overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-purple-400/30 rounded-l-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center overflow-hidden">
                    <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-0.5" />
                  </div>
                  <span className="text-white/70 text-xs">Call to action</span>
                </div>
                <h2 className="text-2xl font-black text-white mb-4">We Are Looking for Talented Designers</h2>
                <a
                  href="#listings"
                  className="inline-flex items-center px-5 py-2.5 bg-white text-dark rounded-xl font-semibold text-sm hover:bg-gray-100"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="listings" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="flex flex-col gap-4">
              {jobs.map((job) => (
                <button
                  key={job.id}
                  onClick={() => setSelected(selected?.id === job.id ? null : job)}
                  className={`text-left rounded-2xl p-6 transition-all hover:shadow-md border ${
                    selected?.id === job.id
                      ? 'border-primary bg-primary/5 shadow-md'
                      : job.featured
                      ? 'bg-dark border-dark text-white'
                      : 'bg-white border-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`font-bold text-lg ${job.featured && selected?.id !== job.id ? 'text-white' : 'text-dark'}`}>
                          {job.title}
                        </h3>
                        {job.openings && (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold">
                            {job.openings}
                          </span>
                        )}
                      </div>
                      <p className={`text-sm mb-3 ${job.featured && selected?.id !== job.id ? 'text-white/60' : 'text-gray-400'}`}>
                        {job.exp}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          job.featured && selected?.id !== job.id ? 'bg-white/10 text-white/70' : 'bg-gray-100 text-gray-600'
                        }`}>{job.type}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          job.featured && selected?.id !== job.id ? 'bg-white/10 text-white/70' : 'bg-gray-100 text-gray-600'
                        }`}>{job.location}</span>
                      </div>
                    </div>
                    {job.featured && job.image && selected?.id !== job.id && (
                      <div className="w-20 h-20 rounded-2xl bg-primary/30 overflow-hidden ml-4 flex-shrink-0">
                        <img src={job.image} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <svg
                      width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke={selected?.id === job.id ? '#5468E7' : job.featured ? 'white' : '#374151'}
                      strokeWidth="2"
                      className={`ml-4 flex-shrink-0 transition-transform ${selected?.id === job.id ? 'rotate-90' : ''}`}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>

            <div className="lg:sticky lg:top-28">
              {selected ? (
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-primary font-semibold uppercase tracking-wide">{selected.department}</span>
                  </div>
                  <h2 className="text-3xl font-black text-dark mb-2">{selected.title}</h2>
                  <p className="text-gray-400 text-sm mb-6">{selected.exp} · {selected.type} · {selected.location}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-8">{selected.desc}</p>

                  <h4 className="font-bold text-dark mb-4">Required Skills</h4>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {selected.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="w-full block text-center py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors"
                  >
                    Apply for this role →
                  </Link>
                </div>
              ) : (
                <div className="bg-[#F4F3FF] rounded-3xl p-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5468E7" strokeWidth="2">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    </svg>
                  </div>
                  <h3 className="font-black text-dark text-xl mb-2">Select a position</h3>
                  <p className="text-gray-500 text-sm">Click on any job listing to see the full details and apply.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Why Join Us?</h2>
          <p className="text-white/50 mb-16 max-w-md">We believe in creating an environment where creative people can do their best work.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white/5 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="font-bold text-white mb-2">{b.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
