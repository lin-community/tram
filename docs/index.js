(() => {
  "use strict";

  const I18N = {
    en: {
      "nav.skip": "Skip to content",
      "nav.builder": "Presets",
      "nav.guides": "Guides",
      "nav.benchmarks": "Benchmarks",
      "nav.guardrails": "Guardrails",
      "nav.arch": "Architecture",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "Ship stateless, high-throughput web services in Lin.",
      "hero.lead": "AI-native full-stack web framework uniting smart-http (159k p=1 / 264k p=16 RPS on 23 MB RSS), opt-in LEGO adapters, hardened /_install setup, zero-CDN /_docs OpenAPI 3.1 UI, and TRAM001-TRAM010 static guardrails.",
      "hero.cta": "Configure preset",
      "hero.termTitle": "Quick Start",
      "stat.p1": "RPS (p=1 Keep-Alive)",
      "stat.p16": "RPS (p=16 Pipelined)",
      "stat.rss": "RSS at peak p=1",
      "stat.cycles": "DAG cycles (6 layers)",
      "hl.1.title": "smart-http Fast Path",
      "hl.1.desc": "SmartHttpAdapter bridges TramApp routes onto smart-http with unlimited keep-alive (ka=0), pooled RequestCtx isolation, and zero-context /healthz & /readyz probe bypass.",
      "hl.2.title": "Opt-In LEGO Adapters",
      "hl.2.desc": "Zero bloat in core. Enable validator, captcha, authz, webhook, queue, i18n, and report only when needed with --features lego or individual feature flags.",
      "hl.3.title": "Security by Construction",
      "hl.3.desc": "Default-deny policy engine, MLPS3 Three-Officer separation, dual-track Cookie+CSRF / Bearer+Refresh auth, tamper-evident AuditChain, and TRAM001-TRAM010 checks.",
      "hl.4.title": "Zero-CDN Tooling & SDKs",
      "hl.4.desc": "Built-in 5-layer hardened /_install wizard, interactive /_docs OpenAPI 3.1 UI with strict CSP nonce, and zero-dependency TypeScript SDK generation (fetch | uni | taro).",
      "builder.title": "Interactive Preset & Feature Builder",
      "builder.sub": "Select a preset and toggle optional LEGO or infrastructure adapters to generate your exact lin.toml dependency block.",
      "builder.reset": "Reset defaults",
      "builder.presetLabel": "1. Base Preset",
      "builder.legoLabel": "2. Optional LEGO & Infrastructure Features",
      "builder.checkLabel": "Verify command",
      "preset.starter": "smart-http, DB, ORM, HTML/Loom, OpenAPI, Auth, Audit",
      "preset.pro": "starter + lego + Redis, S3, OTel, CK, Jobs, AI, MCP, WS, Micro",
      "preset.gov": "starter + MLPS3, GM/T 0024 SM2 TLCP, PQC-hybrid TLS 1.3",
      "preset.minimal": "Zero optional deps (core, security, data, web, install)",
      "guides.title": "Core Developer Guides",
      "guides.sub": "Real, verified API snippets drawn directly from tram/src/ and runnable examples/.",
      "guide.routing": "Routing & Middleware",
      "guide.adapters": "SmartHttp vs StdHttp",
      "guide.auth": "Auth & Policy",
      "guide.data": "DB & Outbox",
      "guide.install": "/_install Wizard",
      "guide.docs": "/_docs & TS SDK",
      "bench.title": "Verified HTTP Throughput & RSS",
      "bench.sub": "Apple M6 (12 cores, 32 GiB RAM, macOS), LIN_MAXPROCS=8, -t 4 -c 64, 3 × 2 s trials, 0 errors on smart-http stacks.",
      "bench.col.server": "Server / Endpoint",
      "bench.col.rps": "Median RPS",
      "bench.col.p99": "P99 Latency",
      "bench.col.rss": "RSS",
      "bench.col.err": "Errors",
      "bench.note": "tram v0.3 SmartHttpAdapter (/healthz, 511 B JSON + 5 security headers) delivers +89.0% RPS (p=1), 7.2× lower P99 latency, and 10.7× lower RSS compared to tram v0.2 baseline.",
      "guard.title": "Static Guardrails (TRAM001-TRAM010)",
      "guard.sub": "Enforced by tram check --strict [--target server|wasm] and RegisterRoute runtime assertions.",
      "guard.col.rule": "Rule",
      "guard.col.scope": "Scope",
      "guard.col.desc": "Enforcement",
      "arch.title": "6-Layer Acyclic Subpackage DAG",
      "arch.sub": "Zero circular dependencies. Import high-frequency types from tram and DIP traits directly from their owning layer.",
      "footer.copy": "Apache-2.0 · Built for Lin >= 0.22.0",
      "footer.examples": "Examples",
      "common.copy": "Copy",
      "common.copied": "Copied",
      "summary.prefix": "Active features:",
      "summary.none": "none (minimal core, zero optional deps)"
    },
    zh: {
      "nav.skip": "跳转到正文",
      "nav.builder": "预设配置",
      "nav.guides": "开发指南",
      "nav.benchmarks": "性能基准",
      "nav.guardrails": "静态护栏",
      "nav.arch": "架构分层",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "用 Lin 构建无状态、高吞吐的全栈 Web 服务。",
      "hero.lead": "AI-Native 全栈 Web 框架：统一 smart-http 高性能服务（23 MB RSS 下 p=1 159k / p=16 264k RPS）、按需社区乐高适配器、5 层加固 /_install 向导、零 CDN /_docs OpenAPI 3.1 文档及 TRAM001-TRAM010 静态护栏。",
      "hero.cta": "配置特性预设",
      "hero.termTitle": "快速开始",
      "stat.p1": "RPS（p=1 长连接）",
      "stat.p16": "RPS（p=16 管线化）",
      "stat.rss": "p=1 峰值内存 RSS",
      "stat.cycles": "循环依赖（6 层 DAG）",
      "hl.1.title": "smart-http 快速路径",
      "hl.1.desc": "SmartHttpAdapter 将 TramApp 桥接至 smart-http，默认无限长连接（ka=0）、RequestCtx 池化零泄漏隔离，并在探针路径旁路重型上下文分配。",
      "hl.2.title": "按需启用乐高适配器",
      "hl.2.desc": "核心零膨胀，仅在需要时通过 --features lego 或单特性开关启用 validator、captcha、authz、webhook、queue、i18n 与 report。",
      "hl.3.title": "默认安全架构",
      "hl.3.desc": "默认拒绝策略引擎、等保三级三员分离、Cookie+CSRF / Bearer+刷新双轨认证、防篡改 AuditChain 审计链及 TRAM001-TRAM010 检查。",
      "hl.4.title": "零 CDN 工具链与 SDK",
      "hl.4.desc": "内置 5 层加固 /_install 安装向导、严格 CSP nonce 的交互式 /_docs OpenAPI 3.1 UI，以及零依赖 TypeScript SDK 生成器（fetch | uni | taro）。",
      "builder.title": "交互式预设与特性构建器",
      "builder.sub": "选择基础预设并勾选可选乐高或基础设施适配器，实时生成可复制的 lin.toml 依赖片段。",
      "builder.reset": "恢复默认",
      "builder.presetLabel": "1. 基础预设",
      "builder.legoLabel": "2. 可选乐高与基础设施特性",
      "builder.checkLabel": "校验命令",
      "preset.starter": "smart-http、数据库、ORM、HTML/Loom、OpenAPI、认证、审计",
      "preset.pro": "starter + lego + Redis、S3、OTel、CK、任务队列、AI、MCP、WS、微服务",
      "preset.gov": "starter + 等保三级、国密 SM2 TLCP 双证书、PQC 混合 TLS 1.3",
      "preset.minimal": "零可选依赖（core、security、data、web、install）",
      "guides.title": "核心开发指南",
      "guides.sub": "全部代码均来自 tram/src/ 真实导出与可运行 examples/ 示例。",
      "guide.routing": "路由与中间件",
      "guide.adapters": "SmartHttp 与 StdHttp",
      "guide.auth": "双轨认证与策略",
      "guide.data": "数据库与 Outbox",
      "guide.install": "/_install 向导",
      "guide.docs": "/_docs 与 TS SDK",
      "bench.title": "实测 HTTP 吞吐与内存（RSS）",
      "bench.sub": "Apple M6（12 核，32 GiB RAM，macOS），LIN_MAXPROCS=8，-t 4 -c 64，3 × 2 秒采样，smart-http 栈零错误。",
      "bench.col.server": "服务端 / 接口",
      "bench.col.rps": "中位数 RPS",
      "bench.col.p99": "P99 延迟",
      "bench.col.rss": "RSS 内存",
      "bench.col.err": "错误数",
      "bench.note": "tram v0.3 SmartHttpAdapter（/healthz，511 B JSON + 5 项安全响应头）相比 tram v0.2 基线实现 p=1 +89.0% RPS、P99 延迟降低 7.2×、RSS 降低 10.7×。",
      "guard.title": "静态护栏规则（TRAM001-TRAM010）",
      "guard.sub": "由 tram check --strict [--target server|wasm] 与 RegisterRoute 运行时断言共同保障。",
      "guard.col.rule": "规则",
      "guard.col.scope": "作用范围",
      "guard.col.desc": "检查内容",
      "arch.title": "6 层严格无环子包架构（DAG）",
      "arch.sub": "零循环依赖。高频结构体可从 tram 根门面导入，DIP Trait 需从所属子包显式导入。",
      "footer.copy": "Apache-2.0 · 面向 Lin >= 0.22.0 构建",
      "footer.examples": "示例",
      "common.copy": "复制",
      "common.copied": "已复制",
      "summary.prefix": "已启用特性：",
      "summary.none": "无（极简核心，零可选依赖）"
    }
  };

  const PRESET_INCLUDES = {
    starter: ["smart-http"],
    pro: ["smart-http", "validator", "captcha", "authz", "webhook", "queue", "i18n", "report", "redis", "s3", "otel", "ai", "mcp"],
    "gov-pqc": ["smart-http"],
    minimal: []
  };

  const OPTIONAL_FEATURES = [
    "smart-http",
    "validator",
    "captcha",
    "authz",
    "webhook",
    "queue",
    "i18n",
    "report",
    "redis",
    "s3",
    "otel",
    "ai",
    "mcp"
  ];

  const GUIDES = {
    routing: {
      file: "examples/01_hello_starter.lin",
      source: "Source: src/web/http_app.lin · examples/01_hello_starter.lin",
      en: {
        title: "Explicit Routing & Middleware",
        desc: "Every route declares RouteMeta up front for OpenAPI 3.1, /_docs, tram introspect --json, and TRAM001 mutation guardrails. Compose middlewares outermost-first with RegisterRouteWithMiddlewares.",
        points: [
          "Non-public POST/PUT/PATCH/DELETE routes require a non-empty policyName.",
          "Public mutation routes must state an explicit publicReason.",
          "DispatchRequest runs 100% Sans-IO for fast unit tests, WASM, and desktop bridges."
        ]
      },
      zh: {
        title: "显式路由与中间件组合",
        desc: "每条路由显式声明 RouteMeta，同时驱动 OpenAPI 3.1、/_docs、tram introspect --json 与 TRAM001 写操作护栏。通过 RegisterRouteWithMiddlewares 按由外到内顺序组合中间件。",
        points: [
          "非公开的 POST/PUT/PATCH/DELETE 路由必须声明非空 policyName。",
          "公开写操作路由必须显式填写 publicReason。",
          "DispatchRequest 保持 100% Sans-IO，便于单元测试、WASM 与桌面端桥接。"
        ]
      },
      code: `import tram.core as tcore
import tram.web as tweb

fun BuildApp() -> tweb.TramApp ! tcore.TramError {
  let app = try tweb.TramApp.New(tcore.TramConfig.Default())
  try app.RegisterRoute(tweb.RouteMeta{
    method: "GET"
    path: "/api/v1/hello"
    moduleName: "greet"
    handlerName: "greet.Hello"
    policyName: ""
    isPublic: true
    publicReason: "public demo greeting endpoint"
  }) { ctx, _body =>
    .Ok(tweb.TramResponse{
      status: 200
      contentType: "application/json; charset=utf-8"
      headers: tweb.DefaultSecurityHeaders("", false)
      body: #"{"message":"hello from tram","trace_id":""# + ctx.TraceId() + "\\"}"
    })
  }
  app.MarkReady()
  .Ok(app)
}`
    },
    adapters: {
      file: "examples/02_smart_http_server.lin",
      source: "Source: src/web/smart_http_adapter.lin · src/web/std_http_adapter.lin",
      en: {
        title: "SmartHttpAdapter vs StdHttpAdapter",
        desc: "SmartHttpAdapter is the recommended production HTTP/1.1 server adapter, running directly on smart-http with maxKeepAliveRequests = 0 (unlimited), zero-delay flush, pooled RequestCtx isolation, and TLS 1.3 / SM2 TLCP hooks.",
        points: [
          "Fast-path /healthz & /readyz bypass skips UUIDv7, CIDR proxy resolution, and auth allocation.",
          "WithTlsHook / WithTlcpHook validate cert/key material fail-closed before binding.",
          "StdHttpAdapter remains available as a std.http fallback for compatibility."
        ]
      },
      zh: {
        title: "SmartHttpAdapter 与 StdHttpAdapter",
        desc: "SmartHttpAdapter 是推荐的生产级 HTTP/1.1 适配器，直接构建在 smart-http 之上，默认无限长连接（maxKeepAliveRequests = 0）、零延迟刷写、RequestCtx 池化隔离，并支持 TLS 1.3 与国密 SM2 TLCP 双证书钩子。",
        points: [
          "/healthz 与 /readyz 探针旁路跳过 UUIDv7、CIDR 代理校验与鉴权分配。",
          "WithTlsHook / WithTlcpHook 在绑定端口前执行 fail-closed 证书与密钥校验。",
          "StdHttpAdapter 作为 std.http 兼容回退适配器继续保留。"
        ]
      },
      code: `import tram.core as tcore
import tram.web as tweb

fun StartServer(app: tweb.TramApp) -> Unit ! tcore.TramError {
  var adapter = try tweb.SmartHttpAdapter.New(
    app,
    tweb.SmartHttpAdapterConfig.Default(),
  )
  if let .Err(e) = adapter.Listen("127.0.0.1", 0u16) {
    return .Err(tcore.TramError.Internal("LISTEN_FAILED", e.ToString()))
  }
  Println("listening on :" + adapter.BoundPort().ToString())
  adapter.Shutdown()
  .Ok(.())
}`
    },
    auth: {
      file: "examples/03_crud_auth_policy.lin",
      source: "Source: src/security/auth.lin · src/security/policy.lin · src/security/audit.lin",
      en: {
        title: "Dual-Track Stateless Auth, Policy & AuditChain",
        desc: "Support Cookie+CSRF browser sessions and Bearer+Refresh rotation side-by-side via SessionTokenCodec, enforce default-deny RBAC/ABAC with MLPS3 Three-Officer separation, and record tamper-evident AuditChain entries.",
        points: [
          "StatelessTokenCodec verifies short-lived access tokens without sticky session memory.",
          "PolicyEngine enforces mutual exclusion among sysadmin, secadmin, and auditor roles.",
          "AuditChain hashes every record onto the previous hash with VerifyRange integrity checks."
        ]
      },
      zh: {
        title: "双轨无状态认证、策略引擎与审计链",
        desc: "通过 SessionTokenCodec 同时支持浏览器 Cookie+CSRF 与 Bearer+刷新令牌轮换；PolicyEngine 执行默认拒绝授权及等保三级三员分离；AuditChain 提供防篡改哈希链记录与验证。",
        points: [
          "StatelessTokenCodec 本地校验短时 Access Token，零粘性内存会话。",
          "PolicyEngine 强制 sysadmin / secadmin / auditor 三员互斥。",
          "AuditChain 对每条日志做链式哈希并支持 VerifyRange 完整性校验。"
        ]
      },
      code: `import std.time
import tram.core as tcore
import tram.security as tsec

let profile = try tsec.StandardProfile.New("kid-1", aesKey32, edSeed32)
let codec = try tsec.StatelessTokenCodec.New(profile, "kid-1", "tram-app", 900, 604800)
let policy = tsec.PolicyEngine.New(true)
policy.Grant("editor", "items", "create", false)

let authRes = try tsec.AuthenticateDualTrack(
  codec, "POST", reqHeaders, "tram_session", "tram_csrf",
)
try policy.Authorize(ctx, "items", "create")

let audit = tsec.AuditChain.New(profile, "kid-1")
_ = audit.Append(tsec.AuditEvent.FromContext(
  ctx, "items.create", "items", itemId, "allow", "created",
))`
    },
    data: {
      file: "outbox_recipe.lin",
      source: "Source: src/core/model.lin · src/data/outbox.lin · cmd/tram/checks.lin",
      en: {
        title: "Multi-Tenant RecordMeta, Rolling Migrations & Outbox",
        desc: "Use NewRecordMeta and BaseColumnsSql for consistent tenant/audit/soft-delete columns across LinDB, PostgreSQL, MySQL, and SQLite. Enqueue background events atomically inside DB transactions via TransactionalOutbox.",
        points: [
          "UniqueActiveIndexSql creates soft-delete-safe unique indexes.",
          "tram db check-rolling enforces rolling-safety across paired NNNN_name.{up,down}.sql files.",
          "TransactionalOutbox provides lease polling, exponential backoff, and _tram_outbox_dlq."
        ]
      },
      zh: {
        title: "多租户 RecordMeta、滚动迁移与事务 Outbox",
        desc: "通过 NewRecordMeta 与 BaseColumnsSql 在 LinDB、PostgreSQL、MySQL 与 SQLite 上保持统一的租户/审计/软删字段；通过 TransactionalOutbox 在事务内原子投递异步事件。",
        points: [
          "UniqueActiveIndexSql 生成兼容软删除的唯一索引 SQL。",
          "tram db check-rolling 校验成对 NNNN_name.{up,down}.sql 的滚动发布安全性。",
          "TransactionalOutbox 内置租约拉取、指数退避重试与 _tram_outbox_dlq 死信队列。"
        ]
      },
      code: `import migrate
import tram.core as tcore
import tram.data as tdata

let baseSql = tcore.BaseColumnsSql(migrate.SqlDialect.Postgres)
let uniqueSql = try tcore.UniqueActiveIndexSql("orders", "order_no")
let meta = tcore.NewRecordMeta(tenantId, actorId, nowMs)

let outboxDdl = tdata.OutboxTableDdl()
let dlqDdl = tdata.OutboxDlqTableDdl()
let env = tdata.JobEnvelope{
  topic: "orders.created"
  tenantId: meta.tenantId
  payloadJson: #"{"order_no":"ORD-1001"}"#
  idempotencyKey: "ord-1001"
}`
    },
    install: {
      file: "install_recipe.lin",
      source: "Source: src/install/install_wizard.lin",
      en: {
        title: "5-Layer Hardened /_install Setup Wizard",
        desc: "Mount InstallWizard to expose graphical + Sans-IO JSON 5-step setup (GET /_install, POST /_install/{check,test-db,configure,migrate,finish}) with permanent 404 lock fuse once installed.",
        points: [
          "CSPRNG 32-hex one-time Bootstrap Token with constant-time compare and 5-fail lockout.",
          "HMAC-SHA256 signed external install.lock via InstallLockStore DIP; fail-closed on tamper.",
          "Per-response CSPRNG CSP nonce, HttpOnly SameSite=Strict cookie, Argon2id admin setup, and @Embed rolling SQL migrations."
        ]
      },
      zh: {
        title: "5 层纵深加固 /_install 安装向导",
        desc: "挂载 InstallWizard 即可提供 HTML 与 Sans-IO JSON 五步安装流程（GET /_install 与 POST /_install/{check,test-db,configure,migrate,finish}），完成后永久 404 熔断。",
        points: [
          "CSPRNG 32 位十六进制一次性 Bootstrap Token，常数时间校验与 5 次失败锁定。",
          "HMAC-SHA256 签名外置 install.lock（InstallLockStore DIP），检测到篡改 fail-closed。",
          "逐响应 CSPRNG CSP nonce、HttpOnly SameSite=Strict Cookie、Argon2id 管理员口令及 @Embed 滚动迁移。"
        ]
      },
      code: `import tram.install as tinst
import tram.web as tweb

let lockStore = tinst.MemoryInstallLockStore.New()
let wizard = try tinst.InstallWizard.New(
  tinst.InstallWizardConfig{
    appName: "my-tram-app"
    lockSigningKey: signingKey
  },
  lockStore,
  dbAdapter,
)
app.MountInstallWizard(wizard)
// Bootstrap token for first-run setup: wizard.BootstrapToken()`
    },
    docs: {
      file: "sdk_recipe.lin",
      source: "Source: src/web/api_docs.lin · src/web/sdk_gen.lin",
      en: {
        title: "Zero-CDN /_docs OpenAPI 3.1 & TypeScript SDK Gen",
        desc: "Register DTO schemas into OpenAPI 3.1 components.schemas to power the pure-Lin /_docs interactive UI (default 404 in prod; opt-in enforces admin role) and generate zero-dependency TypeScript clients.",
        points: [
          "Zero external CDN assets — strict per-response CSP nonce protects inline scripts/styles.",
          "GenerateTsTypes / GenerateTsClient / GenerateAdapter target fetch, uni, and taro.",
          "CLI shortcut: tram sdk gen --lang ts --adapter fetch."
        ]
      },
      zh: {
        title: "零 CDN /_docs OpenAPI 3.1 与 TypeScript SDK 生成",
        desc: "将 DTO Schema 注册至 OpenAPI 3.1 components.schemas，驱动纯 Lin /_docs 交互式调试页（prod 默认 404，开启后强制管理员鉴权）并生成零依赖 TypeScript 客户端。",
        points: [
          "零外部 CDN 资源，逐响应 CSP nonce 严格保护脚本与样式。",
          "GenerateTsTypes / GenerateTsClient / GenerateAdapter 支持 fetch、uni 与 taro。",
          "CLI 快捷命令：tram sdk gen --lang ts --adapter fetch。"
        ]
      },
      code: `import tram.web as tweb

try app.RegisterSchema(tweb.ApiSchemaSpec{
  name: "CreateItemReq"
  description: "Request body for creating an item."
  fields: [
    tweb.SchemaFieldSpec{ name: "title"; fieldType: "string"; required: true },
  ]
})
let openApiJson = try app.OpenApiJson()
let typesTs = tweb.GenerateTsTypes([
  tweb.TsDtoSpec{
    name: "CreateItemReq"
    fields: [tweb.TsFieldSpec{ name: "title"; tsType: "string" }]
  },
])
let adapterTs = tweb.GenerateAdapter(tweb.SdkAdapterKind.Fetch)`
    }
  };

  const BENCHMARKS = {
    p1: [
      { name: "smart-http (/ping, 141 B)", rps: 166188, p99: "0.76 ms", rss: "21.0 MB", err: "0", cls: "ref" },
      { name: "tram v0.3 SmartHttpAdapter (/healthz, 511 B)", rps: 159176, p99: "1.04 ms", rss: "23.0 MB", err: "0", cls: "primary" },
      { name: "Go 1.27.5 net/http (/ping, ref)", rps: 151170, p99: "—", rss: "—", err: "0", cls: "ref" },
      { name: "Lin std.http ka=1e9 (/ping, ref)", rps: 142013, p99: "1.02 ms", rss: "—", err: "0", cls: "" },
      { name: "tram v0.2 baseline (std.http ka=100, /healthz)", rps: 84227, p99: "7.54 ms", rss: "245.5 MB", err: "0", cls: "" }
    ],
    p16: [
      { name: "Lin std.http ka=1e9 (/ping, ref)", rps: 306961, p99: "10.54 ms", rss: "28.2 MB", err: "0", cls: "" },
      { name: "Go 1.27.5 net/http (/ping, ref)", rps: 284889, p99: "—", rss: "—", err: "0", cls: "ref" },
      { name: "smart-http (/ping, 141 B)", rps: 276004, p99: "7.18 ms", rss: "25.1 MB", err: "0", cls: "ref" },
      { name: "tram v0.3 SmartHttpAdapter (/healthz, 511 B)", rps: 264269, p99: "7.46 ms", rss: "30.5 MB", err: "0", cls: "primary" },
      { name: "tram v0.2 baseline (std.http ka=100, /healthz)", rps: 99854, p99: "74.09 ms", rss: "256.4 MB", err: "0", cls: "" }
    ]
  };

  const GUARDRAILS = [
    ["TRAM001", "RouteMeta / runtime", { en: "Mutation routes (POST/PUT/PATCH/DELETE) must declare policyName, or isPublic: true with publicReason.", zh: "写操作路由（POST/PUT/PATCH/DELETE）必须声明 policyName，或显式设置 isPublic: true 与 publicReason。" }],
    ["TRAM002", "app/ & db/", { en: "Dynamic SQL string concatenation or interpolation in Query/Exec is forbidden; use sql_builder.", zh: "禁止在 Query/Exec 中动态拼接或插值 SQL 字符串，必须使用参数化 sql_builder。" }],
    ["TRAM003", "app/modules/", { en: "Cross-module boundary isolation and tenant scoping rules.", zh: "跨模块边界隔离与多租户作用域约束。" }],
    ["TRAM004", "app/", { en: "Detects potential N+1 DB queries inside for loops.", zh: "检测 for 循环内潜在的 N+1 数据库查询。" }],
    ["TRAM005", "*_test.lin", { en: "Requires all 8 mandatory security regression tests per module without @Suppress.", zh: "每个模块必须包含全部 8 项安全回归测试，禁止使用 @Suppress 跳过。" }],
    ["TRAM006", "lin.toml & app/", { en: "Runtime tram.toml must stay external (never @Embed); forbids hardcoded default credentials.", zh: "运行时 tram.toml 必须外置（禁止 @Embed）；禁止硬编码默认口令。" }],
    ["TRAM007", "app/modules/", { en: "handler.lin must not import db or call *Repo directly; use TramLogger instead of Print/Println.", zh: "handler.lin 禁止导入 db 或直接调用 *Repo；模块内应使用 TramLogger。" }],
    ["TRAM008", "Structure", { en: "Strict 7+1 file whitelist per module, paired NNNN_name.{up,down}.sql migrations, no catch-all dirs.", zh: "模块目录严格 7+1 文件白名单、成对迁移文件命名，禁止 utils/common/helpers 等杂项目录。" }],
    ["TRAM009", "Domain purity", { en: "Pure model.lin/schema.lin, no cross-module *Repo in service.lin, no raw models returned by handler.lin.", zh: "保持 model/schema 纯净，禁止 service 跨模块访问 *Repo，禁止 handler 直接返回模型实体。" }],
    ["TRAM010", "Conventions", { en: "Lowercase snake_case modules, naming suffixes (*Service/*Repo/*Req|Resp|Dto), file/handler line ceilings.", zh: "小写 snake_case 模块目录、命名后缀规范（*Service/*Repo/*Req|Resp|Dto）与文件/函数行数上限。" }]
  ];

  const DAG_LAYERS = [
    { layer: "Layer 1", name: "tram.core", en: "config, context, error (RFC 9457), logging, model, sync_lock, traits_ext", zh: "配置、上下文、RFC 9457 错误、日志、多租户模型、锁与扩展 Trait" },
    { layer: "Layer 2", name: "tram.security", en: "audit (AuditChain), auth (Argon2id/JWT/TicketStore), crypto, policy (Three-Officer)", zh: "审计链、双轨认证与 Argon2id、密码学原语、默认拒绝策略与三员分离" },
    { layer: "Layer 3", name: "tram.data", en: "db_bridge, outbox (TransactionalOutbox), store (W-TinyLFU/Idempotency), upload", zh: "数据库桥接、事务 Outbox、状态/缓存/限流/幂等存储与上传安检" },
    { layer: "Layer 4", name: "tram.web", en: "http_app, smart_http_adapter, std_http_adapter, api_docs (/_docs), http_openapi, sdk_gen, view", zh: "路由容器、smart-http/std.http 适配器、/_docs、OpenAPI 3.1、TS SDK 生成与视图" },
    { layer: "Layer 5", name: "tram.install", en: "install_wizard (5-layer hardened /_install) + fs/memory lock stores", zh: "5 层加固 /_install 安装向导及文件/内存 install.lock 存储" },
    { layer: "Layer 6", name: "tram.features", en: "22 opt-in feat_*.lin adapters (lego, pro, gov-pqc, micro) — zero bytes when disabled", zh: "22 个按需特性适配器（lego / pro / gov-pqc / micro），关闭时零字节" }
  ];

  let lang = localStorage.getItem("tram-doc-lang") === "zh" ? "zh" : "en";
  let preset = "starter";
  let extraFeatures = new Set();
  let activeGuide = "routing";
  let activeProfile = "p1";

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    const langLabel = document.getElementById("langLabel");
    if (langLabel) langLabel.textContent = lang === "zh" ? "EN" : "中文";
    renderBuilder();
    renderGuide();
    renderBenchmarks();
    renderGuardrails();
    renderDag();
  }

  function effectiveFeatures() {
    const included = new Set(PRESET_INCLUDES[preset]);
    const list = [];
    if (preset !== "minimal") list.push(preset);
    for (const f of extraFeatures) {
      if (!included.has(f)) list.push(f);
    }
    return list;
  }

  function renderChips() {
    const host = document.getElementById("featureChips");
    const included = new Set(PRESET_INCLUDES[preset]);
    host.innerHTML = "";
    OPTIONAL_FEATURES.forEach((feat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isInc = included.has(feat);
      const isOn = isInc || extraFeatures.has(feat);
      btn.className = "feat-chip" + (isInc ? " included" : isOn ? " active" : "");
      btn.textContent = (isOn ? "✓ " : "+ ") + feat;
      btn.setAttribute("aria-pressed", String(isOn));
      btn.addEventListener("click", () => {
        if (isInc) return;
        if (extraFeatures.has(feat)) extraFeatures.delete(feat);
        else extraFeatures.add(feat);
        renderBuilder();
      });
      host.appendChild(btn);
    });
  }

  function renderBuilder() {
    renderChips();
    const feats = effectiveFeatures();
    const featPart = feats.length > 0
      ? `, features = [${feats.map((f) => `"${f}"`).join(", ")}]`
      : `, features = []`;
    const toml = `[dependencies]\ntram = { pkg = "lin-community/tram", version = "0.3.0"${featPart} }`;
    document.querySelector("#tomlOutput code").textContent = toml;

    const checkFlag = feats.length > 0 ? `--features ${feats.join(",")}` : `--features ""`;
    document.querySelector("#checkCmdOutput code").textContent =
      `lin check --deny-warnings ${checkFlag} .`;

    const dict = I18N[lang];
    document.getElementById("featureSummary").textContent =
      feats.length > 0
        ? `${dict["summary.prefix"]} ${feats.join(", ")}`
        : `${dict["summary.prefix"]} ${dict["summary.none"]}`;
  }

  function renderGuide() {
    const g = GUIDES[activeGuide];
    const t = g[lang];
    document.getElementById("guideHeading").textContent = t.title;
    document.getElementById("guideDesc").textContent = t.desc;
    document.getElementById("guideSource").textContent = g.source;
    document.getElementById("guideFile").textContent = g.file;
    document.querySelector("#guideCode code").textContent = g.code;
    const ul = document.getElementById("guidePoints");
    ul.innerHTML = "";
    t.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });
  }

  function renderBenchmarks() {
    const rows = BENCHMARKS[activeProfile];
    const maxRps = Math.max(...rows.map((r) => r.rps));
    const bars = document.getElementById("benchBars");
    const tbody = document.getElementById("benchRows");
    bars.innerHTML = "";
    tbody.innerHTML = "";

    rows.forEach((r) => {
      const pct = Math.max(4, Math.round((r.rps / maxRps) * 100));
      const rowEl = document.createElement("div");
      rowEl.className = "bar-row";
      rowEl.innerHTML = `
        <div class="bar-meta">
          <span class="bar-name">${r.name}</span>
          <span class="bar-val">${r.rps.toLocaleString("en-US")} RPS</span>
        </div>
        <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${pct}%"></div></div>
      `;
      bars.appendChild(rowEl);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${r.name}</td>
        <td class="num">${r.rps.toLocaleString("en-US")}</td>
        <td class="num">${r.p99}</td>
        <td class="num">${r.rss}</td>
        <td class="num">${r.err}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderGuardrails() {
    const tbody = document.getElementById("guardRows");
    tbody.innerHTML = "";
    GUARDRAILS.forEach(([rule, scope, desc]) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><span class="rule-tag">${rule}</span></td>
        <td class="mono-label">${scope}</td>
        <td>${desc[lang]}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderDag() {
    const grid = document.getElementById("dagGrid");
    grid.innerHTML = "";
    DAG_LAYERS.forEach((d) => {
      const card = document.createElement("article");
      card.className = "dag-card";
      card.innerHTML = `
        <div class="dag-layer">${d.layer}</div>
        <h3>${d.name}</h3>
        <p>${d[lang]}</p>
      `;
      grid.appendChild(card);
    });
  }

  function copyText(text, btn) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(() => {
      btn.classList.add("copied");
      const orig = btn.classList.contains("copy-mini") ? btn.textContent : null;
      if (orig !== null) btn.textContent = I18N[lang]["common.copied"];
      setTimeout(() => {
        btn.classList.remove("copied");
        if (orig !== null) btn.textContent = I18N[lang]["common.copy"];
      }, 1400);
    }).catch(() => {});
  }

  // Event bindings
  document.getElementById("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("tram-doc-theme", next); } catch {}
  });

  document.getElementById("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem("tram-doc-lang", lang); } catch {}
    applyI18n();
  });

  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn));
  });
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.getAttribute("data-copy-target"));
      if (target) copyText(target.textContent, btn);
    });
  });

  document.querySelectorAll("#presetButtons .preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      preset = btn.getAttribute("data-preset");
      document.querySelectorAll("#presetButtons .preset-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderBuilder();
    });
  });

  document.getElementById("resetBuilderBtn").addEventListener("click", () => {
    preset = "starter";
    extraFeatures = new Set();
    document.querySelectorAll("#presetButtons .preset-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-preset") === "starter");
    });
    renderBuilder();
  });

  document.querySelectorAll("#guideTabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGuide = btn.getAttribute("data-guide");
      document.querySelectorAll("#guideTabs .tab-btn").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderGuide();
    });
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProfile = btn.getAttribute("data-profile");
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderBenchmarks();
    });
  });

  applyI18n();
})();
