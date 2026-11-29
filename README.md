# 极客园 H5（geek-h5-hz21）

一款基于 React 19 的移动端 Web 应用（资讯/问答/视频/个人中心），使用 TypeScript 编写，采用 antd-mobile 组件库与 Redux Toolkit 状态管理。

> **项目预览地址**：[https://mark-1994.github.io/geek-h5-hz21/](https://mark-1994.github.io/geek-h5-hz21/)

> **接口文档地址**：[https://geek.itheima.net/api.html](https://geek.itheima.net/api.html)

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 核心框架 | React 19 + TypeScript |
| 路由 | react-router-dom v7 |
| 状态管理 | Redux Toolkit（@reduxjs/toolkit + react-redux） |
| UI 组件库 | antd-mobile v5 |
| 网络请求 | axios |
| 表单 | formik + yup |
| 样式 | Sass + postcss-px-to-viewport（移动端适配） |
| 其他 | dayjs、lodash、classnames、dompurify、highlight.js、socket.io-client |
| 构建工具 | Create React App + craco |

## 功能模块

- **首页**：频道列表、文章信息流、下拉刷新/上拉加载更多
- **文章详情**：文章内容渲染（代码高亮）、评论、点赞
- **问答（Question）**
- **视频（Video）**
- **搜索（Search）**：搜索历史与搜索建议
- **个人中心（Profile）**：个人信息编辑
- **登录（Login）**：短信验证码登录，AuthRoute 路由鉴权
- **404 页面（NotFound）**

## 公共组件

`AuthRoute`、`Icon`、`Img`、`Input`、`Textarea`、`NavBar`、`Sticky`、`Tabs`、`KeepAlive`

## 项目结构

```
src/
├── assets/        # 静态资源
├── components/    # 公共组件
├── pages/         # 页面模块（Home / Article / Question / Video / Search / Profile / Login / Layout / NotFound）
├── store/         # Redux 状态管理
├── utils/         # 工具函数（如 http 请求封装）
├── App.tsx        # 根组件
└── index.tsx      # 入口文件
```

## 快速开始

### 环境要求

- Node.js ≥ 14
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动开发服务

```bash
npm start
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看项目（建议使用浏览器移动端模拟模式预览）。

### 构建生产版本

```bash
npm run build
```

构建产物输出至 `build` 目录。

### 运行测试

```bash
npm test
```

## 部署

项目已配置 GitHub Pages 部署（`package.json` 中的 `homepage` 字段），执行构建后可将 `build` 目录发布至 `gh-pages` 分支。

## 许可证

[MIT](https://opensource.org/licenses/MIT)
