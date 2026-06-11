import { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { User, Phone, Mail, Camera, LogOut, Shield } from 'lucide-react'
import useAuthStore from '../store/authStore'
import { updateProfile, getProfile } from '../api/auth'
import { getReports } from '../api/reports'
import ReportCard from '../components/ReportCard'

export default function Profile() {
  const navigate = useNavigate()
  const { user, logout, updateUser } = useAuthStore()

  const [form, setForm] = useState({
    username: user?.username || '',
    phone: user?.phone || '',
  })
  const [avatar, setAvatar] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || null)
  const [myReports, setMyReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [reportsLoading, setReportsLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchMyReports = async () => {
      setReportsLoading(true)
      try {
        const data = await getReports()
        // Filter only reports by this user
        const mine = data.filter(r => r.reported_by?.id === user?.id)
        setMyReports(mine)
      } catch {
        toast.error('Failed to load your reports')
      } finally {
        setReportsLoading(false)
      }
    }
    fetchMyReports()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setAvatar(file)
    setAvatarPreview(URL.createObjectURL(file))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const formData = new FormData()
      formData.append('username', form.username)
      formData.append('phone', form.phone)
      if (avatar) formData.append('avatar', avatar)

      const updated = await updateProfile(formData)
      updateUser(updated)
      toast.success('Profile updated!')
    } catch (err) {
      const errors = err.response?.data
      if (errors) {
        const firstError = Object.values(errors)[0]
        toast.error(Array.isArray(firstError) ? firstError[0] : firstError)
      } else {
        toast.error('Failed to update profile')
      }
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out')
    navigate('/login')
  }

  const roleColors = {
    citizen: 'bg-blue-100 text-blue-700',
    authority: 'bg-purple-100 text-purple-700',
    admin: 'bg-red-100 text-red-700',
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition font-medium"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

        {/* Avatar Section */}
        <div className="flex items-center gap-5 mb-6">
          <div className="relative">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Avatar"
                className="w-20 h-20 rounded-full object-cover border-2 border-green-200"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center border-2 border-green-200">
                <User size={32} className="text-green-600" />
              </div>
            )}
            <label className="absolute bottom-0 right-0 bg-green-600 hover:bg-green-700 text-white p-1.5 rounded-full cursor-pointer transition">
              <Camera size={13} />
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800">{user?.username}</h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${roleColors[user?.role]}`}>
              <Shield size={11} />
              {user?.role}
            </span>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSave} className="space-y-4">

          {/* Email - read only */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2.5 bg-gray-50">
              <Mail size={15} className="text-gray-400" />
              <span className="text-sm text-gray-500">{user?.email}</span>
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <div className="relative">
              <Phone
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+234 800 000 0000"
                className="w-full border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-xl transition disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* My Reports */}
      <div>
        <h2 className="font-semibold text-gray-800 mb-4">
          My Reports
          <span className="ml-2 text-sm font-normal text-gray-400">
            ({myReports.length})
          </span>
        </h2>

        {reportsLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-24 bg-gray-200 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : myReports.length === 0 ? (
          <div className="text-center py-10 text-gray-400 bg-white rounded-2xl border border-gray-100">
            <p>You haven't submitted any reports yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {myReports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        )}
      </div>

    </div>
  )
}