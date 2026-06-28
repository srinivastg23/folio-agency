import { useParams, Link } from 'react-router-dom'

const caseStudies = {
  'bento-3d': {
    tag: 'Featured Product',
    title: 'Bento.',
    subtitle: 'Drag & Drop 3D Visual Design System.',
    heroImage: '/case-hero-monitor.png',
    heroBg: 'transparent',
    badges: ['Global Digital Agency of Record', '5 Years of Digital Marketing Excellence'],
    overview: {
      title: 'The First Fully Editable, 3D Visual Design System.',
      desc: 'Effortlessly combine different elements to create compelling compositions that will surely help you tell a better story for your landing pages, websites, portfolios, presentations, and more in just a matter of minutes.',
      highlight: '🔥 The number of applications and use cases is nearly endless.',
      features: ['Fully Editable', 'High Resolution'],
      featureIcons: ['/icon-interactive.png', '/icon-communicate.png'],
    },
    stats: [
      { num: '20', label: 'Pre-build Scenes 🔥' },
      { num: '40+', label: 'Scene Objects' },
    ],
    statDesc: 'Bento is the first fully editable, 3D visual design system with global auto-updatable style guides built right in Figma.',
    tabs: ['Overview', 'Features', 'Highlights', 'Compatibility'],
    featureImage: '/laptop-scene.png',
    visual: {
      num: '80+',
      label: 'UI Elements',
      title: 'Evolving the look & feel.',
      desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
      features: [
        { icon: '/icon-communicate.png', text: 'Auto-updatable Global Styleguide' },
        { icon: '/icon-interactive.png', text: 'The number of applications and use cases is nearly endless.' },
        { icon: '/icon-communicate.png', text: 'Auto-updatable Global Styleguide' },
      ],
    },
    ctaImage: '/hiring-phone-bento.png',
    ctaTitle: 'Auto-Updatable Global Styleguide',
    related: [
      { id: 'bento-vol2', title: 'Bento Vol. 2', image: '/bento-vol2.png', bg: '#E5D4F5' },
      { id: 'bento-vol3', title: 'Bento Vol. 3', image: '/bento-vol3.png', bg: '#CDE7F7' },
    ],
  },
}

const defaultStudy = {
  tag: 'Featured Product',
  title: 'Bento.',
  subtitle: 'Drag & Drop 3D Visual Design System.',
  heroImage: '/case-hero-monitor.png',
  heroBg: 'transparent',
  badges: ['Global Digital Agency of Record', '5 Years of Digital Marketing Excellence'],
  overview: {
    title: 'The First Fully Editable, 3D Visual Design System.',
    desc: 'Effortlessly combine different elements to create compelling compositions that will surely help you tell a better story for your landing pages, websites, portfolios, presentations, and more in just a matter of minutes.',
    highlight: '🔥 The number of applications and use cases is nearly endless.',
    features: ['Fully Editable', 'High Resolution'],
    featureIcons: ['/icon-interactive.png', '/icon-communicate.png'],
  },
  stats: [
    { num: '20', label: 'Pre-build Scenes 🔥' },
    { num: '40+', label: 'Scene Objects' },
  ],
  statDesc: 'Bento is the first fully editable, 3D visual design system with global auto-updatable style guides built right in Figma.',
  tabs: ['Overview', 'Features', 'Highlights', 'Compatibility'],
  featureImage: '/laptop-scene.png',
  visual: {
    num: '80+',
    label: 'UI Elements',
    title: 'Evolving the look & feel.',
    desc: 'Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.',
    features: [
      { icon: '/icon-communicate.png', text: 'Auto-updatable Global Styleguide' },
      { icon: '/icon-interactive.png', text: 'The number of applications and use cases is nearly endless.' },
      { icon: '/icon-communicate.png', text: 'Auto-updatable Global Styleguide' },
    ],
  },
  ctaImage: '/hiring-phone-bento.png',
  ctaTitle: 'Auto-Updatable Global Styleguide',
  related: [
    { id: 'bento-3d', title: 'Bento 3D Illustration', image: '/bento-3d-illustration.png', bg: '#FFD89C' },
    { id: 'bento-vol3', title: 'Bento Vol. 3', image: '/bento-vol3.png', bg: '#CDE7F7' },
  ],
}

export default function CaseStudy() {
  const { slug } = useParams()
  const study = caseStudies[slug] || defaultStudy

  return (
    <div className="pt-20 min-h-screen">
      <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
        <svg className="absolute top-8 left-1/3 opacity-20 pointer-events-none" width="200" height="200" viewBox="0 0 200 200" fill="none">
          <path d="M100 10 Q150 50 100 100 Q50 150 100 190" stroke="#F472B6" strokeWidth="2" fill="none" />
          <path d="M80 20 Q140 60 90 110 Q40 160 90 195" stroke="#F472B6" strokeWidth="1.5" fill="none" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-12">
            <Link
              to="/work"
              aria-label="Back to work"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-600 hover:border-primary hover:text-primary transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              to="/work"
              aria-label="Next project"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white hover:bg-primary-dark transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold mb-6">
                {study.tag}
              </span>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-dark mb-4 leading-none">
                {study.title}
              </h1>
              <p className="text-xl font-bold text-dark mb-8">{study.subtitle}</p>

              <div className="flex flex-wrap gap-6">
                {study.badges.map((badge, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        src={i === 0 ? '/badge-icon-globe.png' : '/badge-icon-marketing.png'}
                        alt=""
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <span className="text-primary text-xs font-semibold">{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className="relative rounded-3xl overflow-hidden p-8 flex items-center justify-center"
                style={{ background: study.heroBg, minHeight: 340 }}
              >
                <img
                  src={study.heroImage}
                  alt={study.title}
                  className="w-full h-72 object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-full w-72 h-72 mx-auto flex items-center justify-center overflow-hidden bg-secondary/30">
                <img src="/bento-vol2.png" alt="Overview" className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-center gap-2 mt-6">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={`rounded-full transition-all ${i === 1 ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-gray-200'}`} />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-gray-400 text-sm">01</span>
                <span className="text-primary text-sm font-semibold">Overview</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-dark mb-6 leading-tight">
                {study.overview.title}
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {study.overview.desc}
              </p>
              <p className="font-bold text-dark text-sm mb-8">{study.overview.highlight}</p>

              <div className="grid grid-cols-2 gap-4">
                {study.overview.features.map((feat, i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-5 text-center">
                    <div className="w-14 h-14 rounded-full mx-auto mb-3 overflow-hidden flex items-center justify-center"
                      style={{ background: i === 0 ? '#FED7AA' : '#FBCFE8' }}>
                      <img src={study.overview.featureIcons[i]} alt={feat} className="w-8 h-8 object-contain" />
                    </div>
                    <p className="text-primary font-semibold text-sm">{feat}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-navy relative overflow-hidden">
        <div className="absolute left-0 top-1/4 w-56 h-56 rounded-full border border-white/5" />
        <div className="absolute left-8 top-1/4 translate-y-8 w-36 h-36 rounded-full border border-white/5" />

        <div className="absolute top-0 right-0 w-2/5 h-full bg-[#2C2C52] clip-right" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-7 h-7 rounded-lg bg-primary/50 flex items-center justify-center overflow-hidden">
              <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
            </div>
            <span className="text-white/50 text-sm">02.</span>
            <span className="text-white/70 text-sm">Folio Agency</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-16">By the Numbers.</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mb-16">
            {study.stats.map((stat, i) => (
              <div key={i}>
                <div className="text-7xl sm:text-8xl font-black text-white mb-3">{stat.num}</div>
                <p className="text-white/60 font-medium">{stat.label}</p>
                <div className="w-full h-px bg-white/10 mt-6 mb-6" />
                <p className="text-white/40 text-sm leading-relaxed">{study.statDesc}</p>
                <button className="flex items-center gap-3 mt-6 group">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center group-hover:bg-primary-dark">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-white/70 text-sm">Download</span>
                </button>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="flex gap-8 border-b border-white/10 mb-0 overflow-x-auto">
              {study.tabs.map((tab, i) => (
                <button
                  key={tab}
                  className={`pb-3 text-sm font-medium whitespace-nowrap transition-colors ${
                    i === 1 ? 'text-white border-b-2 border-white -mb-px' : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 relative">
            <div className="rounded-3xl overflow-hidden" style={{ minHeight: 360 }}>
              <img src={study.featureImage} alt="Features" className="w-full h-[360px] object-cover" />
            </div>
            <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F4F3FF] relative overflow-hidden">
        <div className="absolute top-8 left-8 w-48 h-48 rounded-full border border-primary/10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-gray-400 text-sm">03</span>
                <span className="text-primary text-sm font-semibold">Visual Identity</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-dark mb-6 leading-tight">
                {study.visual.title}
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-10">{study.visual.desc}</p>
              <div className="flex items-end gap-2">
                <span className="text-6xl font-black text-primary leading-none">{study.visual.num}</span>
              </div>
              <p className="text-dark font-semibold mt-2 flex items-center gap-4">
                {study.visual.label}
                <span className="text-primary">—</span>
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm">
              {study.visual.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden"
                    style={{ background: i === 0 ? '#FBCFE8' : i === 1 ? '#E5E7EB' : '#FED7AA' }}
                  >
                    <img src={feat.icon} alt="" className="w-7 h-7 object-contain" />
                  </div>
                  <p className="text-dark font-semibold text-sm leading-snug mt-2">{feat.text}</p>
                </div>
              ))}
              <button className="w-full mt-4 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-primary rounded-3xl overflow-hidden min-h-[360px] flex items-center">
            <div className="absolute right-0 top-0 bottom-0 w-2/5 bg-pink-300/40 rounded-l-[60px]" />
            <div className="absolute left-4 sm:left-10 bottom-0 top-0 w-48 sm:w-60 flex items-end">
              <img src={study.ctaImage} alt="CTA" className="w-full h-[95%] object-contain object-bottom" />
            </div>
            <div className="relative ml-auto w-full lg:w-3/5 p-10 lg:p-16">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-white/50 text-sm">04</span>
                <span className="text-white/70 text-sm">Call to action</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-8 leading-tight">
                {study.ctaTitle}
              </h2>
              <button className="px-6 py-3 bg-white text-dark rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors">
                Download Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
              <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
            </div>
            <span className="text-sm text-gray-400">04.</span>
            <span className="text-sm font-medium text-primary">You may also like</span>
          </div>
          <div className="flex items-center justify-between mb-8 gap-4">
            <h2 className="text-4xl sm:text-5xl font-black text-dark">Recent Works</h2>
            <Link to="/work" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <p className="text-gray-500 text-sm mb-12 max-w-md">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {study.related.map((item) => (
              <Link key={item.id} to={`/work/${item.id}`} className="group block">
                <div
                  className="relative overflow-hidden rounded-3xl h-64 flex items-center justify-center mb-4"
                  style={{ background: item.bg }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.tag && (
                    <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-primary text-white text-xs font-semibold">
                      {item.tag}
                    </span>
                  )}
                  <div className="absolute right-4 bottom-4 w-10 h-10 rounded-full border-2 border-white/60 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#232340" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-black text-dark text-xl group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
