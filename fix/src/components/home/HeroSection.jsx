import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-20 bg-white overflow-hidden flex items-center">
      <div className="absolute top-24 right-48 w-56 h-56 rounded-full border-2 border-gray-100 opacity-60" />
      <div className="absolute top-32 right-56 w-36 h-36 rounded-full border border-gray-100 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
          <div className="z-10">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-dark leading-[1.05] mb-6 tracking-tight">
              Stand Out<br />
              from The<br />
              <span className="relative">Crowd.</span>
            </h1>
            <p className="text-gray-500 text-base lg:text-lg mb-10 max-w-md leading-relaxed">
              Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-7 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
            >
              Recent Work
            </Link>
            <div className="flex items-center gap-3 mt-16 text-gray-400">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5468E7" strokeWidth="2.5">
                  <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-sm font-medium">
                <span className="hidden lg:inline">Scroll down</span>
                <span className="lg:hidden">Swipe down to explore</span>
              </span>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-4 bg-secondary/60 rounded-3xl" />
              <img
                src="/hero-monitor.png"
                alt="3D Design Illustration"
                className="relative w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
