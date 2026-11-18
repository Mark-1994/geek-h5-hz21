import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'

const profileStore = createSlice({
  name: 'profile',
  initialState: {
    user: {}
  },
  reducers: {
    // 保存用户信息
    saveUser(state, action) {
      state.user = action.payload
    }
  }
})

const { saveUser } = profileStore.actions
const profileReducer = profileStore.reducer

/**
 * 获取用户信息
 * @returns Promise
 */
const getUser = () => {
  return async (dispatch) => {
    const res = await request({
      url: '/user'
    })
    dispatch(saveUser(res.data))
  }
}

export { getUser }
export default profileReducer
