import Icon from '@/components/Icon'
import styles from './index.module.scss'
import { useSelector } from 'react-redux'
// import { differenceBy } from 'lodash'
import differenceBy from 'lodash/differenceBy'
import { createSelector } from '@reduxjs/toolkit'
import classNames from 'classnames'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { delChannel, addChannel } from '@/store/modules/home'
import { Toast } from 'antd-mobile'

// 1. 基础选择器：分别取出 tabs 和 allChannels，避免返回新对象
const selectTabs = (state) => state.home.tabs
const selectAllChannels = (state) => state.home.allChannels

// 2. 记忆化选择器：定义在组件外部！
// 只有当 tabs 或 allChannels 发生变化时，才会重新执行 differenceBy 计算
const selectRecommendChannels = createSelector(
  [selectTabs, selectAllChannels],
  (tabs, allChannels) => {
    // 这里的逻辑是：从 allChannels 中剔除掉 tabs 已经有的频道
    return differenceBy(allChannels, tabs, 'id')
  }
)

/**
 * 频道管理组件
 * @param {Number} props.tabActiveIndex 用户选中的频道的索引
 * @param {Function} props.onClose 关闭频道管理抽屉时的回调函数
 * @param {Function} props.onChannelClick 当点击频道列表中的某个频道时的会带哦函数
 */
const Channels = ({ tabActiveIndex, onClose, onChannelClick }) => {
  // const { tabs } = useSelector(state => state.home)
  // const recommendChannels = useSelector(state => {
  //   const { tabs, allChannels } = state.home
  //   // return allChannels.filter(item => !tabs.find(tab => tab.id === item.id))
  //   return differenceBy(allChannels, tabs, 'id')
  // })
  // 3. 在组件内分别读取状态
  const tabs = useSelector(selectTabs)
  // 4. 读取计算后的推荐频道
  const recommendChannels = useSelector(selectRecommendChannels)
  
  const dispatch = useDispatch()
  // 编辑状态
  const [editing, setEditing] = useState(false)
  const del = (item, index) => {
    if (tabs.length <= 4) return Toast.show('频道至少保留4个')
    dispatch(delChannel(item))
    if (index < tabActiveIndex) {
      onChannelClick(tabActiveIndex - 1)
    } else if (index === tabActiveIndex) {
      onChannelClick(0)
    }
  }
  const add = (item) => {
    dispatch(addChannel(item))
  }
  return (
    <div className={styles.root}>
      {/* 顶部栏：带关闭按钮 */}
      <div className="channel-header">
        <Icon type="iconbtn_channel_close" onClick={onClose} />
      </div>

      {/* 频道列表 */}
      <div className="channel-content">
        {/* 当前已选择的频道列表 */}
        <div className={classNames('channel-item', { edit: editing })}>
          <div className="channel-item-header">
            <span className="channel-item-title">我的频道</span>
            <span className="channel-item-title-extra">
              点击{ editing ? '删除' : '进入' }频道
            </span>
            <span className="channel-item-edit" onClick={() => setEditing(!editing)}>
              { editing ? '完成' : '编辑' }
            </span>
          </div>

          <div className="channel-list">
            {
              tabs.map((item, index) => (
                <span key={item.id} className={classNames('channel-list-item', { 'selected': tabActiveIndex === index })} onClick={() => {
                  if (editing) return
                  onChannelClick(index)
                  onClose()
                }}>
                  { item.name }
                  { item.id !== 0 && (<Icon type="iconbtn_tag_close" onClick={() => del(item, index)} />) }
                </span>
              ))
            }
          </div>
        </div>

        {/* 推荐的频道列表 */}
        <div className="channel-item">
          <div className="channel-item-header">
            <span className="channel-item-title">频道推荐</span>
            <span className="channel-item-title-extra">点击添加频道</span>
          </div>
          <div className="channel-list">
            {
              recommendChannels.map(item => (
                <span key={item.id} className="channel-list-item" onClick={() => add(item)}>
                  + { item.name }
                </span>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Channels
