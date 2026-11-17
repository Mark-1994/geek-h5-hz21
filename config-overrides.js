// 用于覆盖webpack的配置
const { override, addWebpackAlias, addPostcssPlugins } = require('customize-cra')
const path = require('path')
const pxToVw = require('postcss-px-to-viewport-8-plugin')

// 配置别名
const alias = addWebpackAlias({
  '@': path.join(__dirname, 'src'),
  '@scss': path.join(__dirname, 'src/assets/styles'),
})

const postcssPlugins = addPostcssPlugins([
  pxToVw({
    viewportWidth: 375
  })
])

module.exports = override(alias, postcssPlugins)
