import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { hasToken, getLocalChannels, setLocalChannels } from '@/utils/storage'

const homeStore = createSlice({
  name: 'home',
  initialState: {
    tabs: [],
    allChannels: []
  },
  reducers: {
    setTabs(state, action) {
      state.tabs = action.payload
    },
    setAllChannels(state, action) {
      state.allChannels = action.payload
    }
  }
})

const { setTabs, setAllChannels } = homeStore.actions
const useReducer = homeStore.reducer

const getUserChannels = () => {
  return async (dispatch) => {
    if (hasToken()) {
      const res = await request.get('/user/channels')
      dispatch(setTabs(res.data.channels))
    } else {
      const channels = getLocalChannels()
      if (channels) {
        dispatch(setTabs(channels))
      } else {
        const res = await request.get('/user/channels')
        dispatch(setTabs(res.data.channels))
        setLocalChannels(res.data.channels)
      }
    }
  }
}

// 获取所有频道
const getAllChannels = () => {
  return async (dispatch) => {
    const res = await request.get('/channels')
    dispatch(setAllChannels(res.data.channels))
  }
}

export {
  getUserChannels,
  getAllChannels
}
export default useReducer
