import { Link } from 'react-router-dom'

export default function HiringCTA() {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-primary rounded-3xl overflow-hidden min-h-[420px] flex items-center">
          <div className="absolute right-0 top-0 bottom-0 w-2/5 bg-purple-400/40 rounded-l-[60px]" />

          <div className="absolute left-4 sm:left-10 bottom-0 top-0 w-56 sm:w-72 lg:w-80 flex items-end">
            <img src="/hiring-phone-bento.png" alt="Mobile App" className="w-full h-[105%] object-contain object-bottom drop-shadow-2xl" />
          </div>

          <div className="relative ml-auto w-full lg:w-3/5 p-10 lg:p-16">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center overflow-hidden">
                <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
              </div>
              <span className="text-white/70 text-sm">05.</span>
              <span className="text-white/70 text-sm">Call to action</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-8">
              We Are<br />
              Looking for<br />
              Talented<br />
              Designers
            </h2>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-dark rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
