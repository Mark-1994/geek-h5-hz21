import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { Dispatch } from 'redux'
import { setLocalHistories, getLocalHistories, removeLocalHistories } from '@/utils/storage'

type SearchType = {
  suggestions: string[]
  histories: string[],
  result: Article[]
}
const initValue: SearchType = {
  suggestions: [],
  histories: getLocalHistories(),
  // 存放搜索的结果
  result: []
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
    },
    saveResult(state, action) {
      state.result = [...state.result, ...action.payload]
    },
    clearResult(state) {
      state.result = []
    }
  }
})

const { saveSuggestions, clearSuggestions, addSearchList, clearHistories, saveResult, clearResult } = searchStore.actions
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

type Article = {
  art_id: string
  title: string
  aut_id: string
  aut_name: string
  comm_count: number
  pubdate: string
  cover: {
    type: number
    images: string[]
  }
}
type ResultRes = {
  page: number
  per_page: number
  results: Article[]
  total_count: number
}
// 获取搜索结果数据
const getSearchResult = (keyword: string, page: number = 1, per_page: number = 10) => {
  return async (dispatch: Dispatch) => {
    const res = await request.get<ResultRes>('/search', {
      params: {
        q: keyword,
        page,
        per_page
      }
    })
    dispatch(saveResult(res.data.results))
  }
}

export {
  saveSuggestions,
  getSuggestList,
  clearSuggestions,
  addSearchList,
  clearHistories,
  getSearchResult,
  clearResult
}
export default useReducer
