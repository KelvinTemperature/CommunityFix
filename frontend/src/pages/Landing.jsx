import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin, Camera, BarChart2, Shield,
  CheckCircle, ArrowRight, Users, Zap,
  Clock, Tag, ThumbsUp, Mail, ExternalLink
} from 'lucide-react'
import { getPublicReports } from '../api/reports'
import badRoad from '../assets/hero/damagedRoad.jpg'
import flooding from '../assets/hero/flooding.jpg'
import wasteDump from '../assets/hero/wastedumping.jpg'
import poorInfrastructure from '../assets/hero/poorinstructure.jpg'
import powerIssue from '../assets/hero/power.jpg'
import waterSupply from '../assets/hero/waterSupply.jpg'

// Free Unsplash images — community infrastructure issues
const HERO_SLIDES = [
  {
    url: badRoad,
    label: 'Damaged Roads',
  },
  {
    url: flooding,
    label: 'Flooding',
  },
  {
    url: wasteDump,
    label: 'Waste Dumping',
  },
  {
    url: poorInfrastructure,
    label: 'Poor Infrastructure',
  },
  {
    url: powerIssue,
    label: 'Power Issues',
  },
  {
    url: waterSupply,
    label: 'Water Supply',
  },
]

const features = [
  {
    icon: Camera,
    title: 'Photo Reporting',
    description: 'Upload a photo of the issue directly from your phone or computer as evidence.',
  },
  {
    icon: MapPin,
    title: 'GPS Location',
    description: 'Automatically captures your exact location so authorities know where to go.',
  },
  {
    icon: Users,
    title: 'Community Voting',
    description: 'Upvote issues that affect you to help prioritize what gets fixed first.',
  },
  {
    icon: BarChart2,
    title: 'Live Analytics',
    description: 'Track resolution rates, hotspots and response times across your community.',
  },
  {
    icon: Shield,
    title: 'Authority Dashboard',
    description: 'Government agencies get a dedicated dashboard to manage and resolve reports.',
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Citizens get notified as their report status changes from pending to resolved.',
  },
]

const steps = [
  { number: '01', title: 'Spot an issue', description: 'Notice a pothole, broken streetlight, flooding or any infrastructure problem in your community.' },
  { number: '02', title: 'Submit a report', description: 'Open CommunityFix, take a photo, add a description and let GPS capture your location automatically.' },
  { number: '03', title: 'Community upvotes', description: 'Other residents who are affected by the same issue can vote on it to increase its priority.' },
  { number: '04', title: 'Authority responds', description: 'The relevant government agency receives the report, assigns it and updates the status as work progresses.' },
  { number: '05', title: 'Issue resolved', description: 'You get notified when the issue is marked resolved. Your community is better for it.' },
]

const stats = [
  { value: '500+', label: 'Issues Reported' },
  { value: '80%', label: 'Resolution Rate' },
  { value: '3 days', label: 'Avg Response Time' },
  { value: '1,200+', label: 'Active Citizens' },
]

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  under_review: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-orange-100 text-orange-700',
  resolved: 'bg-green-100 text-green-700',
}

const STATUS_LABELS = {
  pending: 'Pending',
  under_review: 'Under Review',
  in_progress: 'In Progress',
  resolved: 'Resolved',
}

const CATEGORY_LABELS = {
  pothole: 'Pothole',
  streetlight: 'Broken Streetlight',
  flooding: 'Flooding / Drainage',
  waste: 'Illegal Dumping / Waste',
  water: 'Water Supply Failure',
  road: 'Broken Road',
  environmental: 'Environmental Hazard',
  facility: 'Abandoned Facility',
  other: 'Other',
}

function XIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export default function Landing() {
  const [reports, setReports] = useState([])
  const [reportsLoading, setReportsLoading] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-advance slides every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const data = await getPublicReports()
        setReports(data.slice(0, 6))
      } catch {
        // fail silently on landing page
      } finally {
        setReportsLoading(false)
      }
    }
    fetchReports()
  }, [])

  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="text-green-600" size={22} />
            <span className="text-xl font-bold text-green-600">CommunityFix</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-600 hover:text-green-600 transition"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-sm font-semibold bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero — full background slideshow */}
      <section className="relative h-[92vh] min-h-[600px] flex items-center justify-center overflow-hidden">

        {/* Slides */}
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${slide.url})`,
              opacity: index === currentSlide ? 1 : 0,
            }}
          />
        ))}

        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
            Report community issues.
            <span className="text-green-400"> Get them fixed.</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            CommunityFix connects citizens with local authorities to report,
            track and resolve infrastructure problems — from potholes to broken
            streetlights — faster than ever before.
          </p>
          <div className="flex items-center justify-center gap-4 mt-10 flex-wrap">
            <Link
              to="/register"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-semibold px-8 py-3.5 rounded-xl transition text-lg"
            >
              Report an Issue
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/login"
              className="flex items-center gap-2 border-2 border-white hover:bg-white hover:text-gray-900 text-white font-semibold px-8 py-3.5 rounded-xl transition text-lg"
            >
              Sign In
            </Link>
          </div>

          {/* Slide indicators */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? 'bg-green-400 w-6 h-2'
                    : 'bg-white/40 hover:bg-white/60 w-2 h-2'
                }`}
              />
            ))}
          </div>

          {/* Current slide label */}
          <p className="text-white/50 text-xs mt-3 tracking-widest uppercase">
            {HERO_SLIDES[currentSlide].label}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-gray-100 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-green-600">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Issues Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              Live from the community
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Real issues. Real people. Real impact.
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              These are actual reports submitted by citizens in your community
              right now. Sign up to report your own.
            </p>
          </div>

          {reportsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-100 rounded-2xl h-72 animate-pulse"
                />
              ))}
            </div>
          ) : reports.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>No reports yet — be the first to report an issue.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
                >
                  {/* Image */}
                  {report.image ? (
                    <img
                      src={report.image}
                      alt={report.title}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                      <MapPin size={32} className="text-gray-300" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1">

                    {/* Status + Category */}
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[report.status]}`}>
                        {STATUS_LABELS[report.status]}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Tag size={11} />
                        {CATEGORY_LABELS[report.category] || report.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">
                      {report.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-500 line-clamp-2 flex-1">
                      {report.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} />
                        {report.address || 'Abuja'}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <ThumbsUp size={11} />
                          {report.vote_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={11} />
                          {new Date(report.created_at).toLocaleDateString('en-NG', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA below issues */}
          {reports.length > 0 && (
            <div className="text-center mt-10">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition"
              >
                Join and report an issue
                <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Everything your community needs
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              A complete platform for citizens and government agencies to
              work together on community infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={20} className="text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How it works</h2>
            <p className="text-gray-500 mt-3">
              From spotting a problem to seeing it fixed — in five simple steps.
            </p>
          </div>
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={step.number} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 bg-green-200 flex-1 mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold text-gray-800 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is It For */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Built for everyone</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Users size={20} className="text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-3">For Citizens</h3>
              <ul className="space-y-2">
                {[
                  'Report issues in under 2 minutes',
                  'Track the status of your report',
                  'Vote on issues that affect you',
                  'See all community issues on a map',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle size={15} className="text-green-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Shield size={20} className="text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-3">For Authorities</h3>
              <ul className="space-y-2">
                {[
                  'Centralized dashboard for all reports',
                  'Filter by category, status and location',
                  'Update report status with notes',
                  'Analytics on resolution rates and hotspots',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle size={15} className="text-green-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-green-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to fix your community?
          </h2>
          <p className="text-green-100 mt-3 text-lg">
            Join thousands of citizens making their communities better,
            one report at a time.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8 flex-wrap">
            <Link
              to="/register"
              className="flex items-center gap-2 bg-white hover:bg-gray-100 text-green-700 font-semibold px-6 py-3 rounded-xl transition"
            >
              Create Free Account
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/login"
              className="text-white border border-green-400 hover:border-white font-semibold px-6 py-3 rounded-xl transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="flex items-center gap-2">
            <MapPin className="text-green-600" size={18} />
            <span className="font-bold text-green-600">CommunityFix</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a
              href="mailto:communityfix@gmail.com"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 transition"
            >
              <Mail size={16} />
              communityfix@gmail.com
            </a>
            <a
              href="https://x.com/community5Fix"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 transition"
            >
              <XIcon size={15} />
              @community5Fix
            </a>
            <a
              href="https://www.linkedin.com/company/communityfix"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 transition"
            >
              <ExternalLink size={16} />
              LinkedIn
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} CommunityFix. Built for communities across Nigeria.
          </p>
        </div>
      </footer>

    </div>
  )
}