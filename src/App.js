import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import '@/App.scss'

const Login = React.lazy(() => import('@/pages/Login'))
const Layout = React.lazy(() => import('@/pages/Layout'))
const Home = React.lazy(() => import('@/pages/Home'))
const Question = React.lazy(() => import('@/pages/Question'))
const Video = React.lazy(() => import('@/pages/Video'))
const Profile = React.lazy(() => import('@/pages/Profile'))
const ProfileEdit = React.lazy(() => import('@/pages/Profile/Edit'))
const ProfileChat = React.lazy(() => import('@/pages/Profile/Chat'))
const AuthRoute = React.lazy(() => import('@/components/AuthRoute'))

const App = () => {
  return (
    // 声明式路由
    <Router>
      <div className="app">
        <Suspense fallback={<div>loading...</div>}>
          <Routes>
            <Route path="/home" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="question" element={<Question />} />
              <Route path="video" element={<Video />} />
              <Route path="profile" element={<AuthRoute><Profile /></AuthRoute>} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/profile/edit" element={<AuthRoute><ProfileEdit /></AuthRoute>} />
            <Route path="/profile/chat" element={<AuthRoute><ProfileChat /></AuthRoute>} />
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="*" element={<div>404 页面不存在</div>} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  )
}

export default App
