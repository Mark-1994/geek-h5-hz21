import Icon from '@/components/Icon'
import classnames from 'classnames'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import relativeTime from 'dayjs/plugin/relativeTime'
import styles from './index.module.scss'
import Img from '@/components/Img'
import { useDispatch } from 'react-redux'
import { useAppSelector } from '@/store/hooks'
import { setMoreAction } from '@/store/modules/home'
import { useNavigate } from 'react-router-dom'

dayjs.locale('zh-cn')
dayjs.extend(relativeTime)

/**
 * 文章列表项组件
 * @param {String} articleId 文章ID
 * @param {Number} coverType 封面类型：0-无图|1-单图|3-三图
 * @param {Array} coverImages 封面图片
 * @param {String} title 标题
 * @param {String} authorName 作者
 * @param {Number} commentCount 回复数
 * @param {String} publishDate 发布日期
 */
type Props = {
  art_id: string,
  coverType: number,
  coverImages: string[],
  title: string,
  authorName: string,
  commentCount: number,
  publishDate: string,
  isShow?: boolean
}
const ArticleItem = ({
  art_id: articleId,
  coverType,
  coverImages,
  title,
  authorName,
  commentCount,
  publishDate,
  isShow = true
}: Props) => {
  const dispatch = useDispatch()
  const { token } = useAppSelector(state => state.login)
  const navigate = useNavigate()
  return (
    <div className={styles.root} onClick={() => navigate(`/article/${articleId}`)}>
      <div className={classnames(
        'article-content',
        coverType === 0 ? 'none-mt' : '',
        coverType === 3 ? 't3' : ''
      )}
      >
        {/* 标题 */}
        <h3>{title}</h3>

        {/* 封面图 */}
        {coverType !== 0 && (
          <div className="article-imgs">
            {coverImages.map((image, i) => {
              return (
                <div className="article-img-wrapper" key={i}>
                  <Img src={image} alt="" />
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* 底部信息栏 */}
      <div className={classnames('article-info', coverType === 0 ? 'none-mt' : '')}>
        <span>{authorName}</span>
        <span>{commentCount} 评论</span>
        <span>{dayjs().from(publishDate)}</span>
        <span className="close">
          { !!token && isShow && <Icon type="iconbtn_essay_close" onClick={() => dispatch(setMoreAction({ visible: true, articleId }))} /> }
        </span>
      </div>
    </div>
  )
}

export default ArticleItem
