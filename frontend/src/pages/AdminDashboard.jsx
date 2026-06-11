import { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import {
  FileText, Clock, CheckCircle,
  AlertCircle, Filter, ChevronDown
} from 'lucide-react'
import { getReports } from '../api/reports'
import { updateReportStatus } from '../api/agencies'
import StatusBadge from '../components/StatusBadge'
import StatCard from '../components/StatCard'

const STATUSES = ['pending', 'under_review', 'in_progress', 'resolved']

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

const STATUS_FILTERS = [
  { value: '', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
]

const PIE_COLORS = ['#f59e0b', '#3b82f6', '#f97316', '#22c55e']

export default function AdminDashboard() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [noteMap, setNoteMap] = useState({})
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true)
      try {
        const params = {}
        if (category) params.category = category
        if (statusFilter) params.status = statusFilter
        const data = await getReports(params)
        setReports(data)
      } catch {
        toast.error('Failed to load reports')
      } finally {
        setLoading(false)
      }
    }
    fetchReports()
  }, [category, statusFilter])

  const handleStatusUpdate = async (reportId, newStatus) => {
    setUpdatingId(reportId)
    try {
      await updateReportStatus(reportId, newStatus, noteMap[reportId] || '')
      setReports((prev) =>
        prev.map((r) => r.id === reportId ? { ...r, status: newStatus } : r)
      )
      toast.success('Status updated')
      setExpandedId(null)
    } catch {
      toast.error('Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  // Stats
  const total = reports.length
  const pending = reports.filter(r => r.status === 'pending').length
  const inProgress = reports.filter(r => r.status === 'in_progress').length
  const resolved = reports.filter(r => r.status === 'resolved').length

  // Pie chart data
  const pieData = [
    { name: 'Pending', value: pending },
    { name: 'Under Review', value: reports.filter(r => r.status === 'under_review').length },
    { name: 'In Progress', value: inProgress },
    { name: 'Resolved', value: resolved },
  ].filter(d => d.value > 0)

  // Bar chart — reports per category
  const categoryCount = CATEGORIES.slice(1).map(cat => ({
    name: cat.label.split(' ')[0],
    count: reports.filter(r => r.category === cat.value).length
  })).filter(c => c.count > 0)

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage and resolve community reports
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Reports" value={total} color="bg-blue-500" icon={FileText} />
        <StatCard label="Pending" value={pending} color="bg-yellow-500" icon={Clock} />
        <StatCard label="In Progress" value={inProgress} color="bg-orange-500" icon={AlertCircle} />
        <StatCard label="Resolved" value={resolved} color="bg-green-500" icon={CheckCircle} />
      </div>

      {/* Charts */}
      {reports.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Reports by Status</h2>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Reports by Category</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={categoryCount}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Filter size={16} className="text-gray-400" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {CATEGORIES.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {STATUS_FILTERS.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          {(category || statusFilter) && (
            <button
              onClick={() => { setCategory(''); setStatusFilter('') }}
              className="text-sm text-red-500 hover:underline"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            All Reports
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({reports.length})
            </span>
          </h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading reports...</div>
        ) : reports.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No reports found</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {reports.map((report) => (
              <div key={report.id} className="p-4 space-y-3">

                {/* Report Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-800 truncate">
                        {report.title}
                      </span>
                      <StatusBadge status={report.status} />
                      <span className="text-xs text-gray-400 capitalize">
                        {report.category}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {report.address || 'No address'} •{' '}
                      {report.reported_by?.username} •{' '}
                      {new Date(report.created_at).toLocaleDateString()} •{' '}
                      {report.vote_count} votes
                    </div>
                  </div>

                  {/* Expand Toggle */}
                  <button
                    onClick={() =>
                      setExpandedId(expandedId === report.id ? null : report.id)
                    }
                    className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700 font-medium flex-shrink-0"
                  >
                    Manage
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${expandedId === report.id ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>

                {/* Expanded Management Panel */}
                {expandedId === report.id && (
                  <div className="bg-gray-50 rounded-xl p-4 space-y-3">

                    {/* Note */}
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        Note (optional)
                      </label>
                      <input
                        type="text"
                        value={noteMap[report.id] || ''}
                        onChange={(e) =>
                          setNoteMap((prev) => ({
                            ...prev,
                            [report.id]: e.target.value,
                          }))
                        }
                        placeholder="Add a note about this status change..."
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>

                    {/* Status Buttons */}
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-2">
                        Update Status
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {STATUSES.map((s) => (
                          <button
                            key={s}
                            onClick={() => handleStatusUpdate(report.id, s)}
                            disabled={updatingId === report.id || report.status === s}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition
                              ${report.status === s
                                ? 'bg-green-100 text-green-700 cursor-default'
                                : 'bg-white border border-gray-300 text-gray-600 hover:border-green-500 hover:text-green-600'
                              } disabled:opacity-50`}
                          >
                            {updatingId === report.id ? 'Updating...' : s.replace('_', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}