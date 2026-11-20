import Icon from '@/components/Icon'
import Input from '@/components/Input'
import NavBar from '@/components/NavBar'
import { useNavigate } from 'react-router-dom'
import styles from './index.module.scss'
import { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import io from 'socket.io-client'
import { getTokenInfo } from '@/utils/storage'
import { getUser } from '@/store/modules/profile'

const Chat = () => {
  const dispatch = useDispatch()
  const clientRef = useRef(null)
  const listRef = useRef(null)
  const { user } = useSelector(state => state.profile)
  const navigate = useNavigate()
  const [messageList, setMessageList] = useState([
    { type: 'robot', text: 'Hello guys! I am your AI assistant. How can I help you today?' },
    { type: 'user', text: '你好，我想了解一下你有哪些功能？' }
  ])
  const [msg, setMsg] = useState('')
  useEffect(() => {
    dispatch(getUser())
    // scoket io 的连接对象
    clientRef.current = io('https://geek.itheima.net', {
      query: { token: getTokenInfo().token },
      transports: ['websocket']
    })

    // 监听事件
    // 连接成功
    clientRef.current.on('connect', () => {
      setMessageList(data => ([
        ...data,
        { type: 'robot', text: '我可以帮你解答问题、编写代码、撰写文案，或者只是陪你聊聊天。你可以直接在下方输入框向我提问。' }
      ]))
    })
    // 接收到消息
    clientRef.current.on('message', e => {
      setMessageList(data => ([
        ...data,
        { type: 'robot', text: e.msg }
      ]))
    })

    // 清除副作用
    return () => {
      // 组件销毁的时候，需要关闭socket io的连接
      clientRef.current.close()
    }
  }, [dispatch])
  useEffect(() => {
    /**
     * 滚动到底部
     * scrollHeight: 内容的高度
     * clientHeight: 可视区域的高度(不算边框)
     * offsetHeight: 盒子的高度(算边框)
     * scrollTop: 滚动的距离
     */
    const chatList = listRef.current
    chatList.scrollTop = chatList.scrollHeight - chatList.offsetHeight
  }, [messageList])
  const onKeyUp = (e) => {
    if (e.keyCode !== 13 || !msg) return
    setMessageList(data => ([
      ...data,
      { type: 'user', text: msg }
    ]))
    clientRef.current.emit('message', {
      msg,
      timestamp: Date.now()
    })
    setMsg('')
  }
  return (
    <div className={styles.root}>
      {/* 顶部导航栏 */}
      <NavBar className="fixed-header" onLeftClick={() => navigate(-1)}>
        小智同学
      </NavBar>

      {/* 聊天记录列表 */}
      <div className="chat-list" ref={listRef}>
        {
          messageList.map((item, index) => {
            if (item.type === 'robot') {
              return (
                <div className="chat-item" key={index}>
                  <Icon type="iconbtn_xiaozhitongxue" />
                  <div className="message">{item.text}</div>
                </div>
              )
            } else {
              return (
                <div className="chat-item user" key={index}>
                  <img src={user.photo} alt="" />
                  <div className="message">{item.text}</div>
                </div>
              )
            }
          })
        }
      </div>

      {/* 底部消息输入框 */}
      <div className="input-footer">
        <Input
          className="no-border"
          placeholder="请描述您的问题"
          value={msg}
          onChange={e => setMsg(e.target.value)}
          onKeyUp={onKeyUp}
        />
        <Icon type="iconbianji" />
      </div>
    </div>
  )
}

export default Chat
