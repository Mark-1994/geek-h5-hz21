import NavBar from '@/components/NavBar'
import styles from './index.module.scss'
import Input from '@/components/Input'

const Login = () => {
  return (
    <div className={styles.root}>
      <NavBar>登录</NavBar>
      <div className="content">
        <h3>短信登陆</h3>
        <form>
          <div className="input-item">
            {/* <input type="text" placeholder="请输入手机号" /> */}
            <Input placeholder="请输入手机号" />
            {/* <div className="validate">手机号验证错误信息</div> */}
          </div>
          <div className="input-item">
            {/* <input type="text" placeholder="请输入验证码" /> */}
            <Input extra="获取验证码" placeholder="请输入验证码" />
            {/* <div className="validate">验证码验证错误信息</div> */}
          </div>
          <button type="submit" className="login-btn">登录</button>
        </form>
      </div>
    </div>
  )
}

export default Login
