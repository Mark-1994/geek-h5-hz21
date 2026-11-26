import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { Dispatch } from 'redux'

type Detail = {
  art_id: string
  title: string
  pubdate: string
  aut_id: string
  content: string
  aut_name: string
  aut_photo: string
  is_followed: boolean
  is_collected: boolean
  attitute: number
  comm_count: number
  read_count: number
  like_count: number
}
type ArticleType = {
  detail: Detail
}
const initValue: ArticleType = {
  detail: {}
} as ArticleType
const articleSlice = createSlice({
  name: 'article',
  initialState: initValue,
  reducers: {
    saveDetail(state, action) {
      state.detail = action.payload
    }
  }
})

const { saveDetail } = articleSlice.actions
const useReducer = articleSlice.reducer

const getArticleDetail = (id: string) => {
  return async (dispatch: Dispatch) => {
    const res = await request.get(`/articles/${id}`)
    dispatch(saveDetail(res.data))
  }
}

export { getArticleDetail }
export default useReducer
