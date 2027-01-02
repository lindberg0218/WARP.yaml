# 定制说明 / Customizations

本仓库是 [CMToolbox/WARP.yaml](https://github.com/CMToolbox/WARP.yaml) 的 fork。

## 当前基线

- 已同步上游主分支 `115371640e`（2026-12-31，Build 2026-12-31 23:40:00）。
- 包含上游最新能力：OpenRung 链式来源、自选 chains（SOCKS5/HTTP/HTTPS）、VPN Gate 不限数量库存、🤖 AI 智能体分组、新版管理面板/版本升级视图、注册入口在线更新兜底、MASQUE iOS Karing 修复等。
- `admin/README/CHANGELOG/wrangler.toml` 均为上游最新版本；`wrangler.toml` 仅把 KV id 改为本部署的 `12c3484470fb4002b5762a0987e3734d`。

## 在最新上游上保留的定制点（`_worker.js` 增量约 8.9KB）

1. `config:endpoints:v1`：`resolveEndpoints()` 优先读 KV 固定端点池，保持当前 100 个唯一优选 IP（AmneziaWG 33 + MASQUE_H2 63 + MASQUE_H3 4）。
2. `config:landingNodes:v1`：`handleSub()` 若检测到固定住宅列表，则直接使用（当前 17 个日本住宅），不再每次拉取 VPN Gate 上游；未固定或关闭时自动回退上游原生动态逻辑。
3. `config:landing:v1`：住宅固定列表开关。
4. 兼容原管理接口：`GET/POST /api/endpoints`、`GET/POST /api/landing`、`GET/POST /api/settings`，沿用上游 `requireAuth`。
5. 上游新增的链式节点、OpenRung、AI 分组等逻辑保持原样，由上游代码继续工作。

敏感内容（ADMIN、WARP 凭证、订阅 token）只在 Cloudflare Secret/KV，不在本仓库。

## 自动同步

- `.github/workflows/sync-upstream.yml` 每 6 小时检查上游 main；可无冲突合并时自动合并并调用部署工作流。
- 若上游修改 `_worker.js` 与定制补丁冲突（当前上游 12-28 之后有多批更新）：不覆盖生产，以 GitHub Actions warning + Job Summary 提示人工 rebase 定制补丁，不反复发失败邮件。
- `.github/workflows/deploy.yml`：main 推送修改 `_worker.js`/`wrangler.toml` 或手动 dispatch 时，`wrangler@4.176.2 deploy` 自动部署。
