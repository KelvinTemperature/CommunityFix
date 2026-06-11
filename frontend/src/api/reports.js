import api from './axios'

export const getReports = async (params = {}) => {
  const res = await api.get('/reports/', { params })
  return res.data
}

export const getReport = async (id) => {
  const res = await api.get(`/reports/${id}/`)
  return res.data
}

export const createReport = async (formData) => {
  const res = await api.post('/reports/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return res.data
}

export const updateReport = async (id, data) => {
  const res = await api.patch(`/reports/${id}/`, data)
  return res.data
}

export const deleteReport = async (id) => {
  const res = await api.delete(`/reports/${id}/`)
  return res.data
}

export const getPublicReports = async () => {
  const res = await api.get('/reports/?ordering=-created_at')
  return res.data
}