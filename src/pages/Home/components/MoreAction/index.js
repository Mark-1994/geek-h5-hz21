import Icon from '@/components/Icon'
import { Modal } from 'antd-mobile'
import { useState } from 'react'
import styles from './index.module.scss'
import { useSelector, useDispatch } from 'react-redux'
import { setMoreAction, unLikeArticle, reportArticle } from '@/store/modules/home'

const list = [
  { id: 0, title: '其他问题' },
  { id: 1, title: '标题夸张' },
  { id: 2, title: '低俗色情' },
  { id: 3, title: '错别字多' },
  { id: 4, title: '旧闻重复' },
  { id: 5, title: '广告软文' },
  { id: 6, title: '内容不实' },
  { id: 7, title: '涉嫌违法犯罪' },
  { id: 8, title: '侵权' },
]
/**
 * 举报反馈菜单
 */
const FeedbackActionMenu = () => {
  const dispatch = useDispatch()
  const { moreAction } = useSelector(state => state.home)
  // 举报类型：normal 不感兴趣或拉黑作者 | junk 垃圾内容
  const [type, setType] = useState('normal')

  // 关闭弹框时的事件监听函数
  const onClose = () => {
    dispatch(setMoreAction({
      visible: false,
      articleId: ''
    }))
    setType('normal')
  }
  const unLike = async () => {
    await dispatch(unLikeArticle(moreAction.articleId))
    onClose()
  }
  const report = async (id) => {
    await dispatch(reportArticle(moreAction.articleId, id))
    onClose()
  }
  return (
    <div className={styles.root}>
      <Modal
        className="more-action-modal"
        title=""
        transparent
        maskClosable
        footer={[]}
        closeOnMaskClick
        onClose={onClose}
        visible={moreAction.visible}
        content={
          <div className="more-action">
            {/* normal 类型时的菜单内容 */}
            {type === 'normal' && (
              <>
                <div className="action-item" onClick={unLike}>
                  <Icon type="iconicon_unenjoy1" /> 不感兴趣
                </div>
                <div className="action-item" onClick={() => setType('junk')}>
                  <Icon type="iconicon_feedback1" />
                  <span className="text">反馈垃圾内容</span>
                  <Icon type="iconbtn_right" />
                </div>
                <div className="action-item">
                  <Icon type="iconicon_blacklist" /> 拉黑作者
                </div>
              </>
            )}

            {/* junk 类型时的菜单内容 */}
            {type === 'junk' && (
              <>
                <div className="action-item" onClick={() => setType('normal')}>
                  <Icon type="iconfanhui" />
                  <span className="back-text">反馈垃圾内容</span>
                </div>
                {
                  list.map(item => (
                    <div className="action-item" key={item.id} onClick={() => report(item.id)}>
                      { item.id === 0 ? (<><span className="text">其他问题</span><Icon type="iconbtn_right" /></>) : item.title }
                    </div>
                  ))
                }
              </>
            )}
          </div>
        }
      >
      </Modal>
    </div>
  )
}

export default FeedbackActionMenu
