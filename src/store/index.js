import { configureStore } from '@reduxjs/toolkit'
import loginReducer from './modules/login'
import profileReducer from './modules/profile'

const store = configureStore({
  reducer: {
    login: loginReducer,
    profile: profileReducer
  }
})

export default store
