import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'
import '@scss/index.scss'
import { Provider } from 'react-redux'
import store from '@/store'
import { unstableSetRender } from 'antd-mobile'
import dayjs from 'dayjs'
// 扩展dayjs插件，实现相对时间
import relativeTime from 'dayjs/plugin/relativeTime'
// 导入中文语言包
import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')
dayjs.extend(relativeTime)

// antd-mobile v5 默认兼容 React 16 ~ 18 版本，该兼容弹窗（Toast/Dialog）的方式以及接口将在下一个 major 版本被移除
unstableSetRender((node, container) => {
  (container as any)._reactRoot ||= ReactDOM.createRoot(container);
  const root = (container as any)._reactRoot;
  root.render(node);
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    root.unmount();
  };
})

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
