import styles from './index.module.scss'
import classNames from 'classnames'
import { useState, useEffect, useRef } from 'react'

const Textarea = ({ maxLength = 100, className, autoFocus, ...rest }) => {
  const inputRef = useRef(null)
  useEffect(() => {
    if (!autoFocus) return
    inputRef.current.focus()
    inputRef.current.setSelectionRange(-1, -1)
  }, [autoFocus])
  const [value, setValue] = useState(rest.value || '')
  const onChange = (e) => {
    setValue(e.target.value)
    rest.onChange?.(e)
  }
  return (
    <div className={styles.root}>
      {/* 文本输入框 */}
      <textarea
        ref={inputRef}
        className={classNames('textarea', className)}
        maxLength={maxLength}
        { ...rest }
        value={value}
        onChange={onChange}
      />

      {/* 当前字数/最大允许字数 */}
      <div className="count">{value.length}/{maxLength}</div>
    </div>
  )
}

export default Textarea
