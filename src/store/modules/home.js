import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'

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
    const res = await request.get('/user/channels')
    dispatch(setTabs(res.data.channels))
  }
}

export {
  getUserChannels
}
export default useReducer
