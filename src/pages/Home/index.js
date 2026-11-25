import styles from './index.module.scss'
import Tabs from '@/components/Tabs'
import { useDispatch, useSelector } from 'react-redux'
import { getUserChannels, getAllChannels } from '@/store/modules/home'
import { useEffect, useState } from 'react'
import Icon from '@/components/Icon'
import Channels from './components/Channels'
import { Popup } from 'antd-mobile'
import ArticleList from './components/ArticleList'
import MoreAction from './components/MoreAction'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const dispatch = useDispatch()
  const { tabs } = useSelector(state => state.home)
  useEffect(() => {
    dispatch(getUserChannels())
    dispatch(getAllChannels())
  }, [dispatch])
  const onClose = () => {
    setOpen(false)
  }
  return (
    <div className={styles.root}>
      <Tabs tabs={tabs} index={active} onChange={setActive}>
        {
          tabs.map(item => (
            <ArticleList key={item.id} channelId={item.id} aid={tabs[active].id} />
          ))
        }
      </Tabs>
      {/* 频道 Tab 栏右侧的两个图标按钮：搜索、频道管理 */}
      <div className="tabs-opration">
        <Icon type="iconbtn_search" onClick={() => navigate('/search')} />
        <Icon type="iconbtn_channel" onClick={() => setOpen(true)} />
      </div>
      <Popup visible={open} position='left' closeOnMaskClick onClose={onClose} bodyStyle={{ width: '100%', height: '100%' }}>
        { open && (<Channels onClose={onClose} tabActiveIndex={active} onChannelClick={setActive} />) }
      </Popup>
      <MoreAction />
    </div>
  )
}

export default Home
