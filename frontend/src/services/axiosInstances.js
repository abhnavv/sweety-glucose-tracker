
import axios from 'axios'

const axiosInstances = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// REQUEST INTERCEPTOR
// Attach JWT token to request headers

axiosInstances.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },

  (error) => {
    return Promise.reject(error)
  }
)


// RESPONSE INTERCEPTOR
// Handle common API errors

axiosInstances.interceptors.response.use(

  // Successful response
  (response) => {
    console.log('Response received:', response.status)
    return response
  },

  // Error response
  (error) => {

    if (error.response) {
      const status = error.response.status

      switch (status) {
        case 400:
          console.log('Bad Request')
          break

        case 401:
          console.log('Unauthorized. Please login.')
          break

        case 403:
          console.log('Forbidden. Access denied.')
          break

        case 404:
          console.log('API or resource not found.')
          break

        case 409:
          console.log('Conflict. Record already exists.')
          break

        case 500:
          console.log('Internal Server Error')
          break

        default:
          console.log('API Error:', status)
      }

      // Extract backend error message
      error.userMessage =
        error.response.data?.message ||
        error.response.data?.error ||
        'Something went wrong.'

    } else if (error.request) {

      // Request sent but no response received
      error.userMessage =
        'Unable to connect to the server. Please check your connection.'

    } else if (error.code === 'ECONNABORTED') {

      // Request timeout
      error.userMessage =
        'Request timed out. Please try again.'

    } else {

      // Other errors
      error.userMessage =
        error.message || 'An unexpected error occurred.'
    }

    return Promise.reject(error)
  }
)

export default axiosInstances
