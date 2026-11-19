import styles from './index.module.scss'
import classNames from 'classnames'
import { useEffect, useRef } from 'react'

const Input = ({ extra, onExtraClick, className, autoFocus, ...rest }) => {
  const inputRef = useRef(null)
  useEffect(() => {
    if (autoFocus) inputRef.current.focus()
  }, [autoFocus])
  return <div className={styles.root}>
    <input ref={inputRef} className={classNames('input', className)} {...rest} />
    {extra && <div className="extra" onClick={onExtraClick}>{ extra }</div>}
  </div>
}

export default Input
