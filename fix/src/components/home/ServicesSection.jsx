import { useState } from 'react'
import SectionLabel from './SectionLabel'
import { useCountUp, useInView } from './useHomeAnimations'

const services = [
  { id: 'strategy', label: 'Strategy', icon: '/icon-strategy.png', color: '#DBEAFE', active: false },
  { id: 'branding', label: 'Branding', icon: '/icon-branding.png', color: '#5468E7', active: true },
  { id: 'interactive', label: 'Interactive', icon: '/icon-interactive.png', color: '#FED7AA', active: false },
  { id: 'communicate', label: 'Communicate', icon: '/icon-communicate.png', color: '#FBCFE8', active: false },
]

export default function ServicesSection() {
  const [activeService, setActiveService] = useState('branding')
  const [statsRef, statsInView] = useInView(0.3)
  const projectsCount = useCountUp(68, 1500, statsInView)

  return (
    <section className="bg-[#F4F3FF] relative overflow-hidden py-24">
      <div className="absolute top-12 left-12 w-40 h-40 rounded-full border border-primary/10" />
      <div className="absolute bottom-24 right-16 w-32 h-32 rounded-full border border-primary/10" />
      <div className="absolute bottom-16 right-24 w-20 h-20 rounded-full border border-primary/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel num="02." label="What We Do" />
        <div className="flex items-start justify-between mb-12 gap-4">
          <h2 className="text-4xl sm:text-5xl font-black text-dark leading-tight max-w-lg">
            We Make Designs that<br />
            Lead and Inpire.
          </h2>
          <div className="hidden sm:flex gap-3 mt-2">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-primary hover:text-primary">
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

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:items-end">
            {services.map((svc) => (
              <button
                key={svc.id}
                onClick={() => setActiveService(svc.id)}
                className={`relative flex flex-col items-center gap-4 rounded-2xl transition-all duration-300 z-10 p-6 ${
                  activeService === svc.id
                    ? 'bg-primary text-white shadow-xl shadow-primary/30 lg:-mt-8 lg:py-10'
                    : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: activeService === svc.id ? 'rgba(255,255,255,0.2)' : svc.color }}
                >
                  <img src={svc.icon} alt={svc.label} className="w-10 h-10 object-contain" />
                </div>
                <span className={`font-semibold text-sm ${activeService === svc.id ? 'text-white' : 'text-primary'}`}>
                  {svc.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#FFC7DF]" />
              <img
                src="/phone-mockup-cropped.png"
                alt="Services illustration"
                className="relative w-full max-w-xs mx-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>
          <div ref={statsRef}>
            <SectionLabel num="03." label="Achievement" />
            <h3 className="text-3xl sm:text-4xl font-black text-dark mb-8 leading-tight">
              A design team building a curated marketplace for UI designers.
            </h3>
            <div className="flex gap-12">
              <div>
                <div className="text-6xl font-black text-primary leading-none">{projectsCount}</div>
                <p className="text-gray-600 mt-2 flex items-center gap-2">
                  <span>😎</span> Successful Projects
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-8">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-primary' : 'bg-gray-200'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
