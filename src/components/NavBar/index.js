import Icon from '@/components/Icon'
import styles from './index.module.scss'
import { useNavigate } from 'react-router-dom'

// 通过 props 得到 history match location 参数前提是，这个组件必须是通过路由配置的
const NavBar = ({ children, extra, onLeftClick }) => {
  const navigate = useNavigate()
  const back = () => {
    onLeftClick ? onLeftClick() : navigate(-1)
  }
  return (
    <div className={styles.root}>
      <div className="left">
        <Icon type="iconfanhui" onClick={back} />
      </div>
      <div className="title">{ children }</div>
      <div className="right">{ extra }</div>
    </div>
  )
}

export default NavBar
