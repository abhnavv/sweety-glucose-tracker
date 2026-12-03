import apiService from "./apiService";

// register api
export const registerAPI = async(userData) => {
    return apiService('POST','/register',userData)
}

// login api
export const loginAPI = async(userData) => {
    return apiService('POST','/login',userData)
}

// get readings
export const getReadingsAPI = async() => {
    return apiService('GET','/readings',{})
}

// get month to date readings api
export const monthToDateReadingsAPI = async() => {
    return apiService('GET','/reports/current-month',{})
}

// add reading api
export const addReadingAPI = async(userData) => {
    return apiService('POST','/add',userData)
}

// update reading API
export const updateReadingAPI = async (id, userData) => {
    return apiService('PUT', `/edit/${id}`, userData)
}

// delete reading API
export const deleteReadingAPI = async (id) => {
    return apiService('DELETE', `/delete/${id}`, {})
}