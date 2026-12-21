# DataTunnel 中文用户手册

[在线阅读](https://melin.github.io/datatunnel-website/) · [连接器矩阵](https://melin.github.io/datatunnel-website/main/connectors/) · [产品仓库](https://github.com/melin/datatunnel)

本站使用 VitePress。默认打开 5.0 开发版，历史版 3.5 只包含构建、部署和 JDBC 摘要。版本号指 DataTunnel 产品版本。各版中文全文搜索在浏览器中独立运行。切换版本时保留同名页面、查询参数和锚点，目标版本缺页时打开该版首页。

## 本地开发

使用 Node.js 22 和 npm。执行 `npm ci` 安装锁定依赖，`npm run dev` 预览开发版。全站构建与预览命令如下。

```sh
npm run build:versions
npx --yes http-server site -p 48118 -a 127.0.0.1
```

打开 http://127.0.0.1:48118/datatunnel-website/ 。在另一终端执行以下回归，首次使用前可运行 `npx playwright-core install chromium` 或通过环境变量 `CHROMIUM_PATH` 指定浏览器可执行文件。

```sh
npm run test:site -- http://127.0.0.1:48118/datatunnel-website/
npm run test:site -- https://melin.github.io/datatunnel-website/
```

## 更新与归档

本站的 docs 是唯一开发版手册。手写内容直接通过网站 PR 修改。产品示例与连接器参数由 [产品生成器](https://github.com/melin/datatunnel/tree/master/dev/docs) 同步，复核生成块和来源提交后再合并。产品仓库通过 manual.lock 固定审核过的网站提交。

经版本冻结授权后，从干净的 main 创建分支，执行 `npm run freeze -- 5.0 产品完整提交号`。版本号须尚不存在，提交须与 versions.json 中 main 的 revision 一致。检查开发版提示、链接、版本声明和归档差异后再提交。切换推荐版单独修改 defaultVersion。已有历史内容不允许覆盖。所有版本共用主题并独立检索。

## 验证及部署

PR 与 main 运行 `npm test`、多版本构建、`python3 scripts/links.py` 和无头浏览器回归。Python 仅用于维护检查，读者无需安装。PR 只读，不能部署。提交须含需求编号和 Refs。

当前保留 gh-pages 分支发布。启用自动部署需要单独授权，在 Pages 设置中选择 GitHub Actions，限制 github-pages 环境只允许 main，配置仓库变量 DT_PAGES_ENABLED=true。此后 main 推送或在 main 手动触发 Manual 将部署同一份已验证产物。失败时保留旧站，必要时关闭变量并通过回退 PR 重新构建。发布后使用上面的公网命令验证。

文档来源见 [版本清单](versions.json)，许可见 [LICENSE](LICENSE)。
