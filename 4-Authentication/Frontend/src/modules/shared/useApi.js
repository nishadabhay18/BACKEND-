import axios from 'axios'
import { useAuthContext } from '../auth/context/AuthProvider'

export default function useApi() {

    const authContext = useAuthContext()

    const api = axios.create({
        baseURL: "http://localhost:3000/api",
        withCredentials: true,
    })

    // catch api during middle of req and set Access Token in headers now we dont need to add token in headers during every request
    api.interceptors.request.use(config => {
        config.headers.Authorization = `Bearer ${authContext.accessToken}`
        return config
    })

    return api;
}