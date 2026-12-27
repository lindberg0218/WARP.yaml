# 定制说明 / Customizations

本仓库是 [CMToolbox/WARP.yaml](https://github.com/CMToolbox/WARP.yaml) 的 fork，`main` 分支保留线上正在使用的定制版 `_worker.js`。

## 与上游的差异

- `_worker.js`：在 WARP.yaml 基础上增加了 KV 配置接口：
  - `config:endpoints:v1` / `/api/endpoints`：200 个优选端点池（AmneziaWG 13 + MASQUE_H2 183 + MASQUE_H3 4）
  - `config:landingNodes:v1` / `/api/landing`：精选固定住宅节点（VPN Gate OpenVPN）
  - `config:landing:v1` / `/api/settings`：住宅落地开关
- `_worker.js` 内的 mihomo 模板：`interval=600`、`lazy=true`、`find-process-mode=off`、`store-selected=false`、`respect-rules` + `direct-nameserver`、6 个 rule-provider 走代理源 `fastly.jsdelivr.net`、可切换的广告拦截组。
- `wrangler.toml`：绑定本账号的 KV 命名空间 `12c3484470fb4002b5762a0987e3734d`。

敏感内容（管理员密码 `ADMIN`、WARP 凭证、订阅 token）只存在 Cloudflare Secret/KV，不在本仓库中。

## 自动更新

1. `.github/workflows/sync-upstream.yml` 每 6 小时检查并尝试合并 `CMToolbox/WARP.yaml` 的 `main`。
2. 上游改动与定制无冲突时会自动合并并推送 `main`，Cloudflare 的 Git 集成随即自动构建部署。
3. 如果上游改到 `_worker.js` 导致冲突，工作流不会强推覆盖生产，而是自动开/更新 GitHub Issue 提醒人工合并。

## 自动部署验证

- 2026-12-27：已通过 Cloudflare Workers Builds 从本 fork 的 `main` 构建并部署成功；生产订阅、管理员接口与自定义端点/住宅配置均验证正常。
