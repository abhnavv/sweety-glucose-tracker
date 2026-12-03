import apiService from "./apiService";

// register api
export const registerAPI = async(userData) => {
    return apiService('POST','/register',userData)
}