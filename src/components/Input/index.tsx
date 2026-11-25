import styles from './index.module.scss'
import classNames from 'classnames'
import { useEffect, useRef, InputHTMLAttributes } from 'react'

// 方式一： 继承 InputHTMLAttributes
interface Props extends InputHTMLAttributes<HTMLInputElement> {
  extra?: string,
  onExtraClick?: () => void,
  className?: string,
  autoFocus?: boolean
}

// 方式二： 使用 Omit 忽略属性
// type Props = Omit<React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, 'autoFocus' | 'type'> & {
//   extra?: string,
//   onExtraClick?: () => void,
//   className?: string,
//   autoFocus?: boolean,
//   type?: 'text' | 'password'
// }
const Input = ({ extra, onExtraClick, className, autoFocus, ...rest }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (autoFocus) inputRef.current!.focus()
  }, [autoFocus])
  return <div className={styles.root}>
    <input ref={inputRef} className={classNames('input', className)} {...rest} />
    {extra && <div className="extra" onClick={onExtraClick}>{ extra }</div>}
  </div>
}

export default Input
