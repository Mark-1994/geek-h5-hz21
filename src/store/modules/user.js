import { createSlice } from '@reduxjs/toolkit'

const testStore = createSlice({
  name: 'test',
  initialState: {
    test: 10
  },
  reducers: {
    setTest(state, action) {
      state.test = action.payload
    }
  }
})

const useReducer = testStore.reducer

export default useReducer
