import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import type { AppDispatch } from '../index'

type User = {
  id: string
  name: string
  photo: string
  art_count: number
  follow_count: number
  fans_count: number
  like_count: number
}
type Profile = {
  id: string
  photo: string
  name: string
  mobile: string
  gender: string
  birthday: string
}
type initType = {
  user: User
  profile: Profile
}
const initValue: initType = {
  user: {},
  profile: {}
} as initType
const profileStore = createSlice({
  name: 'profile',
  initialState: initValue,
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
  return async (dispatch: AppDispatch) => {
    const res = await request({
      url: '/user'
    })
    dispatch(saveUser(res.data))
  }
}

const getProfile = () => {
  return async (dispatch: AppDispatch) => {
    const res = await request({
      url: '/user/profile'
    })
    dispatch(saveProfile(res.data))
  }
}

// 修改用户信息
const updateProfile = (data: Profile) => {
  return async (dispatch: AppDispatch) => {
    await request({
      method: 'patch',
      url: '/user/profile',
      data
    })
    dispatch(getProfile())
  }
}

const updatePhoto = (fd: FormData) => {
  return async (dispatch: AppDispatch) => {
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
