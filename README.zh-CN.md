# tram

面向 [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` 的 AI-Native 无状态全栈 Web 框架，内置纵向切片、`@Embed` 滚动迁移、三态前端（`html | api | spa`）、零依赖 TypeScript SDK 生成器（`fetch | uni | taro`）以及按需裁剪的三级等保 / 国密 TLCP / 抗量子合规基座。

## 核心能力

- **零黑魔法显式架构**：全链路强类型错误（`-> T ! TramError`）、显式 `TramApp` 路由注册表与 `TRAM001` 写接口策略护栏、面向 AI 的 `IntrospectJson()` 与 OpenAPI 3.1.0 导出。
- **RFC 9457 统一错误（`application/problem+json`）**：生产模式硬剥离 SQL 片段、内部表名、密钥、堆栈与内网 IP。
- **外置 4 层配置与 `ValidateProd()` Fail-Fast**：内置安全默认 → 外置 `tram.toml` → `TRAM__*` 环境变量 → CLI 覆盖，严禁内嵌运行期配置（`TRAM006`），启动前拦截弱密钥、通配代理与不安全 Cookie。
- **双轨无状态认证**：浏览器 `HttpOnly; Secure; SameSite` Cookie + `Sec-Fetch-Site`/CSRF；App/小程序 `Authorization: Bearer` + 哈希 Refresh 旋转与重放全族吊销；小程序 WS/SSE 一次性短效 `TicketStore`；Argon2id 口令策略与 5 次失败账号/IP 双维锁定。
- **默认安全与合规基座**：默认拒绝 RBAC/ABAC + 三员分立互斥（`sysadmin`/`secadmin`/`auditor`）、`@TenantScoped` 防 IDOR、`@SoftDelete` 谓词、防篡改可验签 `AuditChain`、`magic-mime` 流式魔数上传安检、支持 `kid` 轮换与清零的 `StandardProfile`（AES-256-GCM + Ed25519 + BLAKE3/SHA-256）及 `HsmSigner`/`HsmKeyWrap` 硬件密码机槽位。
- **生产基础设施**：全栈统一 RFC 9562 UUIDv7（`uuid.NewV7()`）、`RecordMeta` / `AppendOnlyMeta` 四方言 DDL（`src/model.lin`）、基于 `grove.log` 的四通道自动脱敏日志 `TramLogger`、多后端 `ObjectStorage` DIP（`local` / `s3` RustFS/MinIO/R2/OSS / `custom`，强制 UUIDv7 路径与短效签名下载）、`db.ConnectionPool` + L3 `@Embed` 滚动 `migrate` 桥接、N+1 计数拦截与脱敏慢 SQL、有界 W-TinyLFU 缓存、防 OOM 限流器、`IdempotencyStore`、事务发件箱 `TransactionalOutbox`（`_tram_outbox` / `_tram_outbox_dlq`）、Sans-IO `DispatchRequest`/`DispatchJson`、SSE 帧安全编码、`/healthz` / `/readyz` / `/metrics` / `/api/v1/meta/client` 与优雅停机排空。
- **双模视图与跨端 SDK**：`SafeHtml`、基于 `grove.tmpl` 的布局继承（`extends`/`block`/`super()`/`include`/`slot()`）、Mobile-First 壳页面、`loom-ui` `/_admin` 管理台、SPA History Fallback、默认安全响应头及零依赖 TS SDK 生成（`fetchAdapter` / `uniAdapter` / `taroAdapter`）。
- **渐进 `[features]` 裁剪**：`starter`（默认 0 Redis / 0 AI / 0 OTel / 0 CK）、`pro`、`gov-pqc` 编译期精准裁剪。

## 许可证

本项目基于 [Apache License, Version 2.0](LICENSE) 开源。
