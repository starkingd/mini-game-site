# GitHub Web on Cloudflare Pages

这是一个可直接部署到 Cloudflare Pages 的静态网页模板。

## 本地预览

直接双击 `index.html`，或者用浏览器打开它即可预览。

## 推送到 GitHub

先在 GitHub 创建一个新仓库，然后在本目录运行：

```bash
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git add .
git commit -m "Initial Cloudflare Pages site"
git branch -M main
git push -u origin main
```

如果已经添加过 remote，就把第一行换成：

```bash
git remote set-url origin https://github.com/<你的用户名>/<仓库名>.git
```

## Cloudflare Pages 设置

在 Cloudflare Dashboard 进入 `Workers & Pages`，选择 `Create application`，然后在 `Pages` 里导入 GitHub 仓库。

构建参数：

| 选项 | 值 |
| --- | --- |
| Production branch | `main` |
| Build command | `exit 0` |
| Build output directory | `/` |

部署完成后，Cloudflare 会给你一个 `*.pages.dev` 地址。之后每次 push 到 GitHub，Cloudflare Pages 都会自动重新部署。

参考文档：

- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages Static HTML](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
