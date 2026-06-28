import { Link } from 'react-router-dom'
import SectionLabel from './SectionLabel'

const projects = [
  {
    id: 'sapiens-character',
    tag: 'Featured Product',
    title: 'Sapiens: The Free Character Builder App.',
    desc: 'Beautiful library of modular, component-based character illustrations free to use for all your personal or client projects.',
    image: '/sapiens-character.png',
    bg: '#CDE7F7',
    featured: true,
  },
  {
    id: 'bento-vol2',
    title: 'Bento Vol. 2',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/bento-vol2.png',
    bg: '#E5D4F5',
  },
  {
    id: 'bento-3d',
    title: 'Bento 3D Illustration',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/bento-3d-illustration.png',
    bg: '#FFD89C',
  },
  {
    id: 'bento-vol3',
    title: 'Bento Vol. 3',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/bento-vol3.png',
    bg: '#CDE7F7',
  },
  {
    id: 'sapiens-man',
    title: 'Sapiens: Man',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    image: '/sapiens-man.png',
    bg: '#FBC4D7',
  },
]

export default function WorkSection() {
  return (
    <section id="work" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute right-0 top-32 opacity-5 pointer-events-none">
        <img src="/avatar.png" alt="" className="w-64" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel num="04." label="Famous Projects" />
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-dark">
            Our Partnerships
          </h2>
          <Link
            to="/contact"
            className="px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors"
          >
            Contact Us
          </Link>
        </div>
        <p className="text-gray-500 mb-16 max-w-md">
          Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-white text-xs font-semibold mb-6">
              Featured Product
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-dark mb-4 leading-tight">
              {projects[0].title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              {projects[0].desc}
            </p>
            <Link
              to={`/work/${projects[0].id}`}
              className="inline-flex items-center gap-2 self-start"
            >
              <div className="w-12 h-12 rounded-full bg-dark flex items-center justify-center">
                <span className="text-white text-xs font-medium">view</span>
              </div>
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="relative group cursor-pointer overflow-hidden rounded-3xl" style={{ background: projects[0].bg }}>
              <img
                src={projects[0].image}
                alt={projects[0].title}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <Link
                to={`/work/${projects[0].id}`}
                className="absolute right-6 bottom-6 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative mt-4">
          <svg
            className="hidden lg:block absolute -z-10 pointer-events-none"
            style={{ top: '-40px', left: '38%', width: '62%', height: '780px' }}
            viewBox="0 0 700 800"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 40 C 60 0, 90 70, 50 110 C 10 150, -10 90, 20 60 M 30 380 C 120 280, 220 480, 340 380 C 460 280, 420 460, 520 500 C 620 540, 600 420, 680 460 C 720 480, 700 520, 690 560"
              stroke="#C9CCF5"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-20">
            {/* Bento 3D Illustration — left, lower */}
            <div className="lg:pt-24">
              <h3 className="font-black text-dark text-xl mb-5">{projects[2].title}</h3>
              <div className="relative group cursor-pointer">
                <div
                  className="relative overflow-hidden rounded-3xl aspect-square"
                  style={{ background: projects[2].bg }}
                >
                  <img
                    src={projects[2].image}
                    alt={projects[2].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <Link
                  to={`/work/${projects[2].id}`}
                  className="absolute -right-5 bottom-10 w-11 h-11 rounded-full border-2 border-dark bg-white flex items-center justify-center text-dark hover:bg-dark hover:text-white hover:border-dark transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mt-6 max-w-xs">{projects[2].desc}</p>
            </div>

            {/* Bento Vol. 2 — right, higher */}
            <div>
              <h3 className="font-black text-dark text-xl mb-5">{projects[1].title}</h3>
              <div className="relative group cursor-pointer">
                <div
                  className="relative overflow-hidden rounded-3xl aspect-square"
                  style={{ background: projects[1].bg }}
                >
                  <img
                    src={projects[1].image}
                    alt={projects[1].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <Link
                  to={`/work/${projects[1].id}`}
                  className="absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border-2 border-dark bg-white flex items-center justify-center text-dark hover:bg-dark hover:text-white hover:border-dark transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mt-6 max-w-xs">{projects[1].desc}</p>
            </div>

            {/* Sapiens: Man — left, even lower */}
            <div className="lg:pt-16">
              <h3 className="font-black text-dark text-xl mb-5">{projects[4].title}</h3>
              <div className="relative group cursor-pointer">
                <div
                  className="relative overflow-hidden rounded-3xl aspect-square"
                  style={{ background: projects[4].bg }}
                >
                  <img
                    src={projects[4].image}
                    alt={projects[4].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <Link
                  to={`/work/${projects[4].id}`}
                  className="absolute -right-5 bottom-10 w-11 h-11 rounded-full border-2 border-dark bg-white flex items-center justify-center text-dark hover:bg-dark hover:text-white hover:border-dark transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mt-6 max-w-xs">{projects[4].desc}</p>
            </div>

            {/* Bento Vol. 3 — right, higher than Sapiens: Man */}
            <div className="lg:-mt-10">
              <h3 className="font-black text-dark text-xl mb-5">{projects[3].title}</h3>
              <div className="relative group cursor-pointer">
                <div
                  className="relative overflow-hidden rounded-3xl aspect-square"
                  style={{ background: projects[3].bg }}
                >
                  <img
                    src={projects[3].image}
                    alt={projects[3].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <Link
                  to={`/work/${projects[3].id}`}
                  className="absolute -right-5 bottom-10 w-11 h-11 rounded-full border-2 border-dark bg-white flex items-center justify-center text-dark hover:bg-dark hover:text-white hover:border-dark transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mt-6 max-w-xs">{projects[3].desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
