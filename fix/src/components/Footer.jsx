import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative bg-primary rounded-3xl overflow-hidden">
          <div className="absolute top-8 left-8 w-32 h-32 rounded-full border border-white/10" />
          <div className="absolute top-16 left-16 w-20 h-20 rounded-full border border-white/10" />
          <div className="absolute -bottom-8 right-1/3 w-40 h-40 rounded-full border border-white/10" />

          <div className="relative text-center px-10 pt-14 pb-10 lg:pt-16">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center mx-auto mb-5 overflow-hidden">
              <img src="/logo-symbol.png" alt="" className="w-full h-full object-contain p-1" />
            </div>
            <p className="text-sm text-white/70 mb-4 flex items-center justify-center gap-2">
              <span>👋</span> Say hello
            </p>
            <h2 className="text-2xl lg:text-3xl font-black text-white leading-tight max-w-md mx-auto">
              A design team building a curated marketplace for UI designers.
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/20 border-t border-white/20">
            <div className="p-10 lg:p-14">
              <h3 className="text-3xl lg:text-4xl font-black text-white leading-tight">
                Let's talk<br />
                about your<br />
                next project
              </h3>
            </div>

            <div className="p-10 lg:p-14 flex items-center justify-between gap-6">
              <div className="flex flex-col gap-3">
                <img src="/speech-bubble.png" alt="" className="w-9 h-9 object-contain" />
                <p className="text-white font-semibold text-lg lg:text-xl max-w-xs">
                  Invest in your designs today!
                </p>
              </div>
              <Link
                to="/contact"
                aria-label="Contact us about your project"
                className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-white/40 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center mb-4">
            <img src="/logo.png" alt="Folio" className="h-8 w-auto object-contain" />
          </Link>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>
        </div>

        <div className="flex justify-center gap-8 mb-10">
          {[
            { to: '/#about', label: 'About' },
            { to: '/work', label: 'Work' },
            { to: '/services', label: 'Services' },
            { to: '/jobs', label: 'Jobs' },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400">© 2020, UI8 LLC.</p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-primary font-medium">Follow us</span>
            <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95 29 29 0 0 0 .46-5.29 29 29 0 0 0-.46-5.44z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
