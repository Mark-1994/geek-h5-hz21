import Icon from '@/components/Icon'
import styles from './index.module.scss'
import { useNavigate } from 'react-router-dom'
import classNames from 'classnames'
import { ReactElement } from 'react'

type Props = {
  children: string | ReactElement
  extra?: string | ReactElement
  onLeftClick?: () => void
  className?: string
}
// 通过 props 得到 history match location 参数前提是，这个组件必须是通过路由配置的
const NavBar = ({ children, extra, onLeftClick, className }: Props) => {
  const navigate = useNavigate()
  const back = () => {
    onLeftClick ? onLeftClick() : navigate(-1)
  }
  return (
    <div className={classNames(styles.root, className)}>
      <div className="left">
        <Icon type="iconfanhui" onClick={back} />
      </div>
      <div className="title">{ children }</div>
      <div className="right">{ extra }</div>
    </div>
  )
}

export default NavBar
