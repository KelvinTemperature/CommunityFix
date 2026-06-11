import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { FileText, Clock, CheckCircle, AlertCircle, Plus } from 'lucide-react'
import { toast } from 'react-hot-toast'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import useAuthStore from '../store/authStore'
import { getReports } from '../api/reports'
import StatCard from '../components/StatCard'
import ReportCard from '../components/ReportCard'

// Fix leaflet default marker icon
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function Dashboard() {
  const { user } = useAuthStore()
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const data = await getReports()
        setReports(data)
      } catch {
        toast.error('Failed to load reports')
      } finally {
        setLoading(false)
      }
    }
    fetchReports()
  }, [])

  // Compute stats
  const total = reports.length
  const pending = reports.filter(r => r.status === 'pending').length
  const inProgress = reports.filter(r => r.status === 'in_progress').length
  const resolved = reports.filter(r => r.status === 'resolved').length

  // Only reports with GPS coords for the map
  const mappableReports = reports.filter(r => r.latitude && r.longitude)

  return (
    <div className="space-y-8">

      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome back, {user?.username} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Here's what's happening in your community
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

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Reports" value={total} color="bg-blue-500" icon={FileText} />
        <StatCard label="Pending" value={pending} color="bg-yellow-500" icon={Clock} />
        <StatCard label="In Progress" value={inProgress} color="bg-orange-500" icon={AlertCircle} />
        <StatCard label="Resolved" value={resolved} color="bg-green-500" icon={CheckCircle} />
      </div>

      {/* Map */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Community Issue Map</h2>
          <p className="text-xs text-gray-400 mt-0.5">All reported issues in your area</p>
        </div>
        <MapContainer
          center={[9.0579, 7.4951]}
          zoom={13}
          style={{ height: '380px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {mappableReports.map(report => (
            <Marker
              key={report.id}
              position={[parseFloat(report.latitude), parseFloat(report.longitude)]}
            >
              <Popup>
                <div className="text-sm">
                  <p className="font-semibold">{report.title}</p>
                  <p className="text-gray-500">{report.status}</p>
                  <a>
                    href={`/reports/${report.id}`}
                    className="text-green-600 hover:underline"
        
                    View Report
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Recent Reports */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800">Recent Reports</h2>
          <Link
            to="/reports"
            className="text-sm text-green-600 hover:underline font-medium"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading reports...</div>
        ) : reports.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p>No reports yet.</p>
            <Link to="/reports/create" className="text-green-600 hover:underline text-sm mt-1 block">
              Be the first to report an issue
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.slice(0, 5).map(report => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        )}
      </div>

    </div>
  )
}