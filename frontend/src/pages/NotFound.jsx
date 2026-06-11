import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
      <MapPin size={48} className="text-green-600 mb-4" />
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-gray-500 mt-2 mb-6">
        This page doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-xl transition"
      >
        Go Home
      </Link>
    </div>
  )
}