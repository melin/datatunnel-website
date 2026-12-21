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

- 网站独立保存 Markdown 和主题。产品仓库仍保留随代码校验的文档。更新开发版时修改 `versions.json` 中的源码提交，运行 `node scripts/import.mjs ../datatunnel`。该命令会覆盖同名页面，先提交网站编辑，再审查差异并处理已移除的页面。构建不依赖产品仓库。
- 导入范围仅限产品手册，不包括规划、规格和测试记录。连接器源码和示例链接固定到对应提交。不要引入真实凭据或环境专用配置。
- 在 `history/版本号/` 保存归档页，沿用开发版相对路径。在清单中加入版本号、名称、来源提交与提示。所有版本共享主题。建议在稳定版发布后再修改 `defaultVersion`。
- 主分支 `main` 存放源码。审查并提交后执行 `npm run build:versions`，仅将 `site/datatunnel-website/` 的内容（包含 .nojekyll）发布到 `gh-pages` 根目录。GitHub Pages 采用分支发布。每次发布保留历史，使用普通快进推送。回退可在发布分支撤销对应提交。
- 发布后执行公网回归，检查页面、中文搜索、版本切换、移动目录与宽表。每次提交在标题与 Refs 中关联产品需求 ID。

文档来源见 [版本清单](versions.json)，许可见 [LICENSE](LICENSE)。
