import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { Dispatch } from 'redux'
import { setLocalHistories, getLocalHistories, removeLocalHistories } from '@/utils/storage'

type SearchType = {
  suggestions: string[]
  histories: string[]
}
const initValue: SearchType = {
  suggestions: [],
  histories: getLocalHistories()
}
const searchStore = createSlice({
  name: 'search',
  initialState: initValue,
  reducers: {
    saveSuggestions(state, action) {
      state.suggestions = action.payload
    },
    clearSuggestions(state) {
      state.suggestions = []
    },
    addSearchList(state, action) {
      const histories = state.histories.filter(item => item !== action.payload)
      state.histories = [action.payload, ...histories].slice(0, 10)
      setLocalHistories(state.histories)
    },
    clearHistories(state) {
      removeLocalHistories()
      state.histories = []
    }
  }
})

const { saveSuggestions, clearSuggestions, addSearchList, clearHistories } = searchStore.actions
const useReducer = searchStore.reducer

type SuggestListRes = {
  options: string[]
}
const getSuggestList = (keyword: string) => {
  return async (dispatch: Dispatch) => {
    const res = await request<SuggestListRes>({
      url: '/suggestion',
      method: 'get',
      params: {
        q: keyword
      }
    })
    let options = res.data.options
    // 处理接口返回[null]数据
    if (!options[0]) {
      options = []
    }
    dispatch(saveSuggestions(options))
  }
}

export {
  saveSuggestions,
  getSuggestList,
  clearSuggestions,
  addSearchList,
  clearHistories
}
export default useReducer
