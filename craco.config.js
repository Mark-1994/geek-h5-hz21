// 扩展webpack配置
const path = require('path')
const pxToViewport = require('postcss-px-to-viewport-8-plugin')

module.exports = {
  webpack: {
    // 配置别名
    alias: {
      // @ 表示 src 目录
      '@': path.resolve(__dirname, 'src'),
      '@scss': path.resolve(__dirname, 'src/assets/styles')
    }
  },
  // Style (PostCSS) 配置
  style: {
    postcss: {
      mode: 'extends', // 告诉 CRACO 在 CRA 默认配置的基础上追加，而不是直接替换
      loaderOptions: {
        postcssOptions: {
          plugins: [
            pxToViewport({
              viewportWidth: 375
            })
          ]
        }
      }
    }
  },
  devServer: {
    client: {
      overlay: false // 关闭错误遮罩层
    }
  }
}
