[English](README.md) | 简体中文

# tram

面向 [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` 的 AI-Native 无状态全栈 Web 框架（`v0.2.0`），内置纵向切片、`@Embed` 滚动迁移、5 层纵深安全 `/_install` 安装向导、零 CDN `/_docs` 交互式 API 文档、`TRAM001`–`TRAM010` 静态护栏、三态前端（`html | api | spa`）、零依赖 TypeScript SDK 生成器（`fetch | uni | taro`）以及按需裁剪的三级等保 / 国密 TLCP / 抗量子合规基座。

## 安装

要求 **Lin `>=0.22.0`**。

```toml
[dependencies]
tram = { pkg = "lin-community/tram", version = "0.2.0" }
# 可选预设：
# tram = { pkg = "lin-community/tram", version = "0.2.0", features = ["pro"] }
# tram = { pkg = "lin-community/tram", version = "0.2.0", features = ["gov-pqc"] }
# 极简核心（零 Redis / AI / OTel / ClickHouse / DB 驱动）：
# tram = { pkg = "lin-community/tram", version = "0.2.0", features = [] }
```

## 核心能力（v0.2.0）

- **5 层纵深安全 `/_install` 图形化安装向导**：同时支持 Mobile-First HTML 与 Sans-IO JSON 的 5 步向导（`GET /_install`、`POST /_install/{check,test-db,configure,migrate,finish}`）：CSPRNG 32-hex 一次性 Bootstrap Token（支持 `TRAM_INSTALL_TOKEN`、常数时间比对与 5 次失败锁定）；HMAC-SHA256 签名外置 `install.lock`（`TRAM_INSTALL_LOCK_KEY` 生产 fail-closed / 开发 CSPRNG 密钥，`InstallLockStore` DIP，锁定后永久硬返 `404` 熔断、篡改 fail-closed）；CSRF + 逐响应 CSPRNG script/style CSP `nonce` + `HttpOnly; SameSite=Strict` 会话 Cookie；管理员强口令（`>=12` 位 + 弱口令拦截 + Argon2id + UUIDv7 + 可选等保三员引导）；安全写出外置 `tram.toml`（严守 `TRAM006`）；真实执行 `@Embed` 滚动 SQL 迁移（回显逐文件 SHA-256，报错绝不落盘锁文件）并写入创世审计日志。
- **零 CDN `/_docs` 交互式 API 文档与 OpenAPI 3.1 `components.schemas`**：纯 Lin 交互式文档页，支持模块标签分组、HTTP 方法徽章、关键词实时搜索、可折叠入参/出参 Schema 与 JSON 示例、内置 "Try It Out" `fetch` 调试器（支持 Bearer 认证与 RFC 9457 错误卡片）及逐响应 CSPRNG CSP `nonce`。`dev`/`test`/`staging` 默认启用，**`prod` 模式默认硬返 `404`**，仅允许显式开启并强制管理员鉴权。
- **零漂移内部文档生成（`tram docs gen [--check]`）**：第 10 个 CLI 命令，扫描 `app/modules/*/`、`db/migrations/*.up.sql` 与 `tram.toml` 确定性生成 4 份文档（含 Mermaid 依赖图的 `ARCHITECTURE.md`、`API_REFERENCE.md`、`DB_DICTIONARY.md`、`SECURITY_AND_AUDIT.md`），支持 CI `--check` 漂移检测。
- **强迫症级静态护栏（`TRAM001`–`TRAM010`）**：`tram check --strict` 全覆盖写接口策略（`TRAM001`）、参数化 SQL（`TRAM002`）、跨模块隔离（`TRAM003`/`TRAM009`）、N+1 拦截（`TRAM004`）、8 项必过安全测试（`TRAM005`）、外置配置卫生（`TRAM006`）、严格分层（`TRAM007`）、模块 7+1 文件白名单与迁移配对正则（`TRAM008`）、禁止 Handler 裸返实体（`TRAM009`）及 `snake_case`/DTO/Policy/Repo/Service 命名与行数复杂度上限（`TRAM010`）。
- **零黑魔法显式架构与 RFC 9457 统一错误**：全链路强类型错误（`-> T ! TramError`）、显式 `TramApp` 路由/Schema/错误码注册表、生产敏感信息自动剥离及面向 AI 的 `IntrospectJson()`。
- **双轨无状态认证与渐进裁剪**：浏览器 `HttpOnly; Secure; SameSite` Cookie + CSRF、App/小程序 `Bearer` + 轮换刷新令牌、`TicketStore`、Argon2id + 5 次锁定、防篡改 `AuditChain`、`magic-mime` 上传安检、`loom-ui` `/_admin` 运维门户与 `starter` / `pro`（`redis`、`s3`、`mcp`、`kb`、`ai`、`otel`、`ck`、`jobs`、`ws`、`smtp`、`report`、`micro`） / `gov-pqc`（`mlps3`、`gm-tlcp`、`pqc-hybrid`）编译期精准裁剪。

## 6 层严格无环子包架构（`src/` DAG）

按 Lin 原生目录即模块拆分为 6 层无环子包，根门面 `import tram` 保留 `VERSION` 与高频结构体/枚举/转发辅助函数：

```text
tram/
├── cmd/tram/                  # CLI（version, new, g, db, introspect, check, compliance, sdk, add, docs）
└── src/
    ├── tram.lin               # 根门面（VERSION、高频结构体/枚举与转发函数）
    ├── core/                  # 第 1 层：config, context, error, logging, model, sync_lock, traits_ext
    ├── security/              # 第 2 层：audit, auth（含 argon2/fallback）, crypto（含 blake3/sha256）, policy
    ├── data/                  # 第 3 层：db_bridge, outbox, store, upload
    ├── web/                   # 第 4 层：api_docs, http_app, http_openapi（含 fallback）, sdk_gen, view（含 loom）
    ├── install/               # 第 5 层：install_wizard（含 fs/nofs 锁存储）
    └── features/              # 第 6 层：按需启用 pro/gov-pqc/micro 适配器（15 个 feat_*.lin）
```

> DIP Trait 需直接按所属子包显式导入（如 `import tram.core as tcore`、`import tram.security as tsec`）。

## 已验证体积与基准性能

实测环境：`aarch64-macos`（`lin 0.22.0-dev`，`--opt speed --strip`）：

- **单二进制体积**：CLI **`1.64 MiB`**（`1,719,396 B`）· `shopdemo` 示例应用 **`5.17 MiB`**（`5,424,612 B`）
- **内存占用（示例应用）**：空载 RSS **`4.2 MiB`** · 10k 并发请求后峰值 RSS **`20.5 MiB`**
- **测试矩阵（`-j 1`）**：极简核心 `20/20`、`starter` `21/21` ×4（`none`/`size`/`speed`/`--race`）+ `cmd/tram` `1/1`、`gov-pqc` `24/24`、`pro,gov-pqc` `30/30` ×3；10× `check --deny-warnings` `0w`（含 `x86_64-linux` 与极简 `wasm32-wasi`）
- **HTTP 吞吐**（`ab -n 5000 -c 32 -k`，`0` 错误，starter 示例基线）：`/healthz` **`94,309.37 req/s`**（P99 `1 ms`）· `/api/v1/orders`（缓存 Bearer EdDSA + 策略 + 租户 + 游标）**`109,339.81 req/s`**（P99 `1 ms`）
- **微基准（`lin bench`）**：
  - `BenchTramStatelessAuthVerify`：`1.1 ms` → 缓存 **`643.5 ns`**（`65 B`，`1 alloc`，约 1,709×）
  - `BenchTramAuditChainAppend`：`315.3 us` → 批量 **`12.7 us`**（`1.8 KB`，`14 allocs`，约 24.8×）
  - `BenchTramIdempotencyReplay`：**`468.9 ns`**（`49 B`，`2 allocs`）
  - `BenchTramDispatchApi`：**`918.7 ns`**（`160 B`，`4 allocs`）
  - `BenchTramRfc9457Sanitize`：**`2.0 us`**（`800 B`，`3 allocs`）
  - `BenchTramHtmlLayoutRender`：**`14.2 us`**（`5.3 KB`，`46 allocs`）

## 诚实说明

- 离线实时 `/_install/migrate` 冒烟使用 `DirInstallDbAdapter` + `migrate.MockExecutor`；真实数据库迁移路径（`DbMigrationExecutor`）已由单测与类型检查覆盖。
- 离线环境下远端服务（`s3`/`ai`/`ck`/`smtp`/Nacos/etcd）与在线 Passkey/TLCP 握手通过单元与对抗测试验证。
- 17 个 DIP Trait 需从 `tram.{core,security,data,web,install}` 显式导入，不在根门面重新导出。

## 许可证

本项目基于 [Apache License, Version 2.0](LICENSE) 开源。
