import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { toast } from 'react-hot-toast'
import {
  MapPin, ThumbsUp, Clock, User,
  ArrowLeft, Trash2, Tag, AlertCircle
} from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { getReport, deleteReport } from '../api/reports'
import { toggleVote, getVoteCount } from '../api/votes'
import StatusBadge from '../components/StatusBadge'
import useAuthStore from '../store/authStore'

// Fix leaflet marker
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const PRIORITY_COLORS = {
  low: 'text-gray-500 bg-gray-100',
  medium: 'text-blue-600 bg-blue-50',
  high: 'text-orange-600 bg-orange-50',
  critical: 'text-red-600 bg-red-50',
}

export default function ReportDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()

  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [voteData, setVoteData] = useState({ vote_count: 0, user_voted: false })
  const [voting, setVoting] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchReport()
  }, [id])

  const fetchReport = async () => {
    setLoading(true)
    try {
      const [reportData, voteInfo] = await Promise.all([
        getReport(id),
        getVoteCount(id),
      ])
      setReport(reportData)
      setVoteData(voteInfo)
    } catch {
      toast.error('Failed to load report')
      navigate('/reports')
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async () => {
    if (voting) return
    setVoting(true)
    try {
      const data = await toggleVote(id)
      setVoteData({
        vote_count: data.vote_count,
        user_voted: data.voted,
      })
      toast.success(data.voted ? 'Vote added' : 'Vote removed')
    } catch {
      toast.error('Failed to vote')
    } finally {
      setVoting(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this report?')) return
    setDeleting(true)
    try {
      await deleteReport(id)
      toast.success('Report deleted')
      navigate('/reports')
    } catch {
      toast.error('Failed to delete report')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 max-w-3xl mx-auto">
        <div className="h-64 bg-gray-200 rounded-2xl animate-pulse" />
        <div className="h-32 bg-gray-200 rounded-2xl animate-pulse" />
        <div className="h-48 bg-gray-200 rounded-2xl animate-pulse" />
      </div>
    )
  }

  if (!report) return null

  const isOwner = user?.id === report.reported_by?.id
  const isAuthority = ['authority', 'admin'].includes(user?.role)
  const hasCoords = report.latitude && report.longitude

  return (
    <div className="max-w-3xl mx-auto space-y-5">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 transition"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* Image */}
        {report.image && (
          <img
            src={report.image}
            alt={report.title}
            className="w-full h-64 object-cover"
          />
        )}

        <div className="p-6 space-y-4">

          {/* Title Row */}
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-xl font-bold text-gray-800">{report.title}</h1>
            <StatusBadge status={report.status} />
          </div>

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <User size={14} />
              {report.reported_by?.username}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {new Date(report.created_at).toLocaleDateString('en-NG', {
                day: 'numeric', month: 'long', year: 'numeric'
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Tag size={14} />
              {report.category}
            </span>
            <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${PRIORITY_COLORS[report.priority]}`}>
              <AlertCircle size={12} />
              {report.priority} priority
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">{report.description}</p>

          {/* Address */}
          {report.address && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={14} className="text-green-600" />
              {report.address}
            </div>
          )}

          {/* Actions Row */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">

            {/* Vote Button */}
            <button
              onClick={handleVote}
              disabled={voting}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition
                ${voteData.user_voted
                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                } disabled:opacity-60`}
            >
              <ThumbsUp size={16} />
              {voteData.user_voted ? 'Voted' : 'This affects me'}
              <span className="font-bold">{voteData.vote_count}</span>
            </button>

            {/* Owner Actions */}
            <div className="flex items-center gap-3">
              {isAuthority && (
                <Link
                  to={`/admin?report=${report.id}`}
                  className="text-sm text-blue-600 hover:underline font-medium"
                >
                  Manage in Admin
                </Link>
              )}
              {isOwner && (
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 transition disabled:opacity-60"
                >
                  <Trash2 size={15} />
                  {deleting ? 'Deleting...' : 'Delete'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      {hasCoords && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Issue Location</h2>
          </div>
          <MapContainer
            center={[parseFloat(report.latitude), parseFloat(report.longitude)]}
            zoom={15}
            style={{ height: '280px', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker
              position={[parseFloat(report.latitude), parseFloat(report.longitude)]}
            >
              <Popup>{report.title}</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}

      {/* Status History */}
      {report.status_updates?.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Status History</h2>
          <div className="space-y-4">
            {report.status_updates.map((update, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mt-1" />
                  {index !== report.status_updates.length - 1 && (
                    <div className="w-0.5 bg-gray-200 flex-1 mt-1" />
                  )}
                </div>
                <div className="pb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {update.old_status.replace('_', ' ')} → {update.new_status.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(update.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  {update.note && (
                    <p className="text-sm text-gray-500 mt-0.5">{update.note}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-0.5">
                    by {update.updated_by?.username}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}