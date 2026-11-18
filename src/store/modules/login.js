import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'

const loginStore = createSlice({
  name: 'login',
  initialState: {},
  reducers: {}
})

const useReducer = loginStore.reducer

const sendCode = (mobile) => {
  return async (dispatch) => {
    await request({
      url: `/sms/codes/${mobile}`,
      method: 'get'
    })
  }
}

export {
  sendCode
}
export default useReducer
