import axios from 'axios'

const instance = axios.create({
  baseURL: 'https://geek.itheima.net/v1_0',
  timeout: 5000
})

instance.interceptors.request.use(config => {
  return config
}, error => Promise.reject(error))

instance.interceptors.response.use(response => {
  return response.data
}, error => Promise.reject(error))

export default instance
