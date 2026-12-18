# X 图片查看器 · 官网

这是 [X 图片查看器](https://lattechen925.github.io/image-viewer-for-x/) 的宣传页与在线演示。站点由 GitHub Pages 从本仓库 `main` 分支根目录直接发布（`.nojekyll`）。

## 页面

- `index.html` · `styles.css` · `main.js`：单页宣传站，无框架、无构建步骤、无统计脚本。
- `privacy.html` · `privacy.css`：与扩展商店政策一致的中英双语隐私政策。
- `demo/`：在线阅读器演示，使用扩展本体的阅读器组件与一张示例长图。
- `assets/shots/`：扩展真实界面截图（WebP）；`assets/og-cover.png` 是 1200×630 分享图。
- `assets/fonts/`：按页面用字裁剪过的 Noto Serif SC / Noto Sans SC / IBM Plex Mono 子集（均为 SIL OFL 1.1，许可文本在同目录）。
- `sitemap.xml` · `robots.txt` · `site.webmanifest` · `404.html`：站点附属文件。

## 本地预览

```sh
python3 -m http.server 4177 --bind 127.0.0.1
# 打开 http://127.0.0.1:4177/
```

## 安装包

Chrome 应用商店：<https://chromewebstore.google.com/detail/image-viewer-for-x/cmmnhjigapfagekdigkokaofjcjkbgjf>

手动安装包（Chrome / Edge / Firefox）在 [Releases](https://github.com/lattechen925/image-viewer-for-x/releases) 中；页面的「需要手动安装或使用 Firefox？」折叠区指向最新 release。Firefox 版不含 OCR 资源。

## 在线演示的生成

演示由扩展源码仓库的 `demo/` 构建：

```sh
# 在扩展源码仓库中执行：
npx vite build demo --base ./ --outDir ../site/demo --emptyOutDir
```

构建后需要让演示中的示例图指向静态文件，并把 `<title>` 改成「在线演示 · X 图片查看器」。为了完整还原当前版本，构建后做了以下静态修补：

1. 把 `demo/sample-long-image.png` 压成 `demo/assets/sample-long-image.webp`，并替换构建 JS 与 HTML 里的 `sample-long-image` 路径。
2. 在 `demo/index.html` 中链接 `demo-extra.css`，让宽屏 iframe 内的演示内容居中。
3. 在页面 `<head>` 中加入站点 favicon 和 `demo-extra.css`。

## 更新截图

截图取自扩展的真实界面。页面 `assets/shots/` 中保留了 800px 与 1280px 两种 WebP 宽度，`<img srcset>` 会按视口选取。更新截图后如果文案变了，需按新用字重新裁剪 `assets/fonts/`。

## 许可

- 页面代码与文案：© 2026 X 图片查看器。
- 字体：见 `assets/fonts/OFL-*.txt`。
- X 图片查看器是独立作品，与 X Corp. 无关联，也未获其认可。
