English | [简体中文](README.zh-CN.md)

> [!IMPORTANT]
> **`tram` has been renamed and succeeded by [`lin-community/arbor`](https://github.com/lin-community/arbor).**
> Please migrate new and existing projects to `arbor` — Docs: https://lin-community.github.io/arbor/
> `tram 0.3.0` remains preserved here as a frozen archive.

# tram

**[Developer Site](docs/index.html)** · **[Examples](examples/)** · **[LLM Reference (`llms.txt`)](llms.txt)**

AI-native, stateless-first full-stack web framework (`v0.3.0`) for [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` with `smart-http` high-performance HTTP/1.1 server unification, zero-context `/healthz` & `/readyz` probe bypass, opt-in community LEGO adapters (`validator`, `captcha`, `authz`, `webhook`, `queue`, `i18n`, `report`), vertical slices, `@Embed` rolling migrations, 5-layer hardened `/_install` wizard, zero-CDN `/_docs` interactive API documentation, `TRAM001`–`TRAM010` guardrails, tri-mode UI (`html | api | spa`), zero-dependency TypeScript SDK generation (`fetch | uni | taro`), and opt-in MLPS3 / GM-TLCP / PQC compliance.

## Installation

Requires **Lin `>=0.22.0`**.

```toml
[dependencies]
tram = { pkg = "lin-community/tram", version = "0.3.0" }
# Opt-in community LEGO adapters (validator, captcha, authz, webhook, queue, i18n, report):
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = ["starter", "lego"] }
# Full enterprise presets:
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = ["pro"] }
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = ["gov-pqc"] }
# Minimal core (zero smart-http / LEGO / Redis / AI / OTel / ClickHouse / DB drivers):
# tram = { pkg = "lin-community/tram", version = "0.3.0", features = [] }
```

## Features (v0.3.0)

- **High-Performance HTTP Server Unification (`smart-http ^0.1.0` + `std.http` `ka=0`)**:
  - `SmartHttpTramHandler` (`smart_http.HttpHandler`) and `SmartHttpAdapter` (`smart_http.HttpServerAdapter`) bridge `TramApp` routes, middlewares, and dual-track auth directly onto `smart-http` with `maxKeepAliveRequests = 0` (unlimited keep-alive), zero-delay `p=1` flush & pipelined coalescing, `RequestCtxPool` zero-leak isolation, `SwitchableProtocol` / `Hijack` hooks, and validated TLS 1.3 / PQC-hybrid & optional GM/T 0024 SM2 TLCP dual-cert transport hooks.
  - `StdHttpAdapter` preserves the standard-library `std.http` fallback with explicit **`maxKeepAliveRequests = 0`** (eliminating the `ka=100` reconnect-churn footgun).
  - **Fast-Path `/healthz` & `/readyz` Probe Bypass**: Executes operational probes ahead of `TramRequestContext` (UUIDv7 + CIDR proxy resolution + ClientMeta) and `AuthenticateDualTrack` allocation while preserving exact JSON probe bodies and security headers.
- **Opt-In Community LEGO Adapters (Zero Bloat in Core, `--features lego` or per-feature)**:
  - `validator ^0.1.0` (`--features validator`): JSON request validation middleware with multi-error RFC 9457 `422` collection, including China Mobile, **GB 11643-1999** Resident ID, and **GB 32100-2015** USCC rules.
  - `captcha ^0.1.0` (`--features captcha`): Stateless HMAC-SHA256 signed text/math/slider anti-bot challenge middleware with constant-time verification, TTL expiry, and bounded anti-replay `ReplayCache`.
  - `authz ^0.1.0` (`--features authz`): Multi-tenant RBAC / ABAC / ReBAC policy enforcement middleware with Casbin-style `.conf`/`.csv` loading, atomic hot-reload, and MLPS3 Three-Officer checks.
  - `webhook ^0.1.0` (`--features webhook`): Standard Webhooks 1.0 HMAC-SHA256 signed outbound dispatch hook (fail-closed SSRF guard, retry backoff, per-endpoint circuit breaker, DLQ) + inbound signature verification middleware.
  - `queue ^0.1.0` (`--features queue`, included in `jobs`): `JobBroker` DIP background job enqueue/dedup (`UniqueKey` TTL)/priority/delay/retry/DLQ adapter.
  - `i18n ^0.1.0` (`--features i18n`): RFC 9110 `Accept-Language` (`q`-weight + BCP-47 fallback chain) locale negotiation middleware stamping `Content-Language` & `Vary: Accept-Language` with CLDR plural & named interpolation helpers.
  - `report ^0.1.0` (`--features report`): Declarative enterprise BI report export route helper (`ReportExportHandler`) rendering XLSX (with OWASP formula-injection neutralization), PDF, HTML/SVG, and Table reports with grouping, exact `decimal` aggregations, and pagination.
- **5-Layer Hardened `/_install` Setup Wizard**: Graphical + Sans-IO JSON 5-step installer (`GET /_install`, `POST /_install/{check,test-db,configure,migrate,finish}`) with CSPRNG one-time Bootstrap Token, HMAC-SHA256 signed external `install.lock` (permanent `404` fuse + fail-closed tamper detection), per-response CSPRNG script/style CSP `nonce`, Argon2id admin setup, `@Embed` rolling SQL migrations, and genesis audit logging.
- **Zero-CDN `/_docs` Interactive API Docs & OpenAPI 3.1 `components.schemas`**: Pure-Lin interactive documentation UI grouped by module tags with built-in "Try It Out" debugger and strict CSP `nonce` (prod default `404`; opt-in enforces admin auth).
- **Deterministic Internal Docs (`tram docs gen [--check]`) & Static Guardrails (`TRAM001`–`TRAM010`)**: Generates 4 zero-drift Markdown docs (`ARCHITECTURE.md`, `API_REFERENCE.md`, `DB_DICTIONARY.md`, `SECURITY_AND_AUDIT.md`) and enforces vertical-slice security/layering/naming invariants.
- **Dual-Track Stateless Auth, RFC 9457 Errors & Compliance Presets**: Cookie+CSRF / Bearer+Refresh rotation with replay family revocation, `TicketStore`, default-deny policy + MLPS3 Three-Officer separation, tamper-evident `AuditChain`, `magic-mime` uploads, and `starter` / `lego` / `pro` / `gov-pqc` feature presets.

## Layered Architecture (`src/` Acyclic DAG)

`tram` preserves a strict 6-layer acyclic subpackage DAG (`0` cycles) with a thin root facade (`import tram`):

```text
tram/
├── cmd/tram/                  # CLI (version, new, g, db, introspect, check, compliance, sdk, add, docs)
└── src/
    ├── tram.lin               # Root facade (VERSION, high-frequency structs/enums, forwarders)
    ├── core/                  # Layer 1: config, context, error, logging, model, sync_lock, traits_ext
    ├── security/              # Layer 2: audit, auth (+ argon2/fallback), crypto (+ blake3/sha256), policy
    ├── data/                  # Layer 3: db_bridge, outbox, store, upload
    ├── web/                   # Layer 4: api_docs, http_app, http_openapi (+ fallback), sdk_gen, view (+ loom),
    │                          #          std_http_adapter (ka=0), smart_http_handler, smart_http_adapter
    ├── install/               # Layer 5: install_wizard (+ fs/nofs lock stores)
    └── features/              # Layer 6: opt-in lego/pro/gov-pqc/micro adapters (22 feat_*.lin modules, 0 bytes when off)
```

> Import DIP traits explicitly from their owning subpackage (e.g., `import tram.core as tcore`, `import tram.security as tsec`).

## Verified Quality & Benchmarks

Verified on `aarch64-macos` (`lin 0.22.0-dev`):

- **Cross-Target `lin check --deny-warnings` (`0w`)**:
  - `default` (`starter`, incl. `smart-http`): `native --include-tests`, `x86_64-linux`
  - `--features lego`: `native --include-tests`, `x86_64-linux`
  - `--features pro,gov-pqc`: `native --include-tests`, `x86_64-linux`
  - minimal core (`--features ""`): `native --include-tests`, `wasm32-wasi`
  - CLI (`./cmd/tram`): `native --include-tests`
- **Test Suites (`lin test --no-cache -j 1`)**:
  - Default (`starter` + `smart-http` live loopback E2E): **`24/24`** ×4 (`none` / `size` / `speed` / `--race`)
  - LEGO (`--features lego`, all 7 LEGO round-trip E2E): **`27/27`** ×4 (`none` / `size` / `speed` / `--race`)
  - Full (`--features pro,gov-pqc`): **`40/40`** ×4 (`none` / `size` / `speed` / `--race`)
  - Minimal core (`--features ""`): **`20/20`** · CLI (`./cmd/tram`): **`1/1`**
- **Microbenchmarks (`lin bench --samples 3 --time 150ms`)**:
  - `BenchTramHealthzFastPath`: **`2.4 us`** (`724 B`, `6 allocs`)
  - `BenchTramSmartHttpHealthzFastPath`: **`4.5 us`** (`98 B`, `2 allocs`, full `RequestCtxPool` acquire + dispatch + zeroize release)
  - `BenchTramDispatchApi`: **`1.1 us`** (`160 B`, `4 allocs`)
  - `BenchTramIdempotencyReplay`: **`567.0 ns`** (`48 B`, `2 allocs`)
  - `BenchTramStatelessAuthVerifyCached`: **`~721 ns`** (`65 B`, `1 alloc`)
  - `BenchTramAuditChainBatchAppend`: **`14.2 us`** (`1.6 KB`, `15 allocs`)

## Honest Notes

- Live loopback E2E tests exercise `SmartHttpAdapter` over real TCP sockets (`120` pipelined keep-alive requests on 1 connection + concurrent `--race` + zero cross-request context leak), while remote external daemons (`s3`/`ai`/`ck`/`smtp`/Nacos/etcd/live PG/MySQL) remain covered by unit and adversarial tests (Gate 7 tracks live external interop).
- `SmartHttpAdapter` exposes `WithServerCustomizer`, `WithTlsHook`, and `WithTlcpHook` (plus `BuildSmartHttpPqcTlsHook` / `BuildSmartHttpTlcpHook` under `pqc-hybrid` / `gm-tlcp`) for TLS 1.3 and SM2 TLCP dual-cert wiring.
- The DIP traits must be imported explicitly from `tram.{core,security,data,web,install}` rather than re-exported from the root facade.

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
