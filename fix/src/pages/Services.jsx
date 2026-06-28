import { Link } from 'react-router-dom'

const services = [
  {
    id: 'strategy',
    icon: '/icon-strategy.png',
    iconBg: '#DBEAFE',
    title: 'Strategy',
    desc: 'We craft tailored strategies that align with your business goals, helping you stand out from competitors and connect with your audience in meaningful ways.',
    features: ['Brand positioning', 'Market research', 'Competitive analysis', 'Content strategy'],
  },
  {
    id: 'branding',
    icon: '/icon-branding.png',
    iconBg: '#EDE9FF',
    title: 'Branding',
    desc: 'From logos to full visual identity systems, we create cohesive brands that communicate your values and leave a lasting impression on your customers.',
    features: ['Logo design', 'Visual identity', 'Brand guidelines', 'Typography system'],
  },
  {
    id: 'interactive',
    icon: '/icon-interactive.png',
    iconBg: '#FED7AA',
    title: 'Interactive',
    desc: 'We build interactive digital experiences — from web apps to animations — that engage users and bring your product to life across all platforms.',
    features: ['Web design', 'UI/UX design', 'Prototyping', 'Motion design'],
  },
  {
    id: 'communicate',
    icon: '/icon-communicate.png',
    iconBg: '#FBCFE8',
    title: 'Communicate',
    desc: 'Effective communication is at the heart of every great design. We help you tell your story clearly across all channels and touchpoints.',
    features: ['Copywriting', 'Social media', 'Email campaigns', 'Presentation design'],
  },
]

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'We start by understanding your business, goals, and target audience through deep research and collaborative workshops.' },
  { num: '02', title: 'Strategy', desc: 'Armed with insights, we develop a tailored strategy that aligns your brand vision with your users\' needs.' },
  { num: '03', title: 'Design', desc: 'Our designers bring the strategy to life with beautiful, functional designs that stand out from the crowd.' },
  { num: '04', title: 'Deliver', desc: 'We deliver polished final assets and support you through launch and beyond to ensure lasting success.' },
]

export default function Services() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="bg-[#F4F3FF] py-24 relative overflow-hidden">
        <div className="absolute top-8 right-8 w-64 h-64 rounded-full border border-primary/10" />
        <div className="absolute top-20 right-20 w-40 h-40 rounded-full border border-primary/10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
              <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
            </div>
            <span className="text-sm text-gray-400">02.</span>
            <span className="text-sm font-medium text-gray-600">What We Do</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-dark leading-tight mb-6">
                We Make<br />Designs that<br />Lead and<br />Inspire.
              </h1>
              <p className="text-gray-500 mb-8 max-w-md leading-relaxed">
                Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
              >
                Get in Touch
              </Link>
            </div>
            <div className="flex justify-center">
              <img src="/laptop-scene.png" alt="Services" className="w-full max-w-md rounded-3xl drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-dark mb-4">Our Services</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              We offer a comprehensive range of design and strategic services to help your business thrive in the digital world.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, i) => (
              <div
                key={svc.id}
                className="group bg-white rounded-3xl p-8 border border-gray-100 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all cursor-pointer"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 overflow-hidden group-hover:scale-110 transition-transform"
                  style={{ background: svc.iconBg }}
                >
                  <img src={svc.icon} alt={svc.title} className="w-10 h-10 object-contain" />
                </div>
                <h3 className="font-black text-dark text-xl mb-3">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{svc.desc}</p>
                <ul className="space-y-2">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-navy relative overflow-hidden">
        <div className="absolute left-0 top-1/3 w-64 h-64 rounded-full border border-white/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-16">Our Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-white/10 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                    <span className="text-primary font-black text-lg">{step.num}</span>
                  </div>
                  <h3 className="font-black text-white text-xl mb-3">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { num: '68', label: 'Successful Projects', emoji: '😎' },
              { num: '28', label: 'Biggest Branding', emoji: '🏆' },
              { num: '334K+', label: 'Designers & Makers', emoji: '👥' },
              { num: '4,404', label: 'Design Resources', emoji: '🎨' },
            ].map((stat) => (
              <div key={stat.label} className="p-8 rounded-3xl bg-[#F4F3FF]">
                <div className="text-4xl sm:text-5xl font-black text-primary mb-2">{stat.num}</div>
                <p className="text-gray-600 font-medium text-sm">{stat.emoji} {stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
