import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'

const profileStore = createSlice({
  name: 'profile',
  initialState: {
    user: {},
    profile: {}
  },
  reducers: {
    // 保存用户信息
    saveUser(state, action) {
      state.user = action.payload
    },
    saveProfile(state, action) {
      state.profile = action.payload
    }
  }
})

const { saveUser, saveProfile } = profileStore.actions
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

const getProfile = () => {
  return async (dispatch) => {
    const res = await request({
      url: '/user/profile'
    })
    dispatch(saveProfile(res.data))
  }
}

// 修改用户信息
const updateProfile = (data) => {
  return async (dispatch) => {
    await request({
      method: 'patch',
      url: '/user/profile',
      data
    })
    dispatch(getProfile())
  }
}

const updatePhoto = (fd) => {
  return async dispatch => {
    await request({
      method: 'patch',
      url: '/user/photo',
      data: fd
    })
    dispatch(getProfile())
  }
}

export { getUser, getProfile, updateProfile, updatePhoto }
export default profileReducer
