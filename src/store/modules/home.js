import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { hasToken, getLocalChannels, setLocalChannels } from '@/utils/storage'

const homeStore = createSlice({
  name: 'home',
  initialState: {
    tabs: []
  },
  reducers: {
    setTabs(state, action) {
      state.tabs = action.payload
    }
  }
})

const { setTabs } = homeStore.actions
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

export {
  getUserChannels
}
export default useReducer
