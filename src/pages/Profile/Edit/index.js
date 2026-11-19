import NavBar from '@/components/NavBar'
import styles from './index.module.scss'
import {
  List,
  DatePicker,
  // Avatar
 } from 'antd-mobile'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProfile } from '@/store/modules/profile'
import classNames from 'classnames'

const { Item } = List
const Edit = () => {
  // 日期选择弹窗
  const [visible, setVisible] = useState(false)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getProfile())
  }, [dispatch])
  // 获取redux中的profile数据
  const { profile } = useSelector(state => state.profile)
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
          <Item arrowIcon extra={profile.name} onClick={() => {}}>昵称</Item>
          <Item arrowIcon extra={
            <span className={classNames('intro', profile.intro ? 'normal' : '')}>{profile.intro || '未填写'}</span>
          } onClick={() => {}}>简介</Item>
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
    </div>
  )
}

export default Edit
