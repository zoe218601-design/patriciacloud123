Patricia Yang — Light / Dark Edition

使用方式
1. 解压压缩包，打开 patricia-yang-site/index.html 预览。
2. 每个页面顶部均有 ☾ / ☀ 按钮，可随时切换亮色、暗色。
3. 第一次打开默认为亮色；在允许浏览器存储的情况下，选择会在刷新、
   页面跳转和重新打开后保留。正式部署时，所有页面共用同一主题选择。
4. 简体中文 / English / 繁体中文语言切换保持可用。
5. 部署时上传 patricia-yang-site 文件夹中的所有文件。

图片说明
本次提供的 14 个附件没有 assets 图片文件夹，压缩包不包含原始图片。
请把原网站的整个 assets 文件夹放回 patricia-yang-site/assets，或者仅把
本压缩包中的 HTML/CSS/JS 覆盖到原网站目录并保留原有 assets。
无需修改图片路径。字体仍使用原有 Google Fonts 链接。

主要修改
- 新增 theme.js：绘制页面前恢复主题，按钮切换、保存选择、同步按钮语言。
- styles.css：亮色/暗色变量及全站组件、导航、首页、作品集主题适配。
- module-pages.css：六个分类页主题适配。
- 所有 HTML：引入 theme.js，并添加独立的主题按钮。
- portfolio.html：内嵌样式改用主题变量。
- script.js / module-pages.js / portfolio.js：语言按钮只绑定语言切换，
  使用可容错的存储，防止主题按钮与语言切换冲突。

邮箱：patricia@patriciayangcloud.com
