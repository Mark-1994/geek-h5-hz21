import Icon from '@/components/Icon'
import Input from '@/components/Input'
import NavBar from '@/components/NavBar'
import { useNavigate } from 'react-router-dom'
import styles from './index.module.scss'
import { useState } from 'react'
import { useSelector } from 'react-redux'

const Chat = () => {
  const { user } = useSelector(state => state.profile)
  const navigate = useNavigate()
  const [messageList, setMessageList] = useState([
    { type: 'robot', text: 'Hi guys!' },
    { type: 'user', text: '你好？' }
  ])
  return (
    <div className={styles.root}>
      {/* 顶部导航栏 */}
      <NavBar className="fixed-header" onLeftClick={() => navigate(-1)}>
        小智同学
      </NavBar>

      {/* 聊天记录列表 */}
      <div className="chat-list">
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
                  <img src={user.photo || 'http://geek.itheima.net/uploads/1795099702955.blob'} alt="" />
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
        />
        <Icon type="iconbianji" />
      </div>
    </div>
  )
}

export default Chat
