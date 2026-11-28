import NavBar from '@/components/NavBar'
import NoComment from '../NoComment'
import http from '@/utils/request'
import { Popup, InfiniteScroll } from 'antd-mobile'
import {
  // useEffect,
  useState
} from 'react'
import CommentFooter from '../CommentFooter'
import CommentInput from '../CommentInput'
import CommentItem from '../CommentItem'
import styles from './index.module.scss'
import type { Comment } from '@/store/modules/article'
import { useAppDispatch } from '@/store/hooks'
import { updateComment } from '@/store/modules/article'

/**
 * 回复评论界面组件
 * @param {Object} props.originComment 原评论数据 
 * @param {String} props.articleId 文章ID 
 * @param {Function} props.onClose 关闭抽屉的回调函数
 */
type Props = {
  articleId: string
  onClose?: () => void
  originComment: Comment
}
const CommentReply = ({ originComment, articleId, onClose }: Props) => {
  const dispatch = useAppDispatch()
  // 评论相关数据
  const [comment, setComment] = useState({
    end_id: '',
    last_id: '',
    results: [] as Comment[],
    total_count: 0
  })

  // 抽屉表单状态
  const [drawerStatus, setDrawerStatus] = useState({
    visible: false,
    id: originComment.com_id
  })

  // useEffect(() => {
  //   // 加载回复评论的列表数据
  //   const loadData = async () => {
  //     const res = await http.get('/comments', {
  //       params: {
  //         type: 'c',
  //         source: originComment.com_id
  //       }
  //     })
  //     setComment(res.data)
  //   }

  //   // 只有当原评论数据的 com_id 字段有值才开始加载数据
  //   if (originComment?.com_id) {
  //     loadData()
  //   }
  // }, [originComment.com_id])

  // 展示评论窗口
  const onComment = () => {
    setDrawerStatus({
      visible: true,
      id: originComment.com_id
    })
  }

  // 关闭评论窗口
  const onCloseComment = () => {
    setDrawerStatus({
      visible: false,
      id: '0'
    })
  }

  // 发表评论后，插入到数据中
  const onAddReply = async (content: string) => {
    const res = await http.post('/comments', {
      target: originComment.com_id,
      content,
      art_id: articleId
    })
    setComment({
      ...comment,
      total_count: comment.total_count + 1,
      results: [res.data.new_obj, ...comment.results]
    })
    // 更新评论的状态
    dispatch(updateComment({
      ...originComment,
      reply_count: originComment.reply_count + 1
    }))
  }
  const hasMore = comment.end_id !== comment.last_id
  const loadMore = async () => {
    const res = await http.get('/comments', {
      params: {
        type: 'c',
        source: originComment.com_id
      }
    })
    setComment({
      ...res.data,
      results: [...comment.results, ...res.data.results]
    })
  }
  return (
    <div className={styles.root}>
      <div className="reply-wrapper">

        {/* 顶部导航栏 */}
        <NavBar className="transparent-navbar" onLeftClick={onClose}>
          <div>{comment.total_count}条回复</div>
        </NavBar>

        {/* 原评论信息 */}
        <div className="origin-comment">
          <CommentItem
            // type="origin"
            // commentId={originComment.com_id}
            // authorPhoto={originComment.aut_photo}
            // authorName={originComment.aut_name}
            // likeCount={originComment.like_count}
            // isFollowed={originComment.is_followed}
            // isLiking={originComment.is_liking}
            // content={originComment.content}
            // replyCount={originComment.reply_count}
            // publishDate={originComment.pubdate}
            {...originComment}
            type="reply"
          />
        </div>

        {/* 回复评论的列表 */}
        <div className="reply-list">
          <div className="reply-header">全部回复</div>

          {comment?.results?.length === 0 ? (
            <NoComment />
          ) : (
            comment?.results?.map(item => {
              return (
                <CommentItem
                  key={item.com_id}
                  // commentId={item.com_id}
                  // authorPhoto={item.aut_photo}
                  // authorName={item.aut_name}
                  // likeCount={item.like_count}
                  // isFollowed={item.is_followed}
                  // isLiking={item.is_liking}
                  // content={item.content}
                  // replyCount={item.reply_count}
                  // publishDate={item.pubdate}
                  {...item}
                  type="reply"
                />
              )
            })
          )}
          <InfiniteScroll loadMore={loadMore} hasMore={hasMore} />
        </div>

        {/* 评论工具栏，设置 type="reply" 不显示评论和点赞按钮 */}
        <CommentFooter
          type="reply"
          onComment={onComment}
        />
      </div>

      {/* 评论表单弹出层 */}
      <Popup visible={drawerStatus.visible} position="bottom" closeOnMaskClick onClose={onCloseComment} bodyStyle={{ width: '100%', height: '100%' }}>
        <div className="drawer-sidebar-wrapper">
          {drawerStatus.visible && (
            <CommentInput
              id={drawerStatus.id}
              name={originComment.aut_name}
              articleId={articleId}
              onClose={onCloseComment}
              onAddReply={onAddReply}
            />
          )}
        </div>
      </Popup>
    </div>
  )
}

export default CommentReply
