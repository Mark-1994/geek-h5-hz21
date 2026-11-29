import React, { Suspense, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation, Outlet } from 'react-router-dom'
import '@/App.scss'
import { customNavigate } from '@/utils/history'
import KeepAlive from '@/components/KeepAlive'

const Login = React.lazy(() => import('@/pages/Login'))
const Layout = React.lazy(() => import('@/pages/Layout'))
const Home = React.lazy(() => import('@/pages/Home'))
const Question = React.lazy(() => import('@/pages/Question'))
const Video = React.lazy(() => import('@/pages/Video'))
const Profile = React.lazy(() => import('@/pages/Profile'))
const ProfileEdit = React.lazy(() => import('@/pages/Profile/Edit'))
const ProfileChat = React.lazy(() => import('@/pages/Profile/Chat'))
const ProfileFeedback = React.lazy(() => import('@/pages/Profile/Feedback'))
const NotFound = React.lazy(() => import('@/pages/NotFound'))
const AuthRoute = React.lazy(() => import('@/components/AuthRoute'))
const Search = React.lazy(() => import('@/pages/Search'))
const SearchResult = React.lazy(() => import('@/pages/Search/Result'))
const Article = React.lazy(() => import('@/pages/Article'))

// 1. 这是一个辅助组件，专门用来把 navigate 暴露出去
const GlobalNavigateProvider = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // 将 React Router 的 navigate 赋给全局对象
    customNavigate.navigate = navigate;
    customNavigate.location = location;
  }, [navigate, location]);

  return null;
};

// 外壳组件：任何页面切换都不会卸载它，Home 的缓存在这一层
const Shell = () => (
  <div className="app">
    {/* Home 常驻挂载，只有 /home 时可见 */}
    <KeepAlive alivePath="/home" component={Home} />
    {/* 真实页面照常由路由渲染，URL 不变 */}
    <Outlet />
  </div>
)

const App = () => {
  return (
    // 声明式路由
    <Router>
      {/* 2. 把注入组件放在 Router 内部 */}
      <GlobalNavigateProvider />
      <div className="app">
        <Suspense fallback={<div>loading...</div>}>
          <Routes>
            {/* 外壳路由：/ 能匹配所有路径，永不卸载 */}
            <Route path="/" element={<Shell />}>
              <Route path="/home" element={<Layout />}>
                {/* <Route index element={<Home />} /> */}
                <Route path="question" element={<Question />} />
                <Route path="video" element={<Video />} />
                <Route path="profile" element={<AuthRoute><Profile /></AuthRoute>} />
              </Route>
              <Route path="/login" element={<Login />} />
              <Route path="/search" element={<Search />} />
              <Route path="/search/result" element={<SearchResult />} />
              <Route path="/article/:id" element={<Article />} />
              <Route path="/profile/edit" element={<AuthRoute><ProfileEdit /></AuthRoute>} />
              <Route path="/profile/chat" element={<AuthRoute><ProfileChat /></AuthRoute>} />
              <Route path="/profile/feedback" element={<AuthRoute><ProfileFeedback /></AuthRoute>} />
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </div>
    </Router>
  )
}

export default App
