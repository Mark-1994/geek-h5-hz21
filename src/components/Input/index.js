import styles from './index.module.scss'
import classNames from 'classnames'

const Input = ({ extra, onExtraClick, className, ...rest }) => {
  return <div className={styles.root}>
    <input className={classNames('input', className)} {...rest} />
    {extra && <div className="extra" onClick={onExtraClick}>{ extra }</div>}
  </div>
}

export default Input
