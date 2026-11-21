import styles from './index.module.scss'
import Tabs from '@/components/Tabs'
import { useDispatch, useSelector } from 'react-redux'
import { getUserChannels } from '@/store/modules/home'
import { useEffect } from 'react'

const Home = () => {
  const dispatch = useDispatch()
  const { tabs } = useSelector(state => state.home)
  useEffect(() => {
    dispatch(getUserChannels())
  }, [dispatch])
  return (
    <div className={styles.root}>
      <Tabs tabs={tabs} />
    </div>
  )
}

export default Home
