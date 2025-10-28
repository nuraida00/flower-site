import axios from "axios";
const apiClient = axios.create({
    baseURL:"https://68e0b91893207c4b47952df2.mockapi.io/api/v1/"
})
export default apiClient