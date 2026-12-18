# X 图片查看器 · 官网

这是 [X 图片查看器](https://lattechen925.github.io/image-viewer-for-x/) 的宣传页与在线演示。站点由 GitHub Pages 从本仓库 `main` 分支根目录直接发布（`.nojekyll`）。

## 页面

- `index.html` · `styles.css`：单页宣传站。无框架、无构建步骤、无 JavaScript、无统计脚本。
- 顶部醒目写着「支持 Chrome / Edge」；下方是六项当前功能（缩放、图中文字、照片与 GIF、阅读记忆、高清/原图、工具条）。
- `privacy.html` · `privacy.css`：中英双语隐私政策。
- `demo/`：在线阅读器演示，使用扩展本体的阅读器组件与一张示例长图。
- `assets/shots/coast-gallery*.webp`：1.1.0 Chrome 应用商店宣传图中的阅读器画面；`assets/og-cover.png` 是 1200×630 分享图。
- `assets/fonts/`：按页面用字裁剪过的 Noto Sans SC / IBM Plex Mono 子集（Noto Serif SC 留给隐私页；均为 SIL OFL 1.1，许可文本在同目录）。
- `sitemap.xml` · `robots.txt` · `site.webmanifest` · `404.html`：站点附属文件。

## 本地预览

```sh
python3 -m http.server 4177 --bind 127.0.0.1
# 打开 http://127.0.0.1:4177/
```

## 安装包

Chrome 应用商店（Chrome 与 Edge 均可用）：<https://chromewebstore.google.com/detail/image-viewer-for-x/cmmnhjigapfagekdigkokaofjcjkbgjf>

手动安装包（Chrome / Edge / Firefox）在 [Releases](https://github.com/lattechen925/image-viewer-for-x/releases) 中。Firefox 版不含 OCR 资源。

## 在线演示的生成

演示由扩展源码仓库的 `demo/` 构建：

```sh
# 在扩展源码仓库中执行：
npx vite build demo --base ./ --outDir ../site/demo --emptyOutDir
```

构建后需要让演示中的示例图指向静态文件，并把 `<title>` 改成「在线演示 · X 图片查看器」。当前静态构建做了以下修补：

1. 把 `demo/sample-long-image.png` 压成 `demo/assets/sample-long-image.webp`，并替换构建 JS 与 HTML 里的 `sample-long-image` 路径。
2. 在 `demo/index.html` 中链接 `demo-extra.css`，让宽屏 iframe 内的演示内容居中。
3. 在 `demo/index.html` 的 `<head>` 中加入站点 favicon。

## 更新截图

当前首页截图取自 1.1.0 商店宣传图的阅读器区域（740×475，裁掉左侧文案）。如果更新截图或文案，请同步重新裁剪 `assets/fonts/`。

## 许可

- 页面代码与文案：© 2026 X 图片查看器。
- 字体：见 `assets/fonts/OFL-*.txt`。
- X 图片查看器是独立作品，与 X Corp. 无关联，也未获其认可。
