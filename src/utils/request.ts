import axios, { AxiosError } from 'axios'
import { Toast } from 'antd-mobile'
import { hasToken, getTokenInfo, setTokenInfo } from '@/utils/storage'
import { customNavigate } from '@/utils/history'
import store from '@/store'
import { saveToken, logout } from '@/store/modules/login'

const baseURL = 'https://geek.itheima.net/v1_0'
const instance = axios.create({
  baseURL,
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
}, async (error: AxiosError<{ message: string }>) => {
  // 统一处理错误信息
  if (error.response) {
    if (error.response.status === 401) {
      const { refresh_token } = getTokenInfo()
      if (!refresh_token) {
        customNavigate.navigate?.('/login', {
          state: { from: customNavigate.location?.pathname },
          replace: true
        })
      } else {
        try {
          const res = await axios({
            method: 'put',
            url: `${baseURL}/authorizations`,
            headers: {
              Authorization: `Bearer ${refresh_token}`
            }
          })
          const tokenInfo = {
            token: res.data.data.token,
            refresh_token
          }
          store.dispatch(saveToken(tokenInfo))
          setTokenInfo(tokenInfo)
          return instance(error.config!)
        } catch (err) {
          store.dispatch(logout())
          customNavigate.navigate?.('/login', {
            state: { from: customNavigate.location?.pathname },
            replace: true
          })
        }
      }
    }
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
