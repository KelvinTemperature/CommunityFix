import api from './axios'

export const loginUser = async (email, password) => {
  const res = await api.post('/users/login/', { email, password })
  const { access, refresh } = res.data

  // Fetch user profile with the access token
  const profileRes = await api.get('/users/profile/', {
    headers: { Authorization: `Bearer ${access}` }
  })

  return {
    user: profileRes.data,
    access,
    refresh,
  }
}

export const registerUser = async (data) => {
  const res = await api.post('/users/register/', data)
  return res.data
}

export const getProfile = async () => {
  const res = await api.get('/users/profile/')
  return res.data
}

export const updateProfile = async (formData) => {
  const res = await api.patch('/users/profile/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return res.data
}