import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const NotFound = () => {
  const timeRef = useRef(5)
  const navigate = useNavigate()
  const [second, setSecond] = useState(5)
  // 方式1：定时器
  useEffect(() => {
    const timer = setInterval(() => {
      setSecond((data) => {
        timeRef.current = data - 1
        return data - 1
      })
      if (timeRef.current === 1) {
        clearInterval(timer)
        navigate('/home')
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [navigate])
  // 方式2：setTimeout
  // useEffect(() => {
  //   setTimeout(() => {
  //     setSecond(data => data - 1)
  //   }, 1000)
  //   if (second === 0) {
  //     navigate('/home')
  //   }
  // }, [second, navigate])
  return (
    <div>
      <h1>对不起，你访问的内容不存在...</h1>
      <p>这段路由迷失在了 node_modules 的汪洋大海里。</p>
      <p>{second} 秒后，返回<Link to="/home">首页</Link></p>
    </div>
  )
}

export default NotFound
