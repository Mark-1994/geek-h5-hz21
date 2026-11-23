import { createSlice } from '@reduxjs/toolkit'
import request from '@/utils/request'
import { hasToken, getLocalChannels, setLocalChannels } from '@/utils/storage'

const homeStore = createSlice({
  name: 'home',
  initialState: {
    tabs: [],
    allChannels: [],
    articles: {},
    moreAction: {
      visible: false,
      articleId: ''
    }
  },
  reducers: {
    setTabs(state, action) {
      state.tabs = action.payload
    },
    setAllChannels(state, action) {
      state.allChannels = action.payload
    },
    setArticleList(state, { payload: { channelId, timestamp, list, loadMore } }) {
      state.articles[channelId] = {
        timestamp,
        list: loadMore ? [...state.articles[channelId].list, ...list] : list
      }
    },
    setMoreAction(state, action) {
      state.moreAction = action.payload
    }
  }
})

const { setTabs, setAllChannels, setArticleList, setMoreAction } = homeStore.actions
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

// 删除频道
const delChannel = (channel) => {
  return async (dispatch, getState) => {
    const { tabs } = getState().home
    const result = tabs.filter(item => item.id !== channel.id)
    if (hasToken()) {
      await request.delete(`/user/channels/${channel.id}`)
      dispatch(setTabs(result))
    } else {
      dispatch(setTabs(result))
      setLocalChannels(result)
    }
  }
}

// 添加频道
const addChannel = (channel) => {
  return async (dispatch, getState) => {
    const { tabs } = getState().home
    if (hasToken()) {
      await request.patch('/user/channels', {
        channels: [channel]
      })
      dispatch(setTabs([...tabs, channel]))
    } else {
      dispatch(setTabs([...tabs, channel]))
      setLocalChannels([...tabs, channel])
    }
  }
}

// 获取文章列表数据
const getArticleList = (channelId, timestamp, loadMore = false) => {
  return async (dispatch) => {
    const res = await request({
      method: 'get',
      url: '/articles',
      params: {
        channel_id: channelId,
        timestamp
      }
    })
    dispatch(setArticleList({
      channelId,
      timestamp: res.data.pre_timestamp,
      list: res.data.results,
      loadMore
    }))
  }
}

const unLikeArticle = (articleId) => {
  return async (dispatch) => {
    await request({
      method: 'post',
      url: '/article/dislikes',
      data: {
        target: articleId
      }
    })
  }
}

const reportArticle = (articleId, reportId) => {
  return async (dispatch) => {
    await request({
      method: 'post',
      url: '/article/reports',
      data: {
        target: articleId,
        type: reportId
      }
    })
  }
}

export {
  getUserChannels,
  getAllChannels,
  delChannel,
  addChannel,
  getArticleList,
  setMoreAction,
  unLikeArticle,
  reportArticle
}
export default useReducer
