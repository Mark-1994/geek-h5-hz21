// 用于覆盖webpack的配置
const { override, addWebpackAlias, addPostcssPlugins } = require('customize-cra')
const path = require('path')
// postcss-px-to-viewport 使用了 PostCSS 6/7 的旧版 API postcss.plugin，CRA 5 使用的是 PostCSS 8，存在兼容问题，改用 postcss-px-to-viewport-8-plugin 社区维护版本来替换它
const pxToVw = require('postcss-px-to-viewport-8-plugin')

// 配置别名
const alias = addWebpackAlias({
  '@': path.join(__dirname, 'src'),
  '@scss': path.join(__dirname, 'src/assets/styles'),
})

// addPostcssPlugins 底层逻辑是针对 CRA 4（PostCSS 7），而 CRA 5 升级到了 PostCSS 8，存在兼容问题，改用craco 来配置
const postcssPlugins = addPostcssPlugins([
  pxToVw({
    viewportWidth: 375
  })
])

module.exports = override(alias, postcssPlugins)
