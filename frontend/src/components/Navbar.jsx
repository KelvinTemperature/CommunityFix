import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import useAuthStore from '../store/authStore'
import { MapPin, Bell, User, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('Logged out')
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <MapPin className="text-green-600" size={22} />
          <span className="text-xl font-bold text-green-600">CommunityFix</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/dashboard" className="hover:text-green-600 transition">Dashboard</Link>
          <Link to="/reports" className="hover:text-green-600 transition">Reports</Link>
          <Link to="/reports/create" className="hover:text-green-600 transition">Submit Issue</Link>
          {['authority', 'admin'].includes(user?.role) && (
            <Link to="/admin" className="hover:text-green-600 transition">Admin</Link>
          )}
        </div>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/profile">
            <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-green-600 transition">
              <User size={18} />
              <span>{user?.username}</span>
            </div>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 text-sm font-medium text-gray-600">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block hover:text-green-600">Dashboard</Link>
          <Link to="/reports" onClick={() => setMenuOpen(false)} className="block hover:text-green-600">Reports</Link>
          <Link to="/reports/create" onClick={() => setMenuOpen(false)} className="block hover:text-green-600">Submit Issue</Link>
          {['authority', 'admin'].includes(user?.role) && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="block hover:text-green-600">Admin</Link>
          )}
          <Link to="/profile" onClick={() => setMenuOpen(false)} className="block hover:text-green-600">Profile</Link>
          <button onClick={handleLogout} className="block text-red-500 hover:text-red-600">Logout</button>
        </div>
      )}
    </nav>
  )
}