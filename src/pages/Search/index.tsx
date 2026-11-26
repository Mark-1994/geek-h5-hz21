import Icon from '@/components/Icon'
import NavBar from '@/components/NavBar'
import classnames from 'classnames'
import { useNavigate } from 'react-router'
import styles from './index.module.scss'
import { useState, useRef, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { getSuggestList, clearSuggestions, addSearchList, clearHistories } from '@/store/modules/search'

const Search = () => {
  const { suggestions, histories } = useAppSelector(state => state.search)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const timerRef = useRef(-1)
  // 是否显示搜索
  const [isSearching, setIsSearching] = useState(false)
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value.trim() // 输入框最新的值
    setKeyword(text)
    clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      if (text) {
        setIsSearching(true)
        dispatch(getSuggestList(text))
      } else {
        setIsSearching(false)
      }
    }, 500)
  }
  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current)
    }
  }, [])
  const onClear = () => {
    setKeyword('')
    setIsSearching(false)
    dispatch(clearSuggestions())
  }
  const onSearch = (key: string) => {
    if (!key) return
    dispatch(addSearchList(key))
    navigate(`/search/result?key=${key}`)
  }
  const onClearHistory = () => {
    dispatch(clearHistories())
  }
  return (
    <div className={styles.root}>
      {/* 顶部导航栏 */}
      <NavBar
        className="navbar"
        onLeftClick={() => navigate(-1)}
        extra={
          <span className="search-text" onClick={() => onSearch(keyword)}>搜索</span>
        }
      >
        <div className="navbar-search">
          <Icon type="iconbtn_search" className="icon-search" />

          <div className="input-wrapper">
            {/* 输入框 */}
            <input type="text" placeholder="请输入关键字搜索" value={keyword} onChange={onChange} />

            {/* 清空输入框按钮 */}
            <Icon type="iconbtn_tag_close" className="icon-close" onClick={onClear} />
          </div>
        </div>
      </NavBar>

      {/* 搜索历史 */}
      <div className="history" style={{ display: isSearching ? 'none' : 'block' }}>
        <div className="history-header">
          <span>搜索历史</span>
          <span>
            <Icon type="iconbtn_del" onClick={onClearHistory} />清除全部
          </span>
        </div>

        <div className="history-list">
          {
            histories.map((item, index) => (
              <span className="history-item" key={index} onClick={() => onSearch(item)}>
                {index !== 0 && <span className="divider"></span>}{item}
              </span>
            ))
          }
        </div>
      </div>

      {/* 搜素建议结果列表 */}
      <div className={classnames('search-result', { show: isSearching })}>
        {
          suggestions.map((item, index) => (
            <div className="result-item" key={index} onClick={() => onSearch(item)}>
              <Icon className="icon-search" type="iconbtn_search" />
              <div className="result-value" dangerouslySetInnerHTML={{ __html: item.replace(new RegExp(keyword, 'ig'), (match) => `<span>${match}</span>`) }}>
                {/* <span>{'高亮'}</span>{`其余`} */}
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Search
