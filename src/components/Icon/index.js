import classNames from 'classnames'

const Icon = ({ type, className, ...rest }) => {
  // 内部做显式警告
  if (process.env.NODE_ENV === 'development' && !type) {
    console.warn('[Icon] 缺少必传的 type 属性')
  }
  return (
    <svg aria-hidden="true" className={classNames('icon', className)} {...rest}>
      <use xlinkHref={`#${type}`}></use>
    </svg>
  )
}

export default Icon
