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
  detail: Detail,
  comment: CommentType
}
type Comment = {
  aut_id: string
  aut_name: string
  aut_photo: string
  com_id: string
  content: string
  is_followed: boolean
  is_liked: boolean
  like_count: number
  pubdate: string
  reply_count: number
}
type CommentType = {
  end_id: string
  last_id: string
  total_count: number
  results: Comment[]
}
const initValue: ArticleType = {
  detail: {},
  comment: {}
} as ArticleType
const articleSlice = createSlice({
  name: 'article',
  initialState: initValue,
  reducers: {
    saveDetail(state, action) {
      state.detail = action.payload
    },
    saveComment(state, action) {
      state.comment = action.payload
    },
    saveMoreComment(state, action) {
      state.comment = { ...action.payload, results: [...state.comment.results, ...action.payload.results]  }
    }
  }
})

const { saveDetail, saveComment, saveMoreComment } = articleSlice.actions
const useReducer = articleSlice.reducer

const getArticleDetail = (id: string) => {
  return async (dispatch: Dispatch) => {
    const res = await request.get(`/articles/${id}`)
    dispatch(saveDetail(res.data))
  }
}

const getCommentList = (id: string) => {
  return async (dispatch: Dispatch) => {
    const res = await request.get('/comments', {
      params: {
        type: 'a',
        source: id
      }
    })
    dispatch(saveComment(res.data))
  }
}

const getMoreCommentList = (id: string, offset: string) => {
  return async (dispatch: Dispatch) => {
    const res = await request.get('/comments', {
      params: {
        type: 'a',
        source: id,
        offset
      }
    })
    dispatch(saveMoreComment(res.data))
  }
}

export { getArticleDetail, getCommentList, getMoreCommentList }
export default useReducer
