import styles from './index.module.scss'
import Tabs from '@/components/Tabs'

const Home = () => {
  const tabs = [
    {
      id: 1,
      name: '热门'
    },
    {
      id: 2,
      name: '最新'
    },
    {
      id: 3,
      name: '推荐'
    },
    {
      id: 4,
      name: '关注'
    },
    {
      id: 5,
      name: '收藏'
    }
  ]
  return (
    <div className={styles.root}>
      <Tabs tabs={tabs} />
    </div>
  )
}

export default Home
