import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { setTokenInfo, getTokenInfo } from '@/utils/storage'

const loginStore = createSlice({
  name: 'login',
  initialState: {
    token: getTokenInfo().token || '',
    refresh_token: getTokenInfo().refresh_token || ''
  },
  reducers: {
    saveToken(state, { payload }) {
      state.token = payload.token
      state.refresh_token = payload.refresh_token
    }
  }
})

const { saveToken } = loginStore.actions
const useReducer = loginStore.reducer

const sendCode = (mobile) => {
  return async (dispatch) => {
    await request({
      url: `/sms/codes/${mobile}`,
      method: 'get'
    })
  }
}

/**
 * 登录action
 * @param {*} data 
 * @returns 
 */
const login = (data) => {
  return async (dispatch) => {
    const res = await request({
      url: '/authorizations',
      method: 'post',
      data
    })
    dispatch(saveToken(res.data))
    setTokenInfo(res.data)
  }
}

export {
  sendCode,
  login,
  saveToken
}
export default useReducer
