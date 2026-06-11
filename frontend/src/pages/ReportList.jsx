import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { Search, Plus, Filter } from 'lucide-react'
import { getReports } from '../api/reports'
import ReportCard from '../components/ReportCard'

const CATEGORIES = [
  { value: '', label: 'All Categories' },
  { value: 'pothole', label: 'Pothole' },
  { value: 'streetlight', label: 'Broken Streetlight' },
  { value: 'flooding', label: 'Flooding / Drainage' },
  { value: 'waste', label: 'Illegal Dumping / Waste' },
  { value: 'water', label: 'Water Supply Failure' },
  { value: 'road', label: 'Broken Road' },
  { value: 'environmental', label: 'Environmental Hazard' },
  { value: 'facility', label: 'Abandoned Facility' },
  { value: 'other', label: 'Other' },
]

const STATUSES = [
  { value: '', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
]

export default function ReportList() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true)
      try {
        const params = {}
        if (search) params.search = search
        if (category) params.category = category
        if (status) params.status = status
        const data = await getReports(params)
        setReports(data)
      } catch {
        toast.error('Failed to load reports')
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [search, category, status])

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Community Reports</h1>
          <p className="text-sm text-gray-500 mt-1">
            {reports.length} issue{reports.length !== 1 ? 's' : ''} reported
          </p>
        </div>
        <Link
          to="/reports/create"
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition"
        >
          <Plus size={18} />
          Report Issue
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">

        {/* Search Input */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports..."
              className="w-full border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition
              ${showFilters
                ? 'bg-green-50 border-green-500 text-green-700'
                : 'border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        {/* Filter Dropdowns */}
        {showFilters && (
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            {(category || status) && (
              <button
                onClick={() => { setCategory(''); setStatus('') }}
                className="col-span-2 text-sm text-red-500 hover:underline text-left"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Reports */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 h-28 animate-pulse"
            />
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg font-medium">No reports found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters</p>
          <Link
            to="/reports/create"
            className="mt-4 inline-block text-green-600 hover:underline text-sm font-medium"
          >
            Submit the first report
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}

    </div>
  )
}