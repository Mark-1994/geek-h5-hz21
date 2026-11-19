import NavBar from '@/components/NavBar'
import styles from './index.module.scss'
import {
  List,
  DatePicker,
  Popup,
  Toast,
  // Avatar
 } from 'antd-mobile'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProfile, updateProfile } from '@/store/modules/profile'
import classNames from 'classnames'
import EditInput from '@/pages/Profile/Edit/components/EditInput'

const { Item } = List
const Edit = () => {
  // 日期选择弹窗
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState({
    visible: false,
    type: ''
  })
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getProfile())
  }, [dispatch])
  // 获取redux中的profile数据
  const { profile } = useSelector(state => state.profile)
  const onClose = () => {
    setOpen({
      visible: false,
      type: ''
    })
  }
  const onCommit = async (type, value) => {
    const key = type === '昵称' ? 'name' : 'intro'
    await dispatch(updateProfile({ [key]: value }))
    Toast.show({
      type: 'success',
      content: '修改成功',
      duration: 1500
    })
    onClose()
  }
  return (
    <div className={styles.root}>
      <NavBar>个人信息</NavBar>
      <div className="wrapper">
        <List className="profile-list">
          <Item arrowIcon extra={
            <span className="avatar-wrapper">
              {/* <Avatar src={profile.photo} style={{ '--border-radius': '50%', '--size': '30px' }} /> */}
              <img src={profile.photo} alt="" />
            </span>
          } onClick={() => {}}>头像</Item>
          <Item arrowIcon extra={profile.name} onClick={() => setOpen(data => ({ ...data, visible: true, type: '昵称' }))}>昵称</Item>
          <Item arrowIcon extra={
            <span className={classNames('intro', profile.intro ? 'normal' : '')}>{profile.intro || '未填写'}</span>
          } onClick={() => setOpen(data => ({ ...data, visible: true, type: '简介' }))}>简介</Item>
        </List>
        <List className="profile-list">
          <Item arrowIcon extra={profile.gender === 0 ? '男' : '女'} onClick={() => {}}>性别</Item>
          <Item arrowIcon extra={profile.birthday} onClick={() => setVisible(true)}>
            生日
            <DatePicker visible={visible} value={new Date(profile.birthday)} onClose={() => setVisible(false)} min={new Date(new Date().setFullYear(new Date().getFullYear() - 100))} max={new Date()}></DatePicker>
          </Item>
        </List>
      </div>
      <div className="logout">
        <button className="btn">
          退出登录
        </button>
      </div>
      <Popup visible={open.visible} position='right' closeOnMaskClick onClose={() => onClose()} bodyStyle={{ width: '100%', height: '100%' }}>
        { open.visible && (<EditInput onClose={onClose} type={open.type} onCommit={onCommit} />) }
      </Popup>
    </div>
  )
}

export default Edit
