import styles from './index.module.scss'
import Tabs from '@/components/Tabs'
import { useDispatch, useSelector } from 'react-redux'
import { getUserChannels } from '@/store/modules/home'
import { useEffect } from 'react'
import Icon from '@/components/Icon'

const Home = () => {
  const dispatch = useDispatch()
  const { tabs } = useSelector(state => state.home)
  useEffect(() => {
    dispatch(getUserChannels())
  }, [dispatch])
  return (
    <div className={styles.root}>
      <Tabs tabs={tabs} />
      {/* 频道 Tab 栏右侧的两个图标按钮：搜索、频道管理 */}
      <div className="tabs-opration">
        <Icon type="iconbtn_search" />
        <Icon type="iconbtn_channel" />
      </div>
    </div>
  )
}

export default Home
