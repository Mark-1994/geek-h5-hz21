import { useLocation } from 'react-router-dom'
import styles from './index.module.scss'
import type { ComponentType } from 'react'

interface Props {
  /** 需要缓存的路径（精确匹配） */
  alivePath: string
  component: ComponentType
}

const KeepAlive = ({ alivePath, component: Component }: Props) => {
  const { pathname } = useLocation()
  // 精确匹配：只缓存 /home，/home/question 等子页面不命中
  const matched = pathname === alivePath

  return (
    <div
      className={styles.root}
      style={
        matched
          ? { zIndex: 1, visibility: 'visible' }
          : { zIndex: -1, visibility: 'hidden', pointerEvents: 'none' }
      }
      aria-hidden={!matched}
    >
      <Component />
    </div>
  )
}

export default KeepAlive
