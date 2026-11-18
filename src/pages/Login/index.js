import NavBar from '@/components/NavBar'
import styles from './index.module.scss'
import Input from '@/components/Input'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import classNames from 'classnames'

const Login = () => {
  const { values: { mobile, code }, handleSubmit, handleChange, errors, handleBlur, touched, isValid } = useFormik({
    initialValues: {
      mobile: '',
      code: ''
    },
    onSubmit: values => {
      console.log(values)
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
            <Input extra="获取验证码" placeholder="请输入验证码" value={code} onChange={handleChange} name="code" autoComplete="off" onBlur={handleBlur} maxLength={6} />
            {touched.code && errors.code && <div className="validate">{errors.code}</div>}
          </div>
          <button type="submit" className={classNames('login-btn', { disabled: !isValid })} disabled={!isValid}>登录</button>
        </form>
      </div>
    </div>
  )
}

export default Login
