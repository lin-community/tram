(() => {
  "use strict";

  const I18N = {
    en: {
      "meta.title": "tram 0.3.0 · High-Throughput Full-Stack Web Framework for Lin",
      "meta.desc": "AI-native, stateless-first full-stack web framework for Lin >= 0.22.0 with smart-http HTTP/1.1 unification, opt-in LEGO adapters, hardened /_install setup, zero-CDN /_docs OpenAPI 3.1 UI, and TRAM001-TRAM010 guardrails.",
      "nav.skip": "Skip to content",
      "nav.quickstart": "Quickstart",
      "nav.features": "Features",
      "nav.builder": "Builder",
      "nav.benchmarks": "Benchmarks",
      "nav.architecture": "Architecture",
      "nav.cli": "CLI & Docs",
      "hero.release": "v0.3.0 · smart-http unified",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "Express-speed web engineering, built on rails for Lin.",
      "hero.lead": "AI-native, stateless-first full-stack web framework uniting smart-http throughput, opt-in LEGO adapters, hardened /_install setup, zero-CDN /_docs OpenAPI 3.1 UI, and TRAM001–TRAM010 static guardrails.",
      "hero.ctaPrimary": "Build Your Stack",
      "hero.tabCli": "Terminal",
      "hero.foot.app.tag": "12-line starter · SmartHttpAdapter",
      "hero.foot.app.hint": "0 external runtime deps · ka=0 keep-alive",
      "hero.foot.cli.tag": "tram CLI · vertical slices",
      "hero.foot.cli.hint": "Scaffolds routes, migrations & 8 security tests",
      "kpi.p1": "p=1 RPS Keep-Alive",
      "kpi.p16": "p=16 RPS Pipelined",
      "kpi.rss": "Peak p=1 RSS",
      "kpi.deps": "External Runtime Deps",
      "features.eyebrow": "Why Tram",
      "features.title": "Precision defaults. Zero bloat in core.",
      "features.sub": "Every capability is cleanly isolated behind feature gates and Dependency Inversion traits, compiling to a single native binary or WASM target.",
      "hl.1.title": "smart-http Fast Path",
      "hl.1.desc": "SmartHttpAdapter bridges TramApp directly onto smart-http with unlimited keep-alive (ka=0), pooled RequestCtx zero-leak isolation, and fast-path /healthz & /readyz probe bypass.",
      "hl.2.title": "Opt-In LEGO Adapters",
      "hl.2.desc": "Zero bytes when disabled. Toggle validator, captcha, authz, webhook, queue, i18n, and report via --features lego or individual flags without bloating core binaries.",
      "hl.3.title": "Security & Compliance Ready",
      "hl.3.desc": "Default-deny PolicyEngine, dual-track Cookie+CSRF & Bearer+Refresh auth, tamper-evident AuditChain, MLPS3 Three-Officer separation, and opt-in GM/T 0024 SM2 TLCP & PQC TLS 1.3.",
      "hl.4.title": "Hardened /_install & /_docs",
      "hl.4.desc": "5-layer hardened /_install setup wizard with HMAC-signed install.lock fuse, zero-CDN OpenAPI 3.1 /_docs UI with strict CSP nonce, and zero-dep TypeScript SDK generation.",
      "builder.eyebrow": "LEGO Configurator",
      "builder.title": "Interactive Stack & Feature Builder",
      "builder.sub": "Pick a base preset and toggle optional LEGO, infrastructure, or compliance features to generate your exact lin.toml and CLI commands.",
      "builder.addLego": "+ Toggle all LEGO (7)",
      "builder.removeLego": "− Remove LEGO extras",
      "builder.reset": "Reset",
      "builder.step1": "1. Choose Base Preset",
      "builder.step2": "2. Toggle Optional Features",
      "builder.cmdTitle": "Verify & Run Commands",
      "builder.summaryTitle": "Included Capabilities",
      "preset.tag.default": "Default",
      "preset.tag.full": "Enterprise",
      "preset.tag.gov": "Compliance",
      "preset.tag.wasm": "WASM / Core",
      "preset.starter": "smart-http, LinDB/PG/MySQL, ORM, HTML/Loom views, OpenAPI, Auth, Audit",
      "preset.pro": "starter + lego + Redis, S3, OTel, ClickHouse, Jobs, AI, MCP, KB, WS, Micro",
      "preset.gov": "starter + MLPS3 Three-Officer, GM/T 0024 SM2 TLCP dual-cert, PQC-hybrid TLS 1.3",
      "preset.minimal": "Zero optional deps (core, security, data, web, install only)",
      "grp.lego": "HTTP Engine & Community LEGO Adapters",
      "grp.infra": "Infrastructure, Real-Time & AI",
      "grp.compliance": "Compliance & Post-Quantum Crypto",
      "summary.count": "{n} active capabilities",
      "summary.note.minimal": "Minimal core: zero optional external packages, compiles cleanly to native and wasm32-wasi.",
      "summary.note.normal": "All inactive feature modules compile to 0 bytes. Copy the lin.toml block directly into your project.",
      "showcase.eyebrow": "Real Code, Verified APIs",
      "showcase.title": "Production Patterns in Pure Lin",
      "showcase.sub": "Every snippet maps directly to real tram v0.3 exports in src/ and runnable examples/.",
      "tab.routing": "Routing & JSON",
      "tab.smarthttp": "SmartHttpAdapter",
      "tab.auth": "Auth & Policy",
      "tab.db": "DB & Migrations",
      "tab.installdocs": "/_install & /_docs",
      "tab.guardrails": "TRAM001–010 Guardrails",
      "bench.eyebrow": "Verified Benchmarks",
      "bench.title": "High Throughput, Tiny Footprint",
      "bench.sub": "Measured on Apple M6 (12 cores, 32 GiB RAM, macOS), LIN_MAXPROCS=8, -t 4 -c 64, 3 × 2 s trials, 0 errors.",
      "bench.tab.p1": "p=1 Keep-Alive",
      "bench.tab.p16": "p=16 Pipelining",
      "bench.tab.rss": "Memory (RSS)",
      "bench.col.server": "Stack / Endpoint",
      "bench.col.p1": "p=1 RPS",
      "bench.col.p16": "p=16 RPS",
      "bench.col.p99": "P99 (p=1)",
      "bench.col.rss": "Peak RSS",
      "bench.chart.p1.title": "HTTP/1.1 Keep-Alive Throughput (p=1)",
      "bench.chart.p1.hint": "Higher is better · RPS",
      "bench.chart.p16.title": "HTTP/1.1 Pipelined Throughput (p=16)",
      "bench.chart.p16.hint": "Higher is better · RPS",
      "bench.chart.rss.title": "Peak Resident Memory Footprint (RSS at p=1)",
      "bench.chart.rss.hint": "Lower is better · MB",
      "bench.footnote": "Honest note: tram v0.3 SmartHttpAdapter serves /healthz (511 B JSON + 5 security headers, +89.0% RPS, 7.2× lower P99, 10.7× lower RSS vs tram v0.2 std.http ka=100), whereas smart-http and Go net/http references serve a minimal 141 B /ping response.",
      "arch.eyebrow": "Strict Acyclic DAG",
      "arch.title": "6-Layer Architecture · Zero Cycles",
      "arch.sub": "Unidirectional imports from core upward to opt-in features. High-frequency types re-export from tram; DIP traits import cleanly from their owning subpackage.",
      "arch.badge": "0 circular dependencies",
      "cli.eyebrow": "Developer Workflow",
      "cli.title": "CLI Command Cheatsheet & Guardrails",
      "cli.sub": "Scaffold vertical slices, verify rolling migrations, enforce TRAM001–TRAM010 invariants, and generate zero-drift internal docs from one CLI.",
      "guard.summary": "TRAM001–TRAM010 Static Guardrails Reference (10 Rules)",
      "guard.cmd": "tram check --strict",
      "guard.col.rule": "Rule",
      "guard.col.scope": "Scope",
      "guard.col.desc": "Enforcement",
      "footer.copy": "Apache-2.0 · Built for Lin >= 0.22.0",
      "footer.examples": "Examples",
      "footer.lin": "Lin Website",
      "footer.packages": "Lin Packages",
      "common.copy": "Copy",
      "common.copied": "Copied!",
      "toast.copied": "Copied to clipboard!",
      "toast.copyFail": "Select and copy manually"
    },
    zh: {
      "meta.title": "tram 0.3.0 · 面向 Lin 的高吞吐全栈 Web 框架",
      "meta.desc": "面向 Lin >= 0.22.0 的 AI-Native 无状态全栈 Web 框架：统一 smart-http 高性能引擎、按需乐高适配器、5 层加固 /_install 向导、零 CDN /_docs OpenAPI 3.1 与 TRAM001-TRAM010 静态护栏。",
      "nav.skip": "跳转到正文",
      "nav.quickstart": "快速开始",
      "nav.features": "核心特性",
      "nav.builder": "特性构建器",
      "nav.benchmarks": "性能基准",
      "nav.architecture": "架构分层",
      "nav.cli": "CLI 与文档",
      "hero.release": "v0.3.0 · 统一 smart-http 引擎",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "疾速高吞吐，在轨道上构建 Lin 全栈服务。",
      "hero.lead": "面向 Lin 的 AI-Native 无状态全栈 Web 框架：融合 smart-http 极致性能、按需社区乐高适配器、5 层加固 /_install 向导、零 CDN /_docs OpenAPI 3.1 与 TRAM001–TRAM010 静态护栏。",
      "hero.ctaPrimary": "定制你的技术栈",
      "hero.tabCli": "终端命令",
      "hero.foot.app.tag": "12 行起步 · SmartHttpAdapter",
      "hero.foot.app.hint": "0 外部运行时依赖 · ka=0 无限长连接",
      "hero.foot.cli.tag": "tram CLI · 纵向切片脚手架",
      "hero.foot.cli.hint": "自动生成路由、滚动迁移与 8 项安全测试",
      "kpi.p1": "p=1 长连接 RPS",
      "kpi.p16": "p=16 管线化 RPS",
      "kpi.rss": "p=1 峰值内存 RSS",
      "kpi.deps": "外部运行时依赖",
      "features.eyebrow": "为什么选择 Tram",
      "features.title": "精密默认配置，核心零膨胀。",
      "features.sub": "全部扩展能力均通过特性门控与依赖倒置 Trait 清晰隔离，编译为单一原生二进制或 WASM 目标。",
      "hl.1.title": "smart-http 极速路径",
      "hl.1.desc": "SmartHttpAdapter 将 TramApp 直接桥接至 smart-http，默认无限长连接（ka=0）、RequestCtx 池化零泄漏隔离，并在 /healthz 与 /readyz 探针旁路重型上下文分配。",
      "hl.2.title": "按需社区乐高适配器",
      "hl.2.desc": "关闭时零字节编译。按需开启 validator、captcha、authz、webhook、queue、i18n 与 report（--features lego 或单特性开关），不给核心二进制增加负担。",
      "hl.3.title": "安全与合规开箱即用",
      "hl.3.desc": "默认拒绝 PolicyEngine、Cookie+CSRF 与 Bearer+刷新双轨认证、防篡改 AuditChain 审计链、等保三级三员分离，以及可选国密 SM2 TLCP 与抗量子 PQC TLS 1.3。",
      "hl.4.title": "加固 /_install 与零 CDN /_docs",
      "hl.4.desc": "内置 5 层加固 /_install 安装向导（HMAC 签名 install.lock 永久熔断）、严格 CSP nonce 的交互式 OpenAPI 3.1 /_docs 调试页，以及零依赖 TypeScript SDK 生成器。",
      "builder.eyebrow": "乐高配置器",
      "builder.title": "交互式技术栈与特性构建器",
      "builder.sub": "选择基础预设并自由勾选乐高、基础设施或合规特性，实时生成可直接复制的 lin.toml 与校验命令。",
      "builder.addLego": "+ 一键勾选全部乐高 (7)",
      "builder.removeLego": "− 移除额外乐高",
      "builder.reset": "重置默认",
      "builder.step1": "1. 选择基础预设",
      "builder.step2": "2. 按需勾选可选特性",
      "builder.cmdTitle": "校验与运行命令",
      "builder.summaryTitle": "当前包含能力",
      "preset.tag.default": "默认推荐",
      "preset.tag.full": "企业全栈",
      "preset.tag.gov": "合规 / 抗量子",
      "preset.tag.wasm": "极简 / WASM",
      "preset.starter": "smart-http、LinDB/PG/MySQL、ORM、HTML/Loom 视图、OpenAPI、认证与审计",
      "preset.pro": "starter + lego + Redis、S3、OTel、ClickHouse、任务队列、AI、MCP、知识库、WS、微服务",
      "preset.gov": "starter + 等保三级三员分离、国密 GM/T 0024 SM2 TLCP 双证书、PQC 混合 TLS 1.3",
      "preset.minimal": "零可选依赖（仅含 core、security、data、web、install）",
      "grp.lego": "HTTP 引擎与社区乐高适配器",
      "grp.infra": "基础设施、实时通信与 AI",
      "grp.compliance": "安全合规与抗量子密码",
      "summary.count": "已启用 {n} 项能力",
      "summary.note.minimal": "极简核心模式：零可选外部依赖，可无障碍交叉编译至原生与 wasm32-wasi。",
      "summary.note.normal": "未勾选的特性模块编译体积为 0 字节，直接将上方 lin.toml 片段粘贴至项目即可。",
      "showcase.eyebrow": "真实代码 · 实测 API",
      "showcase.title": "纯 Lin 生产级开发范式",
      "showcase.sub": "每段示例均严格对应 tram v0.3 的 src/ 真实导出与可运行 examples/。",
      "tab.routing": "路由与 JSON",
      "tab.smarthttp": "SmartHttpAdapter",
      "tab.auth": "认证与策略",
      "tab.db": "数据库与迁移",
      "tab.installdocs": "/_install 与 /_docs",
      "tab.guardrails": "TRAM001–010 护栏",
      "bench.eyebrow": "实测性能基准",
      "bench.title": "极速吞吐，超低内存占用",
      "bench.sub": "测试环境：Apple M6（12 核，32 GiB RAM，macOS），LIN_MAXPROCS=8，-t 4 -c 64，3 × 2 秒中位数，零错误。",
      "bench.tab.p1": "p=1 长连接",
      "bench.tab.p16": "p=16 管线化",
      "bench.tab.rss": "内存占用 (RSS)",
      "bench.col.server": "服务端栈 / 端点",
      "bench.col.p1": "p=1 RPS",
      "bench.col.p16": "p=16 RPS",
      "bench.col.p99": "P99 延迟 (p=1)",
      "bench.col.rss": "峰值 RSS",
      "bench.chart.p1.title": "HTTP/1.1 长连接吞吐量 (p=1)",
      "bench.chart.p1.hint": "越高越好 · RPS",
      "bench.chart.p16.title": "HTTP/1.1 管线化吞吐量 (p=16)",
      "bench.chart.p16.hint": "越高越好 · RPS",
      "bench.chart.rss.title": "p=1 峰值常驻内存占用 (RSS)",
      "bench.chart.rss.hint": "越低越好 · MB",
      "bench.footnote": "透明说明：tram v0.3 SmartHttpAdapter 实测接口为 /healthz（511 B JSON + 5 项安全响应头，对比 v0.2 std.http ka=100 提升 +89.0% RPS、P99 降低 7.2×、RSS 降低 10.7×）；smart-http 与 Go net/http 参考项为极简 141 B /ping 接口。",
      "arch.eyebrow": "严格无环 DAG",
      "arch.title": "6 层清晰架构 · 零循环依赖",
      "arch.sub": "自 core 向 features 严格单向依赖。高频结构体可从 tram 根门面导入，DIP Trait 从所属子包显式导入。",
      "arch.badge": "0 循环依赖",
      "cli.eyebrow": "开发者工作流",
      "cli.title": "CLI 速查表与静态护栏",
      "cli.sub": "一个 CLI 覆盖纵向切片脚手架、滚动迁移校验、TRAM001–TRAM010 安全检查与零漂移文档生成。",
      "guard.summary": "TRAM001–TRAM010 静态护栏规则总表（10 条）",
      "guard.cmd": "tram check --strict",
      "guard.col.rule": "规则码",
      "guard.col.scope": "检查范围",
      "guard.col.desc": "强制约束说明",
      "footer.copy": "Apache-2.0 · 面向 Lin >= 0.22.0 构建",
      "footer.examples": "代码示例",
      "footer.lin": "Lin 官网",
      "footer.packages": "Lin 包索引",
      "common.copy": "复制",
      "common.copied": "已复制!",
      "toast.copied": "已复制到剪贴板!",
      "toast.copyFail": "请手动选中复制"
    }
  };

  const HERO_SNIPPETS = {
    app: {
      lang: "lin",
      code: `import tram.core as tcore
import tram.web as tweb

fun Main() {
  let app = tweb.TramApp.New(tcore.TramConfig.Default()).Unwrap()
  _ = app.RegisterRoute(tweb.RouteMeta{
    method: "GET"; path: "/api/v1/hello"
    moduleName: "greet"; handlerName: "greet.Hello"
    isPublic: true; publicReason: "public demo"
  }) { ctx, _ => .Ok(tweb.TramResponse{
    status: 200
    contentType: "application/json; charset=utf-8"
    headers: tweb.DefaultSecurityHeaders("", false)
    body: #"{"ok":true,"trace":""# + ctx.TraceId() + "\\\"}"
  }) }
  app.MarkReady()
  let cfg = tweb.SmartHttpAdapterConfig.Default()
  var srv = tweb.SmartHttpAdapter.New(app, cfg).Unwrap()
  _ = srv.Listen("0.0.0.0", 8080u16)
}`
    },
    cli: {
      lang: "sh",
      code: `# 1. Scaffold a vertical-slice tram app
$ tram new my-app --preset starter --ui html --db lindb
$ cd my-app

# 2. Generate an 8-file module + rolling SQL + 8 security tests
$ tram g module orders --fields code:string,amount:i64

# 3. Verify static guardrails, rolling migrations & zero-drift docs
$ tram check --strict
$ tram db check-rolling
$ tram docs gen --check

# 4. Run high-throughput smart-http server
$ lin run .`
    }
  };

  const LEGO_FEATURES = ["validator", "captcha", "authz", "webhook", "queue", "i18n", "report"];

  const PRESET_INCLUDES = {
    starter: ["smart-http"],
    pro: ["smart-http", ...LEGO_FEATURES, "redis", "s3", "otel", "ck", "jobs", "ws", "smtp", "ai", "mcp", "kb", "micro"],
    "gov-pqc": ["smart-http", "mlps3", "gm-tlcp", "pqc-hybrid"],
    minimal: []
  };

  const FEATURE_GROUPS = [
    {
      titleKey: "grp.lego",
      items: ["smart-http", "validator", "captcha", "authz", "webhook", "queue", "i18n", "report"]
    },
    {
      titleKey: "grp.infra",
      items: ["redis", "s3", "otel", "ck", "jobs", "ws", "smtp", "ai", "mcp", "kb", "micro"]
    },
    {
      titleKey: "grp.compliance",
      items: ["mlps3", "gm-tlcp", "pqc-hybrid"]
    }
  ];

  const CAPABILITY_LABELS = {
    en: {
      starter: ["LinDB / PG / MySQL + ORM", "HTML & Loom Views", "OpenAPI 3.1 + /_docs", "Argon2id + JWT Auth", "AuditChain"],
      minimal: ["TramApp Sans-IO Core", "RFC 9457 Errors", "PolicyEngine", "5-Layer /_install"],
      "smart-http": "smart-http HTTP/1.1",
      validator: "PRC Validator (GB 11643/32100)",
      captcha: "HMAC Captcha",
      authz: "RBAC/ABAC/ReBAC Authz",
      webhook: "Standard Webhooks 1.0",
      queue: "JobBroker Queue + DLQ",
      i18n: "Accept-Language i18n",
      report: "XLSX/PDF/HTML Report",
      redis: "Redis Store",
      s3: "S3 Object Storage",
      otel: "OpenTelemetry",
      ck: "ClickHouse",
      jobs: "Cron Jobs",
      ws: "WebSocket Hub",
      smtp: "SMTP Mailer",
      ai: "LLM Client",
      mcp: "MCP Server",
      kb: "Vector KB / RAG",
      micro: "gRPC / Nacos / Etcd",
      mlps3: "MLPS3 Three-Officer + WebAuthn",
      "gm-tlcp": "GM/T 0024 SM2 TLCP",
      "pqc-hybrid": "PQC-Hybrid TLS 1.3"
    },
    zh: {
      starter: ["LinDB / PG / MySQL + ORM", "HTML 与 Loom 视图", "OpenAPI 3.1 + /_docs", "Argon2id + JWT 认证", "AuditChain 审计链"],
      minimal: ["TramApp 无 IO 核心", "RFC 9457 错误", "默认拒绝 PolicyEngine", "5 层 /_install 向导"],
      "smart-http": "smart-http 高性能引擎",
      validator: "校验器 (手机号/身份证/信用码)",
      captcha: "无状态 HMAC 验证码",
      authz: "多租户 RBAC/ABAC/ReBAC",
      webhook: "Standard Webhooks 1.0",
      queue: "异步队列 + DLQ",
      i18n: "BCP-47 国际化协商",
      report: "XLSX/PDF/HTML 报表",
      redis: "Redis 分布式存储",
      s3: "S3 对象存储",
      otel: "OpenTelemetry 可观测性",
      ck: "ClickHouse 分析库",
      jobs: "Cron 定时任务",
      ws: "WebSocket 实时通信",
      smtp: "SMTP 邮件发送",
      ai: "LLM 大模型适配",
      mcp: "MCP 协议服务",
      kb: "向量知识库 / RAG",
      micro: "gRPC / Nacos / Etcd",
      mlps3: "等保三级三员分离 + WebAuthn",
      "gm-tlcp": "国密 GM/T 0024 SM2 TLCP",
      "pqc-hybrid": "抗量子混合 TLS 1.3"
    }
  };

  const SHOWCASE = {
    routing: {
      file: "examples/01_hello_starter.lin",
      lang: "lin",
      badge: "tram.web · Sans-IO",
      source: "src/web/http_app.lin · examples/01_hello_starter.lin",
      en: {
        title: "Explicit Routing, JSON & Middleware",
        desc: "Declare RouteMeta once to drive runtime routing, OpenAPI 3.1 schemas, /_docs debugging, tram introspect --json, and TRAM001 mutation enforcement.",
        points: [
          "Non-public POST/PUT/PATCH/DELETE routes require an explicit policyName.",
          "Public mutation routes must record a clear publicReason.",
          "DispatchRequest runs 100% Sans-IO for instant unit tests and WASM targets."
        ]
      },
      zh: {
        title: "显式路由、JSON 响应与中间件",
        desc: "一次声明 RouteMeta 即可同时驱动运行时路由、OpenAPI 3.1 文档、/_docs 调试器、tram introspect --json 与 TRAM001 写操作检查。",
        points: [
          "非公开的 POST/PUT/PATCH/DELETE 路由必须声明非空 policyName。",
          "公开写操作路由必须显式填写 publicReason 原因。",
          "DispatchRequest 保持 100% Sans-IO，单元测试毫秒级运行并兼容 WASM。"
        ]
      },
      code: `import tram.core as tcore
import tram.web as tweb

fun BuildStarterApp() -> tweb.TramApp ! tcore.TramError {
  let app = try tweb.TramApp.New(tcore.TramConfig.Default())
  try app.RegisterRoute(
    tweb.RouteMeta{
      method: "GET"
      path: "/api/v1/hello"
      moduleName: "greet"
      handlerName: "greet.Hello"
      policyName: ""
      summary: "Return a JSON greeting"
      isPublic: true
      publicReason: "public demo greeting endpoint"
    },
    (ctx, _body) => .Ok(tweb.TramResponse{
      status: 200
      contentType: "application/json; charset=utf-8"
      headers: tweb.DefaultSecurityHeaders("", false)
      body: #"{"message":"hello from tram","trace_id":""# + ctx.TraceId() + "\\"}"
    }),
  )
  app.MarkReady()
  .Ok(app)
}`
    },
    smarthttp: {
      file: "examples/02_smart_http_server.lin",
      lang: "lin",
      badge: "smart-http ^0.1.0",
      source: "src/web/smart_http_adapter.lin · src/web/smart_http_handler.lin",
      en: {
        title: "SmartHttpAdapter High-Throughput Server",
        desc: "Run TramApp directly on smart-http with unlimited keep-alive (maxKeepAliveRequests = 0), zero-delay p=1 flush, pooled RequestCtx isolation, and TLS 1.3 / SM2 TLCP hooks.",
        points: [
          "Fast-path /healthz & /readyz bypass skips UUIDv7, proxy CIDR, and auth allocations.",
          "WithTlsHook / WithTlcpHook validate cert & key material fail-closed before listening.",
          "StdHttpAdapter remains available with ka=0 as a std.http fallback."
        ]
      },
      zh: {
        title: "SmartHttpAdapter 高吞吐服务器",
        desc: "直接将 TramApp 运行在 smart-http 引擎之上，默认无限长连接（maxKeepAliveRequests = 0）、p=1 零延迟刷写、RequestCtx 池化零泄漏隔离，并支持 TLS 1.3 与国密 SM2 TLCP 钩子。",
        points: [
          "/healthz 与 /readyz 探针旁路跳过 UUIDv7、CIDR 代理校验与鉴权分配。",
          "WithTlsHook / WithTlcpHook 在监听端口前 fail-closed 校验证书与私钥。",
          "StdHttpAdapter 仍作为 std.http 回退适配器保留（同样默认 ka=0）。"
        ]
      },
      code: `import tram.core as tcore
import tram.web as tweb

fun StartSmartServer(app: tweb.TramApp) -> Unit ! tcore.TramError {
  var cfg = tweb.SmartHttpAdapterConfig.Default()
  // Default: maxKeepAliveRequests = 0 (unlimited), noDelay = true
  var adapter = try tweb.SmartHttpAdapter.New(app, cfg)

  if let .Err(e) = adapter.Listen("127.0.0.1", 8080u16) {
    return .Err(tcore.TramError.Internal("LISTEN_FAILED", e.ToString()))
  }
  Println("SmartHttpAdapter listening on :" + adapter.BoundPort().ToString())
  adapter.Shutdown()
  .Ok(.())
}`
    },
    auth: {
      file: "examples/03_crud_auth_policy.lin",
      lang: "lin",
      badge: "tram.security · Zero Sticky Sessions",
      source: "src/security/auth.lin · src/security/policy.lin · src/security/audit.lin",
      en: {
        title: "Dual-Track Auth, PolicyEngine & AuditChain",
        desc: "Authenticate browsers (Cookie + CSRF) and APIs/mobile clients (Bearer + Refresh rotation) side by side, enforce default-deny RBAC/MLPS3 Three-Officer separation, and seal actions into AuditChain.",
        points: [
          "StatelessTokenCodec verifies Ed25519/AES-GCM tokens locally with ~721 ns cached hot path.",
          "PolicyEngine enforces strict mutual exclusion among sysadmin, secadmin, and auditor.",
          "AuditChain links every event via BLAKE3/SHA-256 hash chain with VerifyRange proofs."
        ]
      },
      zh: {
        title: "双轨无状态认证、策略引擎与审计链",
        desc: "同时支持浏览器（Cookie + CSRF）与 API/移动端（Bearer + 刷新轮换），通过默认拒绝 PolicyEngine 落实等保三级三员分离，并将关键操作写入防篡改 AuditChain。",
        points: [
          "StatelessTokenCodec 本地校验 Ed25519/AES-GCM 令牌，缓存热路径约 721 ns。",
          "PolicyEngine 严格强制 sysadmin / secadmin / auditor 三员角色互斥。",
          "AuditChain 基于 BLAKE3/SHA-256 哈希链串联日志并支持 VerifyRange 完整性校验。"
        ]
      },
      code: `import std.time
import tram.core as tcore
import tram.security as tsec

let profile = try tsec.StandardProfile.New("kid-1", aesKey32, edSeed32)
let codec = try tsec.StatelessTokenCodec.New(
  profile, "kid-1", "tram-app", 900, 604800,
)
let policy = tsec.PolicyEngine.New(true)
policy.Grant("editor", "items", "create", false)

let auth = try tsec.AuthenticateDualTrack(
  codec, "POST", reqHeaders, "tram_session", "tram_csrf",
)
try policy.Authorize(ctx, "items", "create")

let audit = tsec.AuditChain.New(profile, "kid-1")
_ = audit.Append(tsec.AuditEvent{
  action: "items.create"; resource: "items"; outcome: "allow"
  actorId: auth.principal.subjectId; tenantId: auth.principal.tenantId
  timestampMs: time.SystemTime.Now().UnixMillis()
})`
    },
    db: {
      file: "src/data/outbox.lin",
      lang: "lin",
      badge: "tram.data · @Embed Migrations",
      source: "src/core/model.lin · src/data/outbox.lin · cmd/tram/checks.lin",
      en: {
        title: "Multi-Tenant RecordMeta, Rolling SQL & Outbox",
        desc: "Standardize tenant, audit, and soft-delete columns across LinDB, PostgreSQL, MySQL, and SQLite. Ship zero-downtime paired migrations and transactional outbox event delivery.",
        points: [
          "UniqueActiveIndexSql builds partial/filtered indexes safe for soft-deleted rows.",
          "tram db check-rolling blocks destructive DDL across paired NNNN_name.{up,down}.sql.",
          "TransactionalOutbox provides lease polling, backoff retries, and _tram_outbox_dlq."
        ]
      },
      zh: {
        title: "多租户 RecordMeta、滚动迁移与事务 Outbox",
        desc: "在 LinDB、PostgreSQL、MySQL 与 SQLite 间统一租户、审计与软删除字段；结合成对 @Embed 滚动迁移与事务 Outbox 实现零停机演进与可靠异步投递。",
        points: [
          "UniqueActiveIndexSql 生成兼容软删除语义的唯一索引 SQL。",
          "tram db check-rolling 校验成对 NNNN_name.{up,down}.sql 的滚动升级安全性。",
          "TransactionalOutbox 内置租约拉取、指数退避重试与 _tram_outbox_dlq 死信表。"
        ]
      },
      code: `import migrate
import tram.core as tcore
import tram.data as tdata

// Consistent multi-tenant & soft-delete base columns
let baseSql = tcore.BaseColumnsSql(migrate.SqlDialect.Postgres)
let idxSql = try tcore.UniqueActiveIndexSql("orders", "order_no")
let meta = tcore.NewRecordMeta(tenantId, actorId, nowMs)

// Atomic outbox table + dead-letter queue DDL
let outboxDdl = tdata.OutboxTableDdl()
let dlqDdl = tdata.OutboxDlqTableDdl()
let job = tdata.JobEnvelope{
  topic: "orders.created"
  tenantId: meta.tenantId
  payloadJson: #"{"order_no":"ORD-1001"}"#
  idempotencyKey: "ord-1001"
}`
    },
    installdocs: {
      file: "install_and_docs.lin",
      lang: "lin",
      badge: "tram.install + tram.web · Zero CDN",
      source: "src/install/install_wizard.lin · src/web/api_docs.lin · src/web/sdk_gen.lin",
      en: {
        title: "5-Layer /_install Wizard, /_docs & TS SDK",
        desc: "Provide a hardened 5-step browser/JSON installer that permanently fuses to 404 after completion, plus a zero-CDN OpenAPI 3.1 /_docs UI and zero-dependency TypeScript SDK generator.",
        points: [
          "CSPRNG Bootstrap Token (constant-time verify + 5-fail lockout) & HMAC-signed install.lock.",
          "Per-response CSPRNG CSP nonce protects inline scripts/styles on both /_install and /_docs.",
          "GenerateTsTypes & GenerateAdapter target fetch, uni, and taro with zero runtime deps."
        ]
      },
      zh: {
        title: "5 层加固 /_install 向导、/_docs 与 TS SDK",
        desc: "内置浏览器与 Sans-IO JSON 五步安装向导（完成后永久 404 熔断），以及零外部 CDN 的交互式 OpenAPI 3.1 /_docs 调试页与零依赖 TypeScript SDK 生成器。",
        points: [
          "CSPRNG 一次性 Bootstrap Token（常数时间校验 + 5 次失败锁定）与 HMAC 签名 install.lock。",
          "/_install 与 /_docs 均使用逐响应 CSPRNG CSP nonce 严格隔离内联脚本与样式。",
          "GenerateTsTypes / GenerateAdapter 一键生成面向 fetch、uni、taro 的零依赖 TS 客户端。"
        ]
      },
      code: `import tram.install as tinst
import tram.web as tweb

// 1. Mount 5-layer hardened /_install setup wizard
let wizard = try tinst.InstallWizard.New(
  tinst.InstallWizardConfig{ appName: "acme-portal"; lockSigningKey: signingKey },
  tinst.MemoryInstallLockStore.New(),
  dbAdapter,
)
app.MountInstallWizard(wizard)

// 2. Register OpenAPI 3.1 schema for /_docs & generate zero-dep TS SDK
try app.RegisterSchema(tweb.ApiSchemaSpec{
  name: "CreateItemReq"
  description: "Request body for creating a tenant-scoped item."
  fields: [tweb.SchemaFieldSpec{ name: "title"; fieldType: "string"; required: true }]
})
let openApiJson = try app.OpenApiJson()
let fetchAdapterTs = tweb.GenerateAdapter(tweb.SdkAdapterKind.Fetch)`
    },
    guardrails: {
      file: "tram-check.sh",
      lang: "sh",
      badge: "TRAM001–TRAM010 · CI Enforced",
      source: "cmd/tram/checks.lin · cmd/tram/docs_gen.lin",
      en: {
        title: "TRAM001–TRAM010 Static Guardrails",
        desc: "Prevent AI-assisted drift and security regressions before code ever merges. tram check --strict enforces route policies, parameterized SQL, layering boundaries, and 8 security tests per module.",
        points: [
          "TRAM001–TRAM005 block unguarded mutations, dynamic SQL concat, tenant leaks, N+1 loops, and skipped security tests.",
          "TRAM006–TRAM010 enforce external tram.toml, clean handler/service/repo layering, and 7+1 vertical-slice whitelists.",
          "Combine with tram compliance check --profile mlps3 --format sarif in CI."
        ]
      },
      zh: {
        title: "TRAM001–TRAM010 静态护栏体系",
        desc: "在代码合入前拦截 AI 编码漂移与安全回归。tram check --strict 静态检查路由鉴权策略、参数化 SQL、层级边界以及每个模块必备的 8 项安全测试。",
        points: [
          "TRAM001–TRAM005 拦截无策略写路由、动态 SQL 拼接、租户越权、N+1 循环查询与跳过安全测试。",
          "TRAM006–TRAM010 强制外置 tram.toml、严格 handler/service/repo 分层与 7+1 纵向切片目录白名单。",
          "可在 CI 中配合 tram compliance check --profile mlps3 --format sarif 自动化阻断。"
        ]
      },
      code: `# Enforce all 10 TRAM001-TRAM010 guardrails on server or WASM targets
$ tram check --strict --target server .

# Verify @Embed paired rolling SQL migrations (NNNN_name.{up,down}.sql)
$ tram db check-rolling .

# Ensure generated internal architecture & API docs have zero drift
$ tram docs gen --check .

# Run MLPS3 8-domain compliance audit with SARIF output for CI
$ tram compliance check --profile mlps3 --format sarif .`
    }
  };

  const BENCH_DATA = [
    {
      key: "smart",
      nameEn: "smart-http",
      subEn: "/ping · 141 B ref",
      nameZh: "smart-http",
      subZh: "/ping · 141 B 参考",
      p1: 166188,
      p16: 276004,
      p99: "0.76 ms",
      rssVal: 21.0,
      rssLabel: "21.0 MB",
      cls: "smart"
    },
    {
      key: "tram3",
      nameEn: "tram v0.3 SmartHttpAdapter",
      subEn: "/healthz · 511 B JSON + 5 headers",
      nameZh: "tram v0.3 SmartHttpAdapter",
      subZh: "/healthz · 511 B JSON + 5 安全头",
      p1: 159176,
      p16: 264269,
      p99: "1.04 ms",
      rssVal: 23.0,
      rssLabel: "23.0 MB",
      cls: "tram",
      highlight: true
    },
    {
      key: "go",
      nameEn: "Go net/http",
      subEn: "/ping · ref",
      nameZh: "Go net/http",
      subZh: "/ping · 参考",
      p1: 153737,
      p16: 374510,
      p99: "—",
      rssVal: null,
      rssLabel: "—",
      cls: "go"
    },
    {
      key: "tram2",
      nameEn: "tram v0.2 std.http (ka=100)",
      subEn: "/healthz · legacy baseline",
      nameZh: "tram v0.2 std.http (ka=100)",
      subZh: "/healthz · 旧版基线",
      p1: 84227,
      p16: 99854,
      p99: "7.54 ms",
      rssVal: 245.5,
      rssLabel: "245.5 MB",
      cls: "old"
    }
  ];

  const BENCH_DELTAS = {
    en: {
      p1: [
        { val: "+89.0%", title: "p=1 Keep-Alive Gain", desc: "159,176 vs 84,227 RPS (v0.3 vs v0.2)", cls: "" },
        { val: "7.2×", title: "Lower P99 Tail Latency", desc: "1.04 ms vs 7.54 ms under -c 64 load", cls: "indigo" },
        { val: "10.7×", title: "Lower Memory RSS", desc: "23.0 MB vs 245.5 MB at peak p=1", cls: "ok" }
      ],
      p16: [
        { val: "2.65×", title: "p=16 Pipelined Gain", desc: "264,269 vs 99,854 RPS (v0.3 vs v0.2)", cls: "" },
        { val: "9.9×", title: "Lower Pipelined P99", desc: "7.46 ms vs 74.09 ms P99 latency", cls: "indigo" },
        { val: "0", title: "Socket Errors", desc: "Zero errors across 3 × 2 s runs", cls: "ok" }
      ],
      rss: [
        { val: "23.0 MB", title: "tram v0.3 Peak RSS", desc: "Full framework + 5 security headers", cls: "ok" },
        { val: "10.7×", title: "Memory Reduction", desc: "Down from 245.5 MB in tram v0.2", cls: "" },
        { val: "98 B", title: "SmartHttp Fast-Path", desc: "2 allocs/op with RequestCtxPool reuse", cls: "indigo" }
      ]
    },
    zh: {
      p1: [
        { val: "+89.0%", title: "p=1 长连接吞吐提升", desc: "159,176 对比 84,227 RPS（v0.3 vs v0.2）", cls: "" },
        { val: "7.2×", title: "P99 尾延迟降低", desc: "-c 64 并发下由 7.54 ms 降至 1.04 ms", cls: "indigo" },
        { val: "10.7×", title: "峰值内存降低", desc: "p=1 峰值 RSS 由 245.5 MB 降至 23.0 MB", cls: "ok" }
      ],
      p16: [
        { val: "2.65×", title: "p=16 管线吞吐倍增", desc: "264,269 对比 99,854 RPS（v0.3 vs v0.2）", cls: "" },
        { val: "9.9×", title: "管线化 P99 显著下降", desc: "P99 延迟由 74.09 ms 降至 7.46 ms", cls: "indigo" },
        { val: "0", title: "连接与请求错误", desc: "3 × 2 秒高压压测全程零错误", cls: "ok" }
      ],
      rss: [
        { val: "23.0 MB", title: "tram v0.3 峰值 RSS", desc: "完整框架路由 + 5 项安全响应头", cls: "ok" },
        { val: "10.7×", title: "常驻内存大幅瘦身", desc: "相比 tram v0.2 的 245.5 MB 降低 90.6%", cls: "" },
        { val: "98 B", title: "探针快路径分配", desc: "RequestCtxPool 复用，仅 2 次分配/请求", cls: "indigo" }
      ]
    }
  };

  const ARCH_LAYERS = [
    {
      idx: "L1",
      name: "tram.core",
      color: "#0284c7",
      en: "TramConfig, TramRequestContext, RFC 9457 TramError, TramLogger, RecordMeta, sync_lock & DIP traits.",
      zh: "TramConfig、请求上下文、RFC 9457 错误、结构化日志、多租户 RecordMeta 与扩展 DIP Trait。"
    },
    {
      idx: "L2",
      name: "tram.security",
      color: "#4f46e5",
      en: "Dual-track Auth (Argon2id/JWT/TicketStore), PolicyEngine (Three-Officer), StandardProfile & AuditChain.",
      zh: "双轨认证（Argon2id/JWT/TicketStore）、默认拒绝策略（三员分离）、密码学与 AuditChain 审计链。"
    },
    {
      idx: "L3",
      name: "tram.data",
      color: "#0d9488",
      en: "DB bridge, TransactionalOutbox + DLQ, W-TinyLFU cache / idempotency / rate-limit stores & magic-mime uploads.",
      zh: "数据库桥接、事务 Outbox 与死信队列、缓存/幂等/限流状态存储与 magic-mime 上传安检。"
    },
    {
      idx: "L4",
      name: "tram.web",
      color: "#059669",
      en: "TramApp router, SmartHttpAdapter, StdHttpAdapter (ka=0), OpenAPI 3.1, zero-CDN /_docs, TS SDK & views.",
      zh: "TramApp 路由容器、SmartHttp/StdHttp 适配器、OpenAPI 3.1、零 CDN /_docs、TS SDK 与视图层。"
    },
    {
      idx: "L5",
      name: "tram.install",
      color: "#d97706",
      en: "5-layer hardened /_install setup wizard with CSPRNG token & HMAC-signed external install.lock stores.",
      zh: "5 层纵深加固 /_install 安装向导，含一次性 CSPRNG 令牌与 HMAC 签名外置 install.lock 存储。"
    },
    {
      idx: "L6",
      name: "tram.features",
      color: "#7c3aed",
      en: "22 opt-in feat_*.lin adapters (lego, pro, gov-pqc, micro) — compiles to 0 bytes when disabled.",
      zh: "22 个按需特性适配器（lego / pro / gov-pqc / micro），关闭时零字节编译。"
    }
  ];

  const CLI_COMMANDS = [
    {
      cmd: "tram new my-app --preset starter --ui html --db lindb",
      en: { title: "Scaffold Application", desc: "Create a vertical-slice project with chosen preset (starter|pro|gov-pqc), UI mode (html|api|spa), and DB driver." },
      zh: { title: "创建新应用脚手架", desc: "生成纵向切片工程，自由组合预设（starter|pro|gov-pqc）、三态前端（html|api|spa）与数据库驱动。" }
    },
    {
      cmd: "tram g module orders --fields code:string,amount:i64",
      en: { title: "Generate Vertical Slice", desc: "Emit an 8-file module (model, schema, repo, service, handler, policy), paired rolling SQL migration, and 8 security tests." },
      zh: { title: "生成纵向业务切片", desc: "一键生成 8 文件模块骨架、成对滚动 SQL 迁移文件及 8 项必备安全回归测试。" }
    },
    {
      cmd: "tram check --strict --target server .",
      en: { title: "Run TRAM001–010 Guardrails", desc: "Enforce route policies, parameterized SQL, layer boundaries, and WASM/server sandbox invariants." },
      zh: { title: "执行 TRAM001–010 静态护栏", desc: "严格检查写操作策略、参数化 SQL、层级边界与服务端/WASM 沙箱约束。" }
    },
    {
      cmd: "tram docs gen --out docs/generated --check",
      en: { title: "Generate Zero-Drift Docs", desc: "Emit and CI-verify ARCHITECTURE.md, API_REFERENCE.md, DB_DICTIONARY.md, and SECURITY_AND_AUDIT.md." },
      zh: { title: "生成零漂移内部文档", desc: "确定性生成并校验架构图、API 手册、数据库字典与安全审计说明 4 份文档。" }
    },
    {
      cmd: "tram db check-rolling && tram db migrate",
      en: { title: "Rolling DB Migrations", desc: "Verify backward-compatible paired NNNN_name.{up,down}.sql scripts and apply @Embed migrations." },
      zh: { title: "滚动数据库迁移", desc: "校验成对 NNNN_name.{up,down}.sql 的滚动发布安全性并执行 @Embed 迁移。" }
    },
    {
      cmd: "tram sdk gen --lang ts --adapter fetch",
      en: { title: "TypeScript SDK Generator", desc: "Generate zero-dependency typed TypeScript clients targeting fetch, uni-app, or Taro runtimes." },
      zh: { title: "生成 TypeScript SDK", desc: "生成零依赖强类型 TypeScript 客户端，原生适配 fetch、uni-app 与 Taro。" }
    }
  ];

  const GUARDRAILS = [
    ["TRAM001", "RouteMeta / runtime", { en: "Mutation routes (POST/PUT/PATCH/DELETE) must declare policyName, or isPublic: true with publicReason.", zh: "写操作路由（POST/PUT/PATCH/DELETE）必须声明 policyName，或显式设置 isPublic: true 与 publicReason。" }],
    ["TRAM002", "app/ & db/", { en: "Dynamic SQL string concatenation or interpolation in Query/Exec is forbidden; use parameterized sql_builder.", zh: "禁止在 Query/Exec 中动态拼接或插值 SQL 字符串，必须使用参数化 sql_builder。" }],
    ["TRAM003", "app/modules/", { en: "Cross-module boundary isolation and strict multi-tenant scoping checks.", zh: "跨模块边界隔离与严格多租户作用域校验。" }],
    ["TRAM004", "app/", { en: "Detects potential N+1 database queries executed inside loops.", zh: "静态检测循环内潜在的 N+1 数据库查询。" }],
    ["TRAM005", "*_test.lin", { en: "Requires all 8 mandatory security regression tests per module without @Suppress.", zh: "每个模块必须包含全部 8 项安全回归测试，禁止使用 @Suppress 跳过。" }],
    ["TRAM006", "lin.toml & app/", { en: "Runtime tram.toml must stay external (never @Embed); forbids hardcoded default credentials.", zh: "运行时 tram.toml 必须外置（禁止 @Embed）；禁止硬编码默认口令。" }],
    ["TRAM007", "app/modules/", { en: "handler.lin must not import db or call *Repo directly; use TramLogger instead of Print/Println.", zh: "handler.lin 禁止导入 db 或直接调用 *Repo；模块内应统一使用 TramLogger。" }],
    ["TRAM008", "Structure", { en: "Strict 7+1 file whitelist per module, paired NNNN_name.{up,down}.sql migrations, no catch-all dirs.", zh: "模块目录严格 7+1 文件白名单、成对迁移命名，禁止 utils/common/helpers 等杂项目录。" }],
    ["TRAM009", "Domain purity", { en: "Pure model.lin/schema.lin, no cross-module *Repo in service.lin, no raw models returned by handler.lin.", zh: "保持 model/schema 纯净，禁止 service 跨模块访问 *Repo，禁止 handler 直接返回模型实体。" }],
    ["TRAM010", "Conventions", { en: "Lowercase snake_case modules, naming suffixes (*Service/*Repo/*Req|Resp|Dto), file & handler line ceilings.", zh: "小写 snake_case 模块目录、命名后缀规范（*Service/*Repo/*Req|Resp|Dto）与文件/函数行数上限。" }]
  ];

  const LIN_KW = new Set([
    "import", "as", "pub", "fun", "let", "var", "try", "match",
    "if", "else", "for", "in", "break", "continue", "return", "defer",
    "const", "struct", "enum", "trait", "type", "true", "false"
  ]);

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightLin(src) {
    const re = /(\/\/[^\n]*|#"[\s\S]*?"#|"(?:\\.|[^"\\])*"|@[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?(?:u8|u16|u32|u64|i8|i16|i32|i64|f32|f64)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("//")) {
        out += `<span class="tok-cm">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith('"') || tok.startsWith('#"')) {
        out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith("@")) {
        out += `<span class="tok-attr">${escapeHtml(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
      } else if (LIN_KW.has(tok)) {
        out += `<span class="tok-kw">${tok}</span>`;
      } else if (/^[A-Z]/.test(tok)) {
        out += `<span class="tok-ty">${tok}</span>`;
      } else {
        out += escapeHtml(tok);
      }
      last = re.lastIndex;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function highlightToml(src) {
    return src.split("\n").map((line) => {
      if (/^\s*#/.test(line)) return `<span class="tok-cm">${escapeHtml(line)}</span>`;
      if (/^\s*\[[^\]]+\]\s*$/.test(line)) return `<span class="tok-sec">${escapeHtml(line)}</span>`;
      const re = /("(?:\\.|[^"\\])*"|\b[a-zA-Z_][a-zA-Z0-9_-]*(?=\s*=))/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        if (m.index > last) out += escapeHtml(line.slice(last, m.index));
        const tok = m[0];
        if (tok.startsWith('"')) out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
        else out += `<span class="tok-key">${escapeHtml(tok)}</span>`;
        last = re.lastIndex;
      }
      if (last < line.length) out += escapeHtml(line.slice(last));
      return out;
    }).join("\n");
  }

  function highlightSh(src) {
    return src.split("\n").map((line) => {
      if (/^\s*#/.test(line)) return `<span class="tok-cm">${escapeHtml(line)}</span>`;
      const re = /(^\$\s|\B--?[a-zA-Z0-9_-]+|"(?:\\.|[^"\\])*"|\b(?:tram|lin|cd)\b)/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        if (m.index > last) out += escapeHtml(line.slice(last, m.index));
        const tok = m[0];
        if (tok.startsWith("$")) out += `<span class="tok-prompt">${escapeHtml(tok)}</span>`;
        else if (tok.startsWith("-")) out += `<span class="tok-flag">${escapeHtml(tok)}</span>`;
        else if (tok.startsWith('"')) out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
        else out += `<span class="tok-cmd">${escapeHtml(tok)}</span>`;
        last = re.lastIndex;
      }
      if (last < line.length) out += escapeHtml(line.slice(last));
      return out;
    }).join("\n");
  }

  function highlightCode(src, kind) {
    if (kind === "toml") return highlightToml(src);
    if (kind === "sh") return highlightSh(src);
    return highlightLin(src);
  }

  const params = new URLSearchParams(location.search);
  const qLang = params.get("lang");
  const browserZh = typeof navigator !== "undefined" && /^zh\b/i.test(navigator.language || (navigator.languages && navigator.languages[0]) || "");
  let lang = browserZh ? "zh" : "en";
  try {
    const savedLang = localStorage.getItem("tram-doc-lang");
    if (savedLang === "zh" || savedLang === "en") lang = savedLang;
  } catch {}
  if (qLang === "zh" || qLang === "en") lang = qLang;

  let heroTab = "app";
  let preset = "starter";
  let extraFeatures = new Set();
  let activeShowcase = "routing";
  let activeBench = "p1";
  let toastTimer = null;

  const toastEl = document.getElementById("toast");

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function showToast(key) {
    toastEl.textContent = t(key);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1700);
  }

  const copyTimers = new WeakMap();
  function copyText(text, btn) {
    const clean = text.replace(/^\$\s/gm, "").trim();
    const onSuccess = () => {
      showToast("toast.copied");
      if (!btn) return;
      clearTimeout(copyTimers.get(btn));
      btn.classList.add("copied");
      const label = btn.querySelector("span[data-i18n], .copy-label");
      if (label) label.textContent = t("common.copied");
      copyTimers.set(btn, setTimeout(() => {
        btn.classList.remove("copied");
        if (label) label.textContent = t("common.copy");
      }, 1500));
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(onSuccess).catch(() => fallbackCopy(clean, onSuccess));
    } else {
      fallbackCopy(clean, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) onSuccess();
      else showToast("toast.copyFail");
    } catch {
      showToast("toast.copyFail");
    }
  }

  function renderHeroCode() {
    const item = HERO_SNIPPETS[heroTab];
    const codeEl = document.querySelector("#heroCode code");
    codeEl.innerHTML = highlightCode(item.code, item.lang);
    document.getElementById("heroFootTag").textContent = t(`hero.foot.${heroTab}.tag`);
    document.getElementById("heroFootHint").textContent = t(`hero.foot.${heroTab}.hint`);
    document.getElementById("heroCopyBtn").dataset.copyRaw = item.code;
  }

  function effectiveFeatures() {
    const inc = new Set(PRESET_INCLUDES[preset]);
    const list = [];
    if (preset !== "minimal") list.push(preset);
    const extras = Array.from(extraFeatures).filter((f) => !inc.has(f));
    const allLegoSelected = preset !== "pro" && LEGO_FEATURES.every((f) => extras.includes(f));
    if (allLegoSelected) {
      list.push("lego");
      extras.filter((f) => !LEGO_FEATURES.includes(f)).forEach((f) => list.push(f));
    } else {
      extras.forEach((f) => list.push(f));
    }
    return list;
  }

  function renderBuilder() {
    const inc = new Set(PRESET_INCLUDES[preset]);
    const host = document.getElementById("featureChipGroups");
    host.innerHTML = "";

    FEATURE_GROUPS.forEach((grp) => {
      const wrap = document.createElement("div");
      wrap.className = "chip-group";
      const title = document.createElement("div");
      title.className = "chip-group-title";
      title.textContent = t(grp.titleKey);
      const row = document.createElement("div");
      row.className = "chip-row";

      grp.items.forEach((feat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isInc = inc.has(feat);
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
        row.appendChild(btn);
      });

      wrap.appendChild(title);
      wrap.appendChild(row);
      host.appendChild(wrap);
    });

    const toggleLegoBtn = document.getElementById("toggleLegoBtn");
    const legoAllOn = LEGO_FEATURES.every((f) => inc.has(f) || extraFeatures.has(f));
    toggleLegoBtn.textContent = legoAllOn && preset !== "pro" ? t("builder.removeLego") : t("builder.addLego");
    toggleLegoBtn.disabled = preset === "pro";
    toggleLegoBtn.style.opacity = preset === "pro" ? "0.5" : "1";

    const feats = effectiveFeatures();
    const featAttr = feats.length > 0
      ? `features = [${feats.map((f) => `"${f}"`).join(", ")}]`
      : `features = []`;
    const toml = `[dependencies]\ntram = { pkg = "lin-community/tram", version = "0.3.0", ${featAttr} }`;
    document.querySelector("#tomlOutput code").innerHTML = highlightCode(toml, "toml");
    document.getElementById("copyTomlBtn").dataset.copyRaw = toml;

    const flag = feats.length > 0 ? `--features ${feats.join(",")}` : `--features ""`;
    const cmds = `$ lin check --deny-warnings ${flag} .\n$ lin run ${flag} .`;
    document.querySelector("#checkCmdOutput code").innerHTML = highlightCode(cmds, "sh");
    document.getElementById("copyCmdBtn").dataset.copyRaw = cmds;

    const labels = CAPABILITY_LABELS[lang];
    const caps = [];
    if (preset === "minimal") {
      caps.push(...labels.minimal);
    } else {
      caps.push(...labels.starter);
    }
    const allEnabled = new Set([...PRESET_INCLUDES[preset], ...extraFeatures]);
    for (const f of allEnabled) {
      if (labels[f]) caps.push(labels[f]);
    }
    document.getElementById("summaryCount").textContent = t("summary.count").replace("{n}", String(caps.length));
    const pillsHost = document.getElementById("summaryPills");
    pillsHost.innerHTML = caps.map((c) => `<span class="cap-pill">${escapeHtml(c)}</span>`).join("");
    document.getElementById("summaryNote").textContent =
      feats.length === 0 ? t("summary.note.minimal") : t("summary.note.normal");
  }

  function renderShowcase() {
    const item = SHOWCASE[activeShowcase];
    const copy = item[lang];
    document.getElementById("showcaseBadge").textContent = item.badge;
    document.getElementById("showcaseHeading").textContent = copy.title;
    document.getElementById("showcaseDesc").textContent = copy.desc;
    document.getElementById("showcaseSource").textContent = item.source;
    document.getElementById("showcaseFile").textContent = item.file;
    document.querySelector("#showcaseCode code").innerHTML = highlightCode(item.code, item.lang);
    document.getElementById("showcaseCopyBtn").dataset.copyRaw = item.code;

    const ul = document.getElementById("showcasePoints");
    ul.innerHTML = copy.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("");
  }

  function renderBenchmarks() {
    document.getElementById("benchChartTitle").textContent = t(`bench.chart.${activeBench}.title`);
    document.getElementById("benchChartHint").textContent = t(`bench.chart.${activeBench}.hint`);

    const barsHost = document.getElementById("benchBars");
    let items = [];
    if (activeBench === "rss") {
      items = BENCH_DATA.filter((d) => d.rssVal !== null).sort((a, b) => a.rssVal - b.rssVal);
    } else {
      items = [...BENCH_DATA].sort((a, b) => b[activeBench] - a[activeBench]);
    }
    const maxVal = activeBench === "rss"
      ? Math.max(...items.map((d) => d.rssVal))
      : Math.max(...items.map((d) => d[activeBench]));

    barsHost.innerHTML = "";
    items.forEach((d) => {
      const val = activeBench === "rss" ? d.rssVal : d[activeBench];
      const pct = Math.max(7, Math.round((val / maxVal) * 100));
      const label = lang === "zh" ? d.nameZh : d.nameEn;
      const sub = lang === "zh" ? d.subZh : d.subEn;
      const formatted = activeBench === "rss"
        ? `${d.rssVal.toFixed(1)} MB`
        : `${val.toLocaleString("en-US")} RPS`;

      const row = document.createElement("div");
      row.className = "bar-row";
      row.innerHTML = `
        <div class="bar-meta">
          <span class="bar-name">${escapeHtml(label)}<span class="bar-sub">${escapeHtml(sub)}</span></span>
          <span class="bar-val">${escapeHtml(formatted)}</span>
        </div>
        <div class="bar-track"><div class="bar-fill ${d.cls}" style="width:${pct}%"></div></div>
      `;
      barsHost.appendChild(row);
    });

    const hlHost = document.getElementById("benchHighlights");
    hlHost.innerHTML = BENCH_DELTAS[lang][activeBench].map((card) => `
      <div class="delta-card ${card.cls}">
        <div class="delta-val">${escapeHtml(card.val)}</div>
        <div class="delta-title">${escapeHtml(card.title)}</div>
        <div class="delta-desc">${escapeHtml(card.desc)}</div>
      </div>
    `).join("");

    const tbody = document.getElementById("benchRows");
    tbody.innerHTML = BENCH_DATA.map((d) => {
      const name = lang === "zh" ? d.nameZh : d.nameEn;
      const sub = lang === "zh" ? d.subZh : d.subEn;
      return `
        <tr class="${d.highlight ? "row-highlight" : ""}">
          <td>${escapeHtml(name)} <span style="color:var(--muted);font-size:12.5px">(${escapeHtml(sub)})</span></td>
          <td class="num">${d.p1.toLocaleString("en-US")}</td>
          <td class="num">${d.p16.toLocaleString("en-US")}</td>
          <td class="num">${escapeHtml(d.p99)}</td>
          <td class="num">${escapeHtml(d.rssLabel)}</td>
        </tr>
      `;
    }).join("");
  }

  function renderArchitecture() {
    const host = document.getElementById("archStrip");
    host.innerHTML = ARCH_LAYERS.map((l) => `
      <article class="arch-card" style="--layer-color:${l.color}">
        <div class="arch-idx">${l.idx}</div>
        <h3>${l.name}</h3>
        <p>${escapeHtml(l[lang])}</p>
      </article>
    `).join("");
  }

  function renderCli() {
    const host = document.getElementById("cliGrid");
    host.innerHTML = "";
    CLI_COMMANDS.forEach((item) => {
      const copy = item[lang];
      const card = document.createElement("article");
      card.className = "cli-card";
      card.innerHTML = `
        <div class="cli-top">
          <span class="cli-title">${escapeHtml(copy.title)}</span>
          <button type="button" class="cli-copy">
            <svg class="icon icon-copy" aria-hidden="true"><use href="#i-copy"></use></svg>
            <svg class="icon icon-tick" aria-hidden="true"><use href="#i-tick"></use></svg>
            <span class="copy-label">${escapeHtml(t("common.copy"))}</span>
          </button>
        </div>
        <div class="cli-cmd">${highlightSh("$ " + item.cmd)}</div>
        <p class="cli-desc">${escapeHtml(copy.desc)}</p>
      `;
      card.querySelector(".cli-copy").addEventListener("click", (e) => {
        copyText(item.cmd, e.currentTarget);
      });
      host.appendChild(card);
    });
  }

  function renderGuardrails() {
    const tbody = document.getElementById("guardRows");
    tbody.innerHTML = GUARDRAILS.map(([rule, scope, desc]) => `
      <tr>
        <td><span class="rule-tag">${rule}</span></td>
        <td class="mono">${escapeHtml(scope)}</td>
        <td>${escapeHtml(desc[lang])}</td>
      </tr>
    `).join("");
  }

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("meta.title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = t("meta.desc");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    const langLabel = document.getElementById("langLabel");
    if (langLabel) langLabel.textContent = lang === "zh" ? "EN" : "中文";

    renderHeroCode();
    renderBuilder();
    renderShowcase();
    renderBenchmarks();
    renderArchitecture();
    renderCli();
    renderGuardrails();
  }

  // Event listeners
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

  document.querySelectorAll(".win-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      heroTab = btn.getAttribute("data-hero-tab");
      document.querySelectorAll(".win-tab").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderHeroCode();
    });
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn));
  });
  ["heroCopyBtn", "copyTomlBtn", "copyCmdBtn", "showcaseCopyBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => copyText(el.dataset.copyRaw || "", el));
  });

  document.querySelectorAll("#presetButtons .preset-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      preset = btn.getAttribute("data-preset");
      if (preset === "minimal") extraFeatures = new Set();
      document.querySelectorAll("#presetButtons .preset-card").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-checked", String(on));
      });
      renderBuilder();
    });
  });

  document.getElementById("toggleLegoBtn").addEventListener("click", () => {
    if (preset === "pro") return;
    const allOn = LEGO_FEATURES.every((f) => extraFeatures.has(f));
    LEGO_FEATURES.forEach((f) => {
      if (allOn) extraFeatures.delete(f);
      else extraFeatures.add(f);
    });
    renderBuilder();
  });

  document.getElementById("resetBuilderBtn").addEventListener("click", () => {
    preset = "starter";
    extraFeatures = new Set();
    document.querySelectorAll("#presetButtons .preset-card").forEach((b) => {
      const on = b.getAttribute("data-preset") === "starter";
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", String(on));
    });
    renderBuilder();
  });

  document.querySelectorAll("#showcaseTabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeShowcase = btn.getAttribute("data-tab");
      document.querySelectorAll("#showcaseTabs .tab-btn").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderShowcase();
    });
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBench = btn.getAttribute("data-bench");
      document.querySelectorAll(".seg-btn").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderBenchmarks();
    });
  });

  applyI18n();
})();
