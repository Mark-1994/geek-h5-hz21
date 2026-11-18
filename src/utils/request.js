import axios from 'axios'
import { Toast } from 'antd-mobile'
import { hasToken, getTokenInfo } from '@/utils/storage'

const instance = axios.create({
  baseURL: 'https://geek.itheima.net/v1_0',
  timeout: 5000
})

instance.interceptors.request.use(config => {
  if (hasToken()) {
    config.headers.Authorization = `Bearer ${getTokenInfo().token}`
  }
  return config
}, error => Promise.reject(error))

instance.interceptors.response.use(response => {
  return response.data
}, error => {
  // 统一处理错误信息
  if (error.response) {
    Toast.show({
      icon: 'fail',
      content: error.response.data.message,
      duration: 1500
    })
  } else {
    Toast.show({
      icon: 'fail',
      content: error.message,
      duration: 1500
    })
  }
  return Promise.reject(error)
})

export default instance
