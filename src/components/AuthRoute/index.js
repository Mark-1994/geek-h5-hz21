import { Navigate, useLocation } from 'react-router-dom'
import { hasToken } from '@/utils/storage'

/**
 * 路由鉴权组件：未登录（无token）时重定向到登录页
 */
const AuthRoute = ({ children }) => {
  const location = useLocation()
  if (!hasToken()) {
    // 记录来源页面，登录成功后跳转回来源页面
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }
  return children
}

export default AuthRoute
