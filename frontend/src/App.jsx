import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import useAuthStore from './store/authStore'
import Layout from './components/Layout'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ReportList from './pages/ReportList'
import ReportDetail from './pages/ReportDetail'
import CreateReport from './pages/CreateReport'
import AdminDashboard from './pages/AdminDashboard'
import Landing from './pages/Landing'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

const ProtectedRoute = ({ children }) => {
  const { user } = useAuthStore()
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" />
}

const AuthorityRoute = ({ children }) => {
  const { user } = useAuthStore()
  if (!user) return <Navigate to="/login" />
  if (!['authority', 'admin'].includes(user.role)) return <Navigate to="/" />
  return <Layout>{children}</Layout>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><ReportList /></ProtectedRoute>} />
        <Route path="/reports/create" element={<ProtectedRoute><CreateReport /></ProtectedRoute>} />
        <Route path="/reports/:id" element={<ProtectedRoute><ReportDetail /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        <Route path="/admin" element={<AuthorityRoute><AdminDashboard /></AuthorityRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}