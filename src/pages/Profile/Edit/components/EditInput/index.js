import styles from './index.module.scss'
import NavBar from '@/components/NavBar'
import Textarea from '@/components/Textarea'
import Input from '@/components/Input'
import { useSelector } from 'react-redux'
import { useState } from 'react'

const EditInput = ({ onClose, type, onCommit }) => {
  const { profile } = useSelector(state => state.profile)
  const defaultValue = type === '昵称' ? profile.name : profile.intro
  const [value, setValue] = useState(defaultValue || '')
  return (
    <div className={styles.root}>
      <NavBar extra={<span className="commit-btn" onClick={() => onCommit(type, value)}>提交</span>} onLeftClick={onClose}>编辑{type}</NavBar>
      <div className="content">
        <h3>{type}</h3>
        {
          type === '昵称' ? <Input value={value} placeholder="请输入昵称" className="input-wrap" onChange={e => setValue(e.target.value)} autoFocus /> : <Textarea value={value} maxLength={200} placeholder="请输入简介" onChange={e => setValue(e.target.value)} autoFocus />
        }
      </div>
    </div>
  )
}

export default EditInput
