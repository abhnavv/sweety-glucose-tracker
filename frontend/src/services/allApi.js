import apiService from "./apiService";

// register api
export const registerAPI = async(userData) => {
    return apiService('POST','/register',userData)
}

// login api
export const loginAPI = async(userData) => {
    return apiService('POST','/login',userData)
}