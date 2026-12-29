[English](README.md) | 简体中文

> [!IMPORTANT]
> **`tram` 已更名并由 [`lin-community/arbor`](https://github.com/lin-community/arbor) 继任。**
> 请将新项目与现有项目迁移至 `arbor` —— 文档：https://lin-community.github.io/arbor/
> 本仓库 `tram 0.3.0` 将作为冻结归档长期保留。

# tram

**[开发者门户](docs/index.html)** · **[示例项目](examples/)** · **[AI 参考 (`llms.txt`)](llms.txt)**

面向 [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` 的 AI-Native 无状态全栈 Web 框架（`v0.3.0`），内置 `smart-http` 高性能 HTTP/1.1 服务端统一接入、`/healthz` & `/readyz` 零上下文快速旁路、按需启用的社区乐高适配器（`validator`、`captcha`、`authz`、`webhook`、`queue`、`i18n`、`report`）、纵向切片、`@Embed` 滚动迁移、5 层纵深安全 `/_install` 安装向导、零 CDN `/_docs` 交互式 API 文档、`TRAM001`–`TRAM010` 静态护栏、三态前端（`html | api | spa`）、零依赖 TypeScript SDK 生成器（`fetch | uni | taro`）以及按需裁剪的三级等保 / 国密 TLCP / 抗量子合规基座。

## 安装

要求 **Lin `>=0.22.0`**。

```toml
[dependencies]
tram = { pkg = "lin-community/tram", version = "0.3.0" }
# 按需启用社区乐高适配器（validator, captcha, authz, webhook, queue, i18n, report）：
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = ["starter", "lego"] }
# 全栈 / 合规预设：
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = ["pro"] }
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = ["gov-pqc"] }
# 极简核心（零 smart-http / 乐高 / Redis / AI / OTel / ClickHouse / DB 驱动）：
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = [] }
```

## 核心能力（v0.3.0）

- **高性能 HTTP 服务端统一接入（`smart-http ^0.1.0` + `std.http` `ka=0`）**：
  - `SmartHttpTramHandler`（实现 `smart_http.HttpHandler`）与 `SmartHttpAdapter`（实现 `smart_http.HttpServerAdapter`）将 `TramApp` 路由、中间件与双轨鉴权直接桥接至 `smart-http`，默认 `maxKeepAliveRequests = 0`（无限长连接）、`p=1` 零延迟刷写与管线化合并刷写、`RequestCtxPool` 零泄漏隔离、`SwitchableProtocol` / `Hijack` 钩子，并提供已校验的 TLS 1.3 / 抗量子混合与可选国密 GM/T 0024 SM2 TLCP 双证书配置钩子。
  - `StdHttpAdapter` 保留标准库 `std.http` 回退适配器，并显式设置 **`maxKeepAliveRequests = 0`**（彻底消除 `ka=100` 连接反复重建开销）。
  - **`/healthz` & `/readyz` 快速探针旁路**：在 `TramRequestContext`（UUIDv7 + CIDR 代理校验 + ClientMeta）与 `AuthenticateDualTrack` 分配之前直接返回精确 JSON 响应并完整保留安全响应头。
- **按需启用社区乐高适配器（核心零膨胀，`--features lego` 或按单特性按需开启）**：
  - `validator ^0.1.0`（`--features validator`）：JSON 请求载荷校验中间件，收集多字段 RFC 9457 `422` 错误，内置中国大陆手机号、**GB 11643-1999** 身份证与 **GB 32100-2015** 统一社会信用代码校验。
  - `captcha ^0.1.0`（`--features captcha`）：无状态 HMAC-SHA256 签名字符/算术/滑块反爬虫中间件，支持常数时间校验、TTL 过期与有界 `ReplayCache` 防重放。
  - `authz ^0.1.0`（`--features authz`）：多租户 RBAC / ABAC / ReBAC 策略执行中间件，支持 Casbin 风格 `.conf`/`.csv` 加载、原子热更新与等保三员分离检查。
  - `webhook ^0.1.0`（`--features webhook`）：Standard Webhooks 1.0 HMAC-SHA256 签名出站分发钩子（fail-closed SSRF 防线、指数退避重试、端点熔断、死信队列）与入站验签中间件。
  - `queue ^0.1.0`（`--features queue`，已纳入 `jobs`）：基于 `JobBroker` DIP 的后台任务入队、`UniqueKey` TTL 去重、优先级调度、延迟/重试与死信队列适配器。
  - `i18n ^0.1.0`（`--features i18n`）：RFC 9110 `Accept-Language`（`q` 权重 + BCP-47 回退链）语言协商中间件，自动写入 `Content-Language` 与 `Vary: Accept-Language`，支持 CLDR 复数与安全插值。
  - `report ^0.1.0`（`--features report`）：企业级声明式 BI 报表导出路由辅助（`ReportExportHandler`），支持 XLSX（含 OWASP 公式注入中和）、PDF、HTML/SVG 与 Table 四大真实渲染器、分组聚合（精确 `decimal`）与动态分页。
- **5 层纵深安全 `/_install` 图形化安装向导**：支持 HTML 与 Sans-IO JSON 5 步向导（CSPRNG 一次性 Bootstrap Token、HMAC-SHA256 签名外置 `install.lock` 永久 `404` 熔断、逐响应 CSPRNG script/style CSP `nonce`、Argon2id 强口令、`@Embed` 滚动 SQL 迁移与创世审计日志）。
- **零 CDN `/_docs` 交互式 API 文档与 OpenAPI 3.1 `components.schemas`**：纯 Lin 交互式文档页与内置 "Try It Out" 调试器（`prod` 模式默认硬返 `404`，显式开启时强制管理员鉴权）。
- **零漂移内部文档生成（`tram docs gen [--check]`）与静态护栏（`TRAM001`–`TRAM010`）**：自动生成 `ARCHITECTURE.md` / `API_REFERENCE.md` / `DB_DICTIONARY.md` / `SECURITY_AND_AUDIT.md` 并执行全链路静态合规检查。
- **双轨无状态认证、RFC 9457 统一错误与渐进裁剪**：Cookie+CSRF / Bearer+轮换刷新令牌、`TicketStore`、默认拒绝策略 + 等保三员分离、防篡改 `AuditChain`、`magic-mime` 上传安检及 `starter` / `lego` / `pro` / `gov-pqc` 特性预设。

## 6 层严格无环子包架构（`src/` DAG）

按 Lin 原生目录即模块保持 6 层严格无环子包（`0` 循环依赖），根门面 `import tram` 保留 `VERSION` 与高频结构体/枚举/转发辅助函数：

```text
tram/
├── cmd/tram/                  # CLI（version, new, g, db, introspect, check, compliance, sdk, add, docs）
└── src/
    ├── tram.lin               # 根门面（VERSION、高频结构体/枚举与转发函数）
    ├── core/                  # 第 1 层：config, context, error, logging, model, sync_lock, traits_ext
    ├── security/              # 第 2 层：audit, auth（含 argon2/fallback）, crypto（含 blake3/sha256）, policy
    ├── data/                  # 第 3 层：db_bridge, outbox, store, upload
    ├── web/                   # 第 4 层：api_docs, http_app, http_openapi（含 fallback）, sdk_gen, view（含 loom）,
    │                          #          std_http_adapter（ka=0）, smart_http_handler, smart_http_adapter
    ├── install/               # 第 5 层：install_wizard（含 fs/nofs 锁存储）
    └── features/              # 第 6 层：按需启用 lego/pro/gov-pqc/micro 适配器（22 个 feat_*.lin，关闭时零字节）
```

> DIP Trait 需直接按所属子包显式导入（如 `import tram.core as tcore`、`import tram.security as tsec`）。

## 已验证质量与基准性能

实测环境：`aarch64-macos`（`lin 0.22.0-dev`）：

- **跨目标 `lin check --deny-warnings`（`0w`）**：
  - 默认（`starter`，含 `smart-http`）：`native --include-tests`、`x86_64-linux`
  - `--features lego`：`native --include-tests`、`x86_64-linux`
  - `--features pro,gov-pqc`：`native --include-tests`、`x86_64-linux`
  - 极简核心（`--features ""`）：`native --include-tests`、`wasm32-wasi`
  - CLI（`./cmd/tram`）：`native --include-tests`
- **测试矩阵（`lin test --no-cache -j 1`）**：
  - 默认（`starter` + `smart-http` 实时回环 E2E）：**`24/24`** ×4（`none` / `size` / `speed` / `--race`）
  - 乐高（`--features lego`，全部 7 项乐高端到端闭环）：**`27/27`** ×4（`none` / `size` / `speed` / `--race`）
  - 全量（`--features pro,gov-pqc`）：**`40/40`** ×4（`none` / `size` / `speed` / `--race`）
  - 极简核心（`--features ""`）：**`20/20`** · CLI（`./cmd/tram`）：**`1/1`**
- **微基准（`lin bench --samples 3 --time 150ms`）**：
  - `BenchTramHealthzFastPath`：**`2.4 us`**（`724 B`，`6 allocs`）
  - `BenchTramSmartHttpHealthzFastPath`：**`4.5 us`**（`98 B`，`2 allocs`，含完整 `RequestCtxPool` 借出 + 分发 + 零化归还）
  - `BenchTramDispatchApi`：**`1.1 us`**（`160 B`，`4 allocs`）
  - `BenchTramIdempotencyReplay`：**`567.0 ns`**（`48 B`，`2 allocs`）
  - `BenchTramStatelessAuthVerifyCached`：**`~721 ns`**（`65 B`，`1 alloc`）
  - `BenchTramAuditChainBatchAppend`：**`14.2 us`**（`1.6 KB`，`15 allocs`）

## 诚实说明

- 实时回环 E2E 测试通过真实 TCP 套接字验证 `SmartHttpAdapter`（单连接 `120` 管线化长连接请求 + 并发 `--race` + 跨请求零泄漏），而远端外部服务（`s3`/`ai`/`ck`/`smtp`/Nacos/etcd/外部 PG/MySQL）保持通过单元与对抗测试覆盖（Gate 7 跟踪真实外部联调）。
- `SmartHttpAdapter` 提供 `WithServerCustomizer`、`WithTlsHook` 与 `WithTlcpHook`（并在 `pqc-hybrid` / `gm-tlcp` 下提供 `BuildSmartHttpPqcTlsHook` / `BuildSmartHttpTlcpHook`）以挂载 TLS 1.3 与国密 SM2 TLCP 双证书配置。
- DIP Trait 需从 `tram.{core,security,data,web,install}` 显式导入，不在根门面重新导出。

## 许可证

本项目基于 [Apache License, Version 2.0](LICENSE) 开源。
