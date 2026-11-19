import NavBar from '@/components/NavBar'
import styles from './index.module.scss'
import {
  List,
  DatePicker,
  Popup,
  Toast,
  Modal,
  // Avatar
 } from 'antd-mobile'
import { useState, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProfile, updateProfile, updatePhoto } from '@/store/modules/profile'
import classNames from 'classnames'
import EditInput from '@/pages/Profile/Edit/components/EditInput'
import EditList from '@/pages/Profile/Edit/components/EditList'
import dayjs from 'dayjs'
import { logout } from '@/store/modules/login'
import { useNavigate } from 'react-router-dom'

const { Item } = List
const Edit = () => {
  const navigation = useNavigate()
  const fileRef = useRef(null)
  // 日期选择弹窗
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState({
    visible: false,
    type: ''
  })
  const [listOpen, setListOpen] = useState({
    visible: false, // 控制列表弹出层的显示和隐藏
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
    setListOpen({
      visible: false,
      type: ''
    })
  }
  const onCommit = async (type, value) => {
    const keyMap = {
      昵称: 'name',
      简介: 'intro'
    }
    await dispatch(updateProfile({ [keyMap[type] || type]: value }))
    Toast.show({
      type: 'success',
      content: '修改成功',
      duration: 1500
    })
    onClose()
  }
  const config = {
    photo: [{
      title: '拍照',
      onClick: () => {
        // H5 没有调用手机相机拍照的能力
      }
    }, {
      title: '本地选择',
      onClick: () => {
        fileRef.current.click()
      }
    }],
    gender: [{
      title: '男',
      onClick: () => {
        onCommit('gender', 0)
      }
    }, {
      title: '女',
      onClick: () => {
        onCommit('gender', 1)
      }
    }]
  }
  const onFileChange = async (e) => {
    const file = e.target.files[0]
    const fd = new FormData()
    fd.append('photo', file)
    await dispatch(updatePhoto(fd))
    Toast.show({
      type: 'success',
      content: '修改成功',
      duration: 1500
    })
    onClose()
  }
  const onBirthChange = (e) => {
    onCommit('birthday', dayjs(e).format('YYYY-MM-DD'))
  }
  const logoutFn = async () => {
    Modal.confirm({
      title: '温馨提示',
      content: '你确定要退出吗',
      onConfirm: () => {
        dispatch(logout())
        navigation('/login')
        Toast.show({
          type: 'success',
          content: '退出成功',
          duration: 1500
        })
      }
    })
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
          } onClick={() => setListOpen(data => ({ ...data, visible: true, type: 'photo' }))}>头像</Item>
          <Item arrowIcon extra={profile.name} onClick={() => setOpen(data => ({ ...data, visible: true, type: '昵称' }))}>昵称</Item>
          <Item arrowIcon extra={
            <span className={classNames('intro', profile.intro ? 'normal' : '')}>{profile.intro || '未填写'}</span>
          } onClick={() => setOpen(data => ({ ...data, visible: true, type: '简介' }))}>简介</Item>
        </List>
        <List className="profile-list">
          <Item arrowIcon extra={profile.gender === 0 ? '男' : '女'} onClick={() => setListOpen(data => ({ ...data, visible: true, type: 'gender'}))}>性别</Item>
          <Item arrowIcon extra={profile.birthday} onClick={() => setVisible(true)}>
            生日
            <DatePicker visible={visible} value={new Date(profile.birthday)} onClose={() => setVisible(false)} min={new Date(new Date().setFullYear(new Date().getFullYear() - 100))} max={new Date()} title="选择生日" onConfirm={onBirthChange}></DatePicker>
          </Item>
        </List>
      </div>
      <input type="file" hidden ref={fileRef} style={{ display: 'none' }} onChange={onFileChange} />
      <div className="logout">
        <button className="btn" onClick={logoutFn}>
          退出登录
        </button>
      </div>
      <Popup visible={open.visible} position='right' closeOnMaskClick onClose={() => onClose()} bodyStyle={{ width: '100%', height: '100%' }}>
        { open.visible && (<EditInput onClose={onClose} type={open.type} onCommit={onCommit} />) }
      </Popup>
      {/* 列表的弹出层组件 */}
      <Popup visible={listOpen.visible} position="bottom" closeOnMaskClick onClose={onClose}>
        { listOpen.visible && (<EditList config={config} onClose={onClose} type={listOpen.type} />) }
      </Popup>
    </div>
  )
}

export default Edit
