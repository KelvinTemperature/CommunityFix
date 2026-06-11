import api from './axios'

export const updateReportStatus = async (reportId, status, note = '') => {
  const res = await api.patch(`/agencies/reports/${reportId}/status/`, { status, note })
  return res.data
}

export const getAgencies = async () => {
  const res = await api.get('/agencies/')
  return res.data
}