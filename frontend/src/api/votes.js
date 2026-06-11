import api from './axios'

export const toggleVote = async (reportId) => {
  const res = await api.post(`/votes/${reportId}/toggle/`)
  return res.data
}

export const getVoteCount = async (reportId) => {
  const res = await api.get(`/votes/${reportId}/count/`)
  return res.data
}