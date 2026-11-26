import { configureStore } from '@reduxjs/toolkit'
import loginReducer from './modules/login'
import profileReducer from './modules/profile'
import homeReducer from './modules/home'
import searchReducer from './modules/search'
import articleReducer from './modules/article'

const store = configureStore({
  reducer: {
    login: loginReducer,
    profile: profileReducer,
    home: homeReducer,
    search: searchReducer,
    article: articleReducer
  }
})

// 导出全局类型
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
