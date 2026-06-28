import { Link } from 'react-router-dom'
import SectionLabel from './SectionLabel'

const jobListings = [
  { id: 1, title: 'Graphic Designer', exp: '2 years experience', openings: 2, featured: false },
  { id: 2, title: 'Visual Designer', exp: '2 years experience', openings: null, featured: true, image: '/job-thumbnail.png' },
  { id: 3, title: 'Art Director', exp: '2 years experience', openings: null, featured: false },
  { id: 4, title: 'Web Designer', exp: '2 years experience', openings: 6, featured: false },
]

export default function JobsSection() {
  return (
    <section id="jobs" className="py-24 bg-[#F4F3FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative">
          <div className="absolute left-1/3 top-1/4 w-48 h-48 rounded-full border border-primary/10 pointer-events-none" />

          <div>
            <SectionLabel num="05." label="We are hiring" />
            <h2 className="text-6xl sm:text-7xl font-black text-dark mb-6">Jobs</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-xs">
              Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
            </p>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center group-hover:bg-primary-dark transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-gray-600 font-medium text-sm">Available jobs</span>
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            {jobListings.map((job) => (
              <div
                key={job.id}
                className={`rounded-2xl p-6 transition-all hover:shadow-md cursor-pointer ${
                  job.featured
                    ? 'bg-dark text-white flex items-center justify-between'
                    : 'bg-white text-gray-900'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className={`font-bold text-lg ${job.featured ? 'text-white' : 'text-dark'}`}>
                      {job.title}
                    </h3>
                    {job.openings && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold">
                        {job.openings}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mb-4 ${job.featured ? 'text-white/60' : 'text-gray-400'}`}>
                    {job.exp}
                  </p>
                  <Link to="/jobs" className={`flex items-center ${job.featured ? 'text-white' : 'text-gray-700'}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
                {job.featured && job.image && (
                  <div className="w-24 h-24 rounded-2xl bg-primary/30 overflow-hidden flex-shrink-0">
                    <img src={job.image} alt={job.title} className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
