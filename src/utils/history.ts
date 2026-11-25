// 创建一个 history.js 模块（作为全局跳转中转站）
// src/utils/history.js
export const customNavigate: {
  navigate: null | ((pathname: string, state?: object) => void)
  location: null | { pathname: string }
} = {
  navigate: null,
  // 可以在这里存当前的路由，方便后续需要时读取
  location: null,
};
