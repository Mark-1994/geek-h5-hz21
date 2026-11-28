import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { Dispatch } from 'redux'
import type { AppDispatch } from '../index'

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
export type Comment = {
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
    },
    saveNewComment(state, action) {
      state.comment = {
        ...state.comment,
        results: [action.payload, ...state.comment.results]
      }
    },
    updateComment(state, action) {
      state.comment = {
        ...state.comment,
        results: state.comment.results.map(item => {
          if (item.com_id === action.payload.com_id) {
            return {
              ...action.payload
            }
          } else {
            return item
          }
        })
      }
    }
  }
})

const { saveDetail, saveComment, saveMoreComment, saveNewComment, updateComment } = articleSlice.actions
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

const likeArticle = (id: string, attitude: number) => {
  return async (dispatch: AppDispatch) => {
    // 1: 已经点赞 -1: 没有点赞
    if (attitude === 1) {
      await request.delete(`/article/likings/${id}`)
    } else if (attitude === -1) {
      await request.post('/article/likings', {
        target: id
      })
    }
    await dispatch(getArticleDetail(id))
  }
}

const collectArticle = (id: string, isCollected: boolean) => {
  return async (dispatch: AppDispatch) => {
    if (isCollected) {
      await request.delete(`/article/collections/${id}`)
    } else {
      await request.post('/article/collections', {
        target: id
      })
    }
    await dispatch(getArticleDetail(id))
  }
}

const addComment = (articleId: string, content: string) => {
  return async (dispatch: AppDispatch) => {
    const res = await request.post('/comments', {
      target: articleId,
      content
    })
    dispatch(saveNewComment(res.data.new_obj))
    dispatch(getArticleDetail(articleId))
  }
}

export { getArticleDetail, getCommentList, getMoreCommentList, likeArticle, collectArticle, addComment, updateComment }
export default useReducer
