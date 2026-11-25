import NavBar from '@/components/NavBar'
import styles from './index.module.scss'
import Input from '@/components/Input'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import classNames from 'classnames'
// import { useDispatch } from 'react-redux'
import { useAppDispatch } from '@/store/hooks'
import { sendCode, login } from '@/store/modules/login'
import { Toast } from 'antd-mobile'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [time, setTime] = useState(0)
  // const dispatch = useDispatch()
  const dispatch = useAppDispatch()
  const { values: { mobile, code }, handleSubmit, handleChange, errors, handleBlur, touched, isValid, setTouched } = useFormik({
    initialValues: {
      mobile: '13911111111',
      code: '246810'
    },
    onSubmit: async values => {
      await dispatch(login(values))
      Toast.show({
        icon: 'success',
        content: '登录成功',
        duration: 1500
      })
      const from = location.state?.from || '/home'
      navigate(from, { replace: true })
    },
    // 表单校验方式一：自定义表单验证
    // validate: values => {
    //   const errors = {}
    //   if (!values.mobile) {
    //     errors.mobile = '手机号不能为空'
    //   } else if (!/^1[3456789]\d{9}$/.test(values.mobile)) {
    //     errors.mobile = '请输入正确的手机号'
    //   }
    //   if (!values.code) {
    //     errors.code = '验证码不能为空'
    //   }
    //   return errors
    // },
    // 表单校验方式二：使用 Yup 验证
    validationSchema: Yup.object({
      mobile: Yup.string().required('手机号不能为空').matches(/^1[3456789]\d{9}$/, '请输入正确的手机号'),
      code: Yup.string().required('验证码不能为空')
    })
  })
  const onExtraClick = async () => {
    if (time > 0) return
    if (!/^1[3-9]\d{9}$/.test(mobile)) {
      setTouched({ mobile: true })
      return
    }
    await dispatch(sendCode(mobile))
    Toast.show({
      icon: 'success',
      content: '验证码已发送',
      duration: 1500
    })
    setTime(60)
    let timeId = setInterval(() => {
      setTime((data) => {
        if (data === 1) clearInterval(timeId)
        return data - 1
      })
    }, 1000)
  }
  return (
    <div className={styles.root}>
      <NavBar>登录</NavBar>
      <div className="content">
        <h3>短信登陆</h3>
        <form onSubmit={handleSubmit}>
          <div className="input-item">
            <Input placeholder="请输入手机号" value={mobile} onChange={handleChange} name="mobile" autoComplete="off" onBlur={handleBlur} maxLength={11} />
            {touched.mobile && errors.mobile && <div className="validate">{errors.mobile}</div>}
          </div>
          <div className="input-item">
            <Input extra={time === 0 ? '获取验证码' : `${time}s后获取`} placeholder="请输入验证码" value={code} onChange={handleChange} name="code" autoComplete="off" onBlur={handleBlur} maxLength={6} onExtraClick={onExtraClick} />
            {touched.code && errors.code && <div className="validate">{errors.code}</div>}
          </div>
          <button type="submit" className={classNames('login-btn', { disabled: !isValid })} disabled={!isValid}>登录</button>
        </form>
      </div>
    </div>
  )
}

export default Login
