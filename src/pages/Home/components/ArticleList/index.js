import styles from './index.module.scss'
import ArticleItem from '../ArticleItem'
import { getArticleList } from '@/store/modules/home'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PullToRefresh, InfiniteScroll } from 'antd-mobile'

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
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const loadMore = async () => {
    if (loading) return
    if (!current.timestamp) return setHasMore(false)
    setLoading(true)
    try {
      await dispatch(getArticleList(channelId, current.timestamp, true))
    } finally {
      setLoading(false)
    }
  }
  if (!current) return null
  return (
    <div className={styles.root}>
      <PullToRefresh onRefresh={async () => {
        setHasMore(true)
        await dispatch(getArticleList(channelId, Date.now()))
      }}>
        <div className="articles">
          {
            current.list.map(item => (
              <div className="article-item" key={item.art_id}>
                <ArticleItem { ...item } coverType={item.cover.type} coverImages={item.cover.images} authorName={item.aut_name} commentCount={item.comm_count} publishDate={item.pubdate} />
              </div>
            ))
          }
        </div>
      </PullToRefresh>
      <InfiniteScroll loadMore={loadMore} hasMore={hasMore} />
    </div>
  )
}

export default ArticleList
