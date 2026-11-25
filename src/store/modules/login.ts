import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { setTokenInfo, getTokenInfo, removeTokenInfo } from '@/utils/storage'
import { Dispatch } from 'redux'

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
    },
    clearToken(state) {
      state.token = ''
      state.refresh_token = ''
    }
  }
})

const { saveToken, clearToken } = loginStore.actions
const useReducer = loginStore.reducer

const sendCode = (mobile: string) => {
  return async (dispatch: Dispatch) => {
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
const login = (data: { mobile: string, code: string }) => {
  return async (dispatch: Dispatch) => {
    const res = await request({
      url: '/authorizations',
      method: 'post',
      data
    })
    dispatch(saveToken(res.data))
    setTokenInfo(res.data)
  }
}

/**
 * 退出
 * @returns 
 */
const logout = () => {
  return async (dispatch: Dispatch) => {
    removeTokenInfo()
    dispatch(clearToken())
  }
}

export {
  sendCode,
  login,
  saveToken,
  logout
}
export default useReducer
