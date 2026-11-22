import styles from './index.module.scss'
import ArticleItem from '../ArticleItem'
import { getArticleList } from '@/store/modules/home'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

/**
 * 文章列表组件
 * @param {String} props.channelId 当前文章列表所对应的频道ID
 * @param {String} props.aid 当前 Tab 栏选中的频道ID
 */
const ArticleList = ({ channelId, aid }) => {
  const dispatch = useDispatch()
  const { articles } = useSelector(state => state.home)
  const current = articles[channelId]
  useEffect(() => {
    if (channelId === aid && !current) {
      dispatch(getArticleList(channelId, Date.now()))
    }
  }, [channelId, aid, dispatch, current])
  if (!current) return null
  return (
    <div className={styles.root}>
      <div className="articles">
        {
          current.list.map(item => (
            <div className="article-item" key={item.art_id}>
              <ArticleItem { ...item } coverType={item.cover.type} coverImages={item.cover.images} authorName={item.aut_name} commentCount={item.comm_count} publishDate={item.pubdate} />
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default ArticleList
