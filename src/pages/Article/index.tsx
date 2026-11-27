import Icon from "@/components/Icon"
import NavBar from "@/components/NavBar"
// import ContentLoader from "react-content-loader"
import { useNavigate, useParams } from "react-router"
import styles from './index.module.scss'
import { useEffect, useState, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { getArticleDetail, getCommentList, getMoreCommentList } from '@/store/modules/article'
import classNames from 'classnames'
import dayjs from 'dayjs'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js'
import 'highlight.js/styles/vs2015.css'
import throttle from 'lodash/throttle'
import NoComment from './components/NoComment'
import CommentItem from './components/CommentItem'
import { InfiniteScroll } from 'antd-mobile'
import CommentFooter from './components/CommentFooter'
import Sticky from '@/components/Sticky'
import Share from './components/Share'
import { Popup } from 'antd-mobile'

const Article = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { id } = useParams()
  const { detail, comment } = useAppSelector(state => state.article)
  useEffect(() => {
    if (id) dispatch(getArticleDetail(id))
  }, [dispatch, id])
  useEffect(() => {
    // 获取内容中所有的code标签
    const codes = document.querySelectorAll('.dg-html pre > code')
    codes.forEach((el) => {
      // 让code进行高亮
      hljs.highlightElement(el as HTMLElement)
    })
  }, [detail])
  const [isShowAuthor, setIsShowAuthor] = useState(false)
  const authRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onScroll = throttle(() => {
      const rect = authRef.current?.getBoundingClientRect()
      if (rect && rect.top <= 0) {
        setIsShowAuthor(true)
      } else {
        setIsShowAuthor(false)
      }
    }, 300)
    document.addEventListener('scroll', onScroll)
    return () => {
      document.removeEventListener('scroll', onScroll)
    }
  }, [])
  useEffect(() => {
    if (id) dispatch(getCommentList(id))
  }, [dispatch, id])
  const hasMore = comment.last_id !== comment.end_id
  const loadMore = async () => {
    if (id) await dispatch(getMoreCommentList(id, comment.last_id))
  }
  const commentRef = useRef<HTMLDivElement>(null)
  const isShowComment = useRef(false)
  const onShowComment = () => {
    if (isShowComment.current) {
      window.scrollTo(0, 0)
    } else {
      window.scrollTo(0, commentRef.current!.offsetTop)
    }
    isShowComment.current = !isShowComment.current
  }
  const [share, setShare] = useState(false)
  const onCloseShare = () => setShare(false)
  return (
    <div className={styles.root}>
      <div className="root-wrapper">

        {/* 顶部导航栏 */}
        <NavBar
          className="navBar"
          onLeftClick={() => navigate(-1)}
          extra={
            <span>
              <Icon type="icongengduo" />
            </span>
          }
        >
          {isShowAuthor ? (<div className="nav-author">
            <img src={detail.aut_photo} alt="" />
            <span className="name">{detail.aut_name}</span>
            <span className={classNames('follow', {
              'followed': detail.is_followed
            })}>{detail.is_followed ? '已关注' : '关注'}</span>
          </div>) : ''}
        </NavBar>

        {false ? (
          // 数据正在加载时显示的骨架屏界面
          // <ContentLoader
          //   speed={2}
          //   width={375}
          //   height={230}
          //   viewBox="0 0 375 230"
          //   backgroundColor="#f3f3f3"
          //   foregroundColor="#ecebeb"
          // >
          //   {/* https://skeletonreact.com/ */}
          //   <rect x="16" y="8" rx="3" ry="3" width="340" height="10" />
          //   <rect x="16" y="26" rx="0" ry="0" width="70" height="6" />
          //   <rect x="96" y="26" rx="0" ry="0" width="50" height="6" />
          //   <rect x="156" y="26" rx="0" ry="0" width="50" height="6" />
          //   <circle cx="33" cy="69" r="17" />
          //   <rect x="60" y="65" rx="0" ry="0" width="45" height="6" />
          //   <rect x="304" y="65" rx="0" ry="0" width="52" height="6" />
          //   <rect x="16" y="114" rx="0" ry="0" width="340" height="15" />
          //   <rect x="263" y="208" rx="0" ry="0" width="94" height="19" />
          //   <rect x="16" y="141" rx="0" ry="0" width="340" height="15" />
          //   <rect x="16" y="166" rx="0" ry="0" width="340" height="15" />
          // </ContentLoader>
          <></>
        ) : (
          // 数据加载完成后显示的实际界面
          <>
            <div className="wrapper">
              <div className="article-wrapper">

                {/* 文章描述信息栏 */}
                <div className="header">
                  <h1 className="title">{detail.title}</h1>

                  <div className="info">
                    <span>{detail.pubdate}</span>
                    <span>{detail.read_count} 阅读</span>
                    <span>{detail.comm_count} 评论</span>
                  </div>

                  <div className="author" ref={authRef}>
                    <img src={detail.aut_photo} alt="" />
                    <span className="name">{detail.aut_name}</span>
                    <span className={classNames('follow', {
                      followed: detail.is_followed
                    })}>{detail.is_followed ? '已关注' : '关注'}</span>
                  </div>
                </div>

                {/* 文章正文内容区域 */}
                <div className="content">
                  <div className="content-html dg-html" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(detail.content) }}></div>
                  <div className="date">发布文章时间：{dayjs(detail.pubdate).format('YYYY-MM-DD')}</div>
                </div>

              </div>
              <div className="comment">
                <Sticky offset={46}>
                  <div className="comment-header" ref={commentRef}>
                    <span>全部评论（{detail.comm_count}）</span>
                    <span>{detail.like_count} 点赞</span>
                  </div>
                </Sticky>
                {
                  detail.comm_count === 0 ? <NoComment /> : (
                    comment.results?.map(item => <CommentItem key={item.com_id} {...item} />)
                  )
                }
                <InfiniteScroll loadMore={loadMore} hasMore={hasMore} />
              </div>
            </div>
          </>
        )}
        <CommentFooter {...detail} onShowComment={onShowComment} onShare={() => setShare(true)} />
      </div>
      <Popup visible={share} position="bottom" closeOnMaskClick onClose={onCloseShare}>
        <Share onClose={onCloseShare} />
      </Popup>
    </div>
  )
}

export default Article
