# 钟学兵作品集

纯静态 HTML、CSS 和 JavaScript 网站，无服务端、数据库或构建依赖。只发布网站实际引用的图片和视频，不包含原始设计稿、测试截图、账号配置或密钥。网页展示的联系方式属于公开作品集内容。

## Cloudflare Pages

- 线上网址：https://zhongxuebing.pages.dev/
- GitHub 仓库：`zhongxuebing/zhongxuebing`（保留原有 Public 可见性）
- 生产分支：`main`
- 框架：None
- 根目录：仓库根目录（留空）
- 构建命令：`npm run build`
- 输出目录：`dist`
- 无环境变量或密钥要求
- 推送到 `main` 后由现有 Git 集成自动部署

## 更新网站

本地编辑的原始网站仍位于相邻的 `钟学兵作品集/dist`。在本仓库目录运行：

```powershell
node scripts/sync.mjs
node scripts/build.mjs
git status
git add site scripts package.json README.md .gitignore
git commit -m "Update portfolio"
git push origin main
```

也可以指定其他源目录：`node scripts/sync.mjs "源网站的 dist 目录"`。同步器只跟随首页、作品详情及脚本引用的资源；缺少资源、资源大于 25 MiB 或检测到常见凭据时会中止。同步后应查看差异；不再引用的旧文件不会被构建发布，可按需从 `site` 手动移除。

直接修改 `site/` 亦可，之后运行 `node scripts/build.mjs` 并提交推送；再次从原网站同步会覆盖同名文件。不要手工修改生成的 `dist/`。本地只需 Node.js 和 Git；Cloudflare 构建环境自带 npm，会运行 `npm run build`。

部署历史及日志在 Cloudflare Pages 的 `zhongxuebing` 项目查看，可使用历史部署回滚。原网站的 `noindex` 设置保留。
