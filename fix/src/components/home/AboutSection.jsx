import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionLabel from './SectionLabel'

const timelineYears = [
  { year: '2017', text: 'Agency was founded with a mission to create beautiful design products.' },
  { year: '2018', text: 'We expanded our team and launched our first design marketplace product.' },
  { year: '2019', text: 'Reached 10,000 designers in our growing community worldwide.' },
  { year: '2020', text: 'Launched Bento, our flagship 3D design system, loved by thousands.' },
  { year: '2021', text: 'Partnered with top agencies globally to deliver world-class experiences.' },
]

export default function AboutSection() {
  const [activeYear, setActiveYear] = useState('2020')

  return (
    <section id="about" className="bg-dark-navy relative overflow-hidden">
      <div className="absolute left-0 top-1/3 w-64 h-64 rounded-full border border-white/5" />
      <div className="absolute left-8 top-1/3 translate-y-8 w-40 h-40 rounded-full border border-white/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-0">
        <SectionLabel num="01" label="Who We Are" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
          <div>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-0">
              We Make Designs that<br />
              Lead and Inpire.
            </h2>
          </div>
          <div className="flex justify-end items-start gap-4 pt-2">
            <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[160px_1fr] gap-8 items-end">
          <div className="flex lg:flex-col gap-6 lg:gap-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {timelineYears.map((item, i) => (
              <button
                key={item.year}
                onClick={() => setActiveYear(item.year)}
                className={`lg:py-5 flex lg:flex-col items-center lg:items-start gap-2 lg:gap-0 flex-shrink-0 text-left group`}
              >
                {i === timelineYears.findIndex(y => y.year === activeYear) && (
                  <div className="hidden lg:block w-6 h-px bg-white/30 mb-4 self-start" />
                )}
                <span className={`text-sm font-semibold transition-colors ${
                  item.year === activeYear ? 'text-white' : 'text-white/30 group-hover:text-white/60'
                }`}>
                  {item.year}
                </span>
                {item.year === activeYear && (
                  <div className="hidden lg:flex items-center gap-3 mt-2">
                    <div className="w-2 h-2 rounded-full bg-white timeline-dot-active" />
                    <div className="flex-1 h-px bg-white/30" />
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-full max-w-2xl">
              <img
                src="/about-monitor.png"
                alt="Design at work"
                className="w-full object-contain rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-dark-navy py-16 mt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="border-l-4 border-rose-400 pl-8">
              <h3 className="text-white text-xl font-bold mb-3">
                A design team building a curated marketplace for UI designers.
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                4,404 curated design resources to energize your creative workflow. We're a growing family of 334,531 designers and makers from around the world
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors"
              >
                Contact Us
              </Link>
            </div>
            <div className="text-right">
              <div className="text-8xl font-black text-white leading-none">28</div>
              <p className="text-white/60 font-medium mt-2">Bigest Branding</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
