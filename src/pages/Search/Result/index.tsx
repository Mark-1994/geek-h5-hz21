import ArticleItem from '@/pages/Home/components/ArticleItem'
import NavBar from '@/components/NavBar'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { useNavigate, useLocation } from 'react-router-dom'
import styles from './index.module.scss'
import { getSearchResult, clearResult } from '@/store/modules/search'
import { useState, useEffect } from 'react'
import { InfiniteScroll } from 'antd-mobile'

let page = 1
const SearchResult = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { result } = useAppSelector(state => state.search)
  const key = new URLSearchParams(location.search).get('key')!
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)
  const loadMore = async () => {
    if (loading) return
    setLoading(true)
    try {
      await dispatch(getSearchResult(key, page))
      page += 1
    } finally {
      setLoading(false)
    }
    if (page > 10) {
      setHasMore(false)
    }
  }
  useEffect(() => {
    return () => {
      dispatch(clearResult())
      page = 1
    }
  }, [dispatch])
  return (
    <div className={styles.root}>
      {/* 顶部导航栏 */}
      <NavBar onLeftClick={() => navigate(-1)} className="navBar">搜索结果</NavBar>
      <div className="article-list">
        {
          result.map(item => (
            <ArticleItem
              key={item.art_id}
              { ...item }
              art_id={"111"}
              coverType={item.cover.type}
              coverImages={item.cover.images}
              authorName={item.aut_name}
              commentCount={item.comm_count}
              publishDate={item.pubdate}
              isShow={false}
            />
          ))
        }
      </div>
      <InfiniteScroll loadMore={loadMore} hasMore={hasMore} />
    </div>
  )
}

export default SearchResult
