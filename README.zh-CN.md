# tram

面向 [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` 的 AI-Native 无状态全栈 Web 框架，内置纵向切片、`@Embed` 滚动迁移、5 层纵深安全 `/_install` 安装向导、零 CDN `/_docs` 交互式 API 文档、`TRAM001`–`TRAM010` 静态护栏、三态前端（`html | api | spa`）、零依赖 TypeScript SDK 生成器（`fetch | uni | taro`）以及按需裁剪的三级等保 / 国密 TLCP / 抗量子合规基座。

## 核心能力

- **5 层纵深安全 `/_install` 图形化安装向导**：同时支持 Mobile-First HTML 与 Sans-IO JSON 的 5 步向导（`GET /_install`、`POST /_install/{check,test-db,configure,migrate,finish}`）：CSPRNG 32-hex 一次性 Bootstrap Token（支持 `TRAM_INSTALL_TOKEN`、常数时间比对与 5 次失败锁定）；HMAC-SHA256 签名外置 `install.lock`（`InstallLockStore` DIP，锁定后永久硬返 `404` 熔断、篡改 fail-closed）；CSRF + 逐响应 CSPRNG CSP `nonce` + `HttpOnly; SameSite=Strict` 会话 Cookie；管理员强口令（`>=12` 位 + 弱口令拦截 + Argon2id + UUIDv7 + 可选等保三员引导）；安全写出外置 `tram.toml`（严守 `TRAM006`）；真实执行 `@Embed` 滚动 SQL 迁移（回显逐文件 SHA-256，报错绝不落盘锁文件）并写入创世审计日志。
- **零 CDN `/_docs` 交互式 API 文档与 OpenAPI 3.1 `components.schemas`**：纯 Lin 交互式文档页，支持模块标签分组、HTTP 方法徽章、关键词实时搜索、可折叠入参/出参 Schema 与 JSON 示例、内置 "Try It Out" `fetch` 调试器（支持 Bearer 认证与 RFC 9457 错误卡片）及逐响应 CSPRNG CSP `nonce`。`dev`/`test`/`staging` 默认启用，**`prod` 模式默认硬返 `404`**，仅允许显式开启并强制管理员鉴权。
- **零漂移内部文档生成（`tram docs gen [--check]`）**：第 10 个 CLI 命令，扫描 `app/modules/*/`、`db/migrations/*.up.sql` 与 `tram.toml` 确定性生成 4 份文档（含 Mermaid 依赖图的 `ARCHITECTURE.md`、`API_REFERENCE.md`、`DB_DICTIONARY.md`、`SECURITY_AND_AUDIT.md`），支持 CI `--check` 漂移检测。
- **强迫症级静态护栏（`TRAM001`–`TRAM010`）**：`tram check --strict` 全覆盖写接口策略（`TRAM001`）、参数化 SQL（`TRAM002`）、跨模块隔离（`TRAM003`/`TRAM009`）、N+1 拦截（`TRAM004`）、8 项必过安全测试（`TRAM005`）、外置配置卫生（`TRAM006`）、严格分层（`TRAM007`）、模块 7+1 文件白名单与迁移配对正则（`TRAM008`）、禁止 Handler 裸返实体（`TRAM009`）及 `snake_case`/DTO/Policy/Repo/Service 命名与行数复杂度上限（`TRAM010`）。
- **零黑魔法显式架构与 RFC 9457 统一错误**：全链路强类型错误（`-> T ! TramError`）、显式 `TramApp` 路由/Schema/错误码注册表、生产敏感信息自动剥离及面向 AI 的 `IntrospectJson()`。
- **6 层严格无环子包架构与渐进裁剪**：
  - 按 Lin 原生目录即模块拆分为 6 层无环子包：`tram.core`、`tram.security`、`tram.data`、`tram.web`、`tram.install`、`tram.features`，根门面 `import tram` 保留 `VERSION` 与高频结构体/枚举/转发辅助函数；DIP Trait 直接按子包显式导入（如 `import tram.core as tcore`、`import tram.security as tsec`）。
  - 双轨无状态认证、防篡改 `AuditChain`、`magic-mime` 流式上传安检、`loom-ui` `/_admin` 运维门户与 `starter` / `pro` / `gov-pqc` 编译期精准裁剪。

## 许可证

本项目基于 [Apache License, Version 2.0](LICENSE) 开源。
