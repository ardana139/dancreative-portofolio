import axios from 'axios'

export const shouldUseBackend = import.meta.env.VITE_ENABLE_BACKEND === 'true'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

export const contactApi = {
  create(payload) {
    return api.post('/contact-messages', payload)
  },
}
