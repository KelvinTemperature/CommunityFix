import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import { MapPin, ThumbsUp, Clock } from 'lucide-react'

export default function ReportCard({ report }) {
  return (
    <Link to={`/reports/${report.id}`}>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition p-4 flex gap-4">

        {/* Image */}
        {report.image ? (
          <img
            src={report.image}
            alt={report.title}
            className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
            <MapPin size={24} className="text-gray-400" />
          </div>
        )}

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-800 truncate">{report.title}</h3>
            <StatusBadge status={report.status} />
          </div>

          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{report.description}</p>

          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {report.address || 'No address'}
            </span>
            <span className="flex items-center gap-1">
              <ThumbsUp size={12} />
              {report.vote_count} votes
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {new Date(report.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}