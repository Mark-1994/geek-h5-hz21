import styles from './index.module.scss'
import classNames from 'classnames'
import { useState, useEffect, useRef } from 'react'


type Props = Omit<React.DetailedHTMLProps<React.TextareaHTMLAttributes<HTMLTextAreaElement>, HTMLTextAreaElement>, 'maxLength' | 'value' | 'onChange'> & {
  maxLength?: number
  className?: string
  autoFocus?: boolean
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
}
const Textarea = ({ maxLength = 100, className, autoFocus, ...rest }: Props) => {
  const inputRef = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (!autoFocus) return
    inputRef.current!.focus()
    inputRef.current!.setSelectionRange(-1, -1)
  }, [autoFocus])
  const [value, setValue] = useState(rest.value || '')
  // 获取事件对象e的类型技巧
  // 直接给原生的元素注册对应的事件，通过鼠标悬浮查看e的类型
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
