import axios from 'axios'

const axiosInstances = axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    timeout:5000
})
// request interceptors:Handling TOken append to Headers
axiosInstances.interceptors.request.use(
    (config) => {

    },
    (error) => {

    }
)
//response interceptors handling global/common error
axiosInstances.interceptors.response.use(

)