import axiosInstances from './axiosInstances'

const apiService = async(httpMethod,url,reqBody,reqHeader) => {
     const reqConfig = {
        method:httpMethod,
        url,
        data:reqBody,
        headers:reqHeader
     }
     try {
        const response = await axiosInstances(reqConfig)
        return response
     } catch (error) {
        return Promise.reject(error)
     }
}

export default apiService