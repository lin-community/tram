English | [简体中文](README.zh-CN.md)

# tram

AI-native, stateless-first full-stack web framework (`v0.2.0`) for [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` with vertical slices, `@Embed` rolling migrations, 5-layer hardened `/_install` wizard, zero-CDN `/_docs` interactive API documentation, `TRAM001`–`TRAM010` guardrails, tri-mode UI (`html | api | spa`), zero-dependency TypeScript SDK generation (`fetch | uni | taro`), and opt-in MLPS3 / GM-TLCP / PQC compliance.

## Installation

Requires **Lin `>=0.22.0`**.

```toml
[dependencies]
tram = { pkg = "lin-community/tram", version = "0.2.0" }
# Optional feature presets:
# tram = { pkg = "lin-community/tram", version = "0.2.0", features = ["pro"] }
# tram = { pkg = "lin-community/tram", version = "0.2.0", features = ["gov-pqc"] }
# Minimal core (zero Redis / AI / OTel / ClickHouse / DB drivers):
# tram = { pkg = "lin-community/tram", version = "0.2.0", features = [] }
```

## Features (v0.2.0)

- **5-Layer Hardened `/_install` Setup Wizard**: ThinkPHP-style graphical + Sans-IO JSON 5-step installer (`GET /_install`, `POST /_install/{check,test-db,configure,migrate,finish}`) with CSPRNG 32-hex one-time Bootstrap Token (`TRAM_INSTALL_TOKEN`, constant-time verify + 5-fail lockout), HMAC-SHA256 signed external `install.lock` (`TRAM_INSTALL_LOCK_KEY` prod fail-closed / dev CSPRNG key, `InstallLockStore` DIP + permanent `404` fuse + fail-closed tamper detection), CSRF + per-response CSPRNG script/style CSP `nonce` + `HttpOnly; SameSite=Strict` cookie, strong Argon2id admin password (`>=12` chars + weak-password blocklist + UUIDv7 + optional MLPS3 three-officer setup), safe external `tram.toml` output (`TRAM006`), real `@Embed` rolling SQL migration execution with per-file SHA-256 checksums, and genesis audit logging.
- **Zero-CDN `/_docs` Interactive API Docs & OpenAPI 3.1 `components.schemas`**: Pure-Lin interactive documentation UI grouped by module tags with HTTP method badges, keyword search, collapsible request/response schemas & examples, built-in "Try It Out" `fetch` debugger (Bearer auth + RFC 9457 `ProblemDetail` inspector), and per-response CSPRNG CSP `nonce`. Enabled in `dev`/`test`/`staging`; hard-returns `404` by default in `prod` unless explicitly opted in with mandatory admin authentication.
- **Deterministic Internal Docs (`tram docs gen [--check]`)**: 10th CLI command scanning `app/modules/*/`, `db/migrations/*.up.sql`, and `tram.toml` to generate 4 zero-drift Markdown artifacts (`ARCHITECTURE.md` with Mermaid dependency graph, `API_REFERENCE.md`, `DB_DICTIONARY.md`, `SECURITY_AND_AUDIT.md`) with CI drift detection via `--check`.
- **OCD-Level Static Guardrails (`TRAM001`–`TRAM010`)**: `tram check --strict` enforces mutation policy checks (`TRAM001`), parameterized SQL (`TRAM002`), cross-module isolation (`TRAM003`/`TRAM009`), N+1 guard (`TRAM004`), 8 mandatory security tests (`TRAM005`), external config hygiene (`TRAM006`), strict layering (`TRAM007`), module file whitelist & paired migration naming (`TRAM008`), zero raw entity returns from handlers (`TRAM009`), and strict `snake_case`/DTO/Policy/Repo/Service naming + file/handler complexity limits (`TRAM010`).
- **Zero-Magic Explicit Architecture & RFC 9457 Errors**: Strongly typed errors (`-> T ! TramError`), explicit `TramApp` route/schema/error registry, automatic production leak stripping, and `IntrospectJson()` for AI agents.
- **Dual-Track Stateless Auth & Compliance**: Browser `HttpOnly; Secure; SameSite` cookies + `Sec-Fetch-Site`/CSRF; App/MiniProgram `Authorization: Bearer` + hashed refresh rotation with replay family revocation; short-lived single-use WS/SSE `TicketStore`; Argon2id + 5-fail lockout; default-deny RBAC/ABAC + MLPS3 Three-Officer separation; tamper-evident signed `AuditChain`; `magic-mime` upload validation; AES-256-GCM/Ed25519 `CryptoProfile` with `kid` rotation and `HsmSigner`/`HsmKeyWrap` DIP slots.
- **Modular `[features]` Presets**: `starter` (default, 0 Redis / 0 AI / 0 OTel / 0 ClickHouse), `pro` (11+ opt-in adapters: `redis`, `s3`, `mcp`, `kb`, `ai`, `otel`, `ck`, `jobs`, `ws`, `smtp`, `report`, `micro`), and `gov-pqc` (`mlps3`, `gm-tlcp`, `pqc-hybrid`).

## Layered Architecture (`src/` Acyclic DAG)

`tram` is organized into a strict 6-layer acyclic subpackage DAG with a thin root facade (`import tram`):

```text
tram/
├── cmd/tram/                  # CLI (version, new, g, db, introspect, check, compliance, sdk, add, docs)
└── src/
    ├── tram.lin               # Root facade (VERSION, high-frequency structs/enums, forwarders)
    ├── core/                  # Layer 1: config, context, error, logging, model, sync_lock, traits_ext
    ├── security/              # Layer 2: audit, auth (+ argon2/fallback), crypto (+ blake3/sha256), policy
    ├── data/                  # Layer 3: db_bridge, outbox, store, upload
    ├── web/                   # Layer 4: api_docs, http_app, http_openapi (+ fallback), sdk_gen, view (+ loom)
    ├── install/               # Layer 5: install_wizard (+ fs/nofs lock stores)
    └── features/              # Layer 6: opt-in pro/gov-pqc/micro feature adapters (15 feat_*.lin modules)
```

> Import DIP traits explicitly from their owning subpackage (e.g., `import tram.core as tcore`, `import tram.security as tsec`).

## Verified Footprint & Benchmarks

Measured on `aarch64-macos` (`lin 0.22.0-dev`, `--opt speed --strip`):

- **Binary Size**: CLI **`1.64 MiB`** (`1,719,396 B`) · `shopdemo` Demo App **`5.17 MiB`** (`5,424,612 B`)
- **Memory (Demo App)**: **`4.2 MiB`** idle RSS · **`20.5 MiB`** peak RSS after 10k concurrent requests
- **Test Suites (`-j 1`)**: minimal core `20/20`, starter `21/21` ×4 (`none`/`size`/`speed`/`--race`) + `cmd/tram` `1/1`, `gov-pqc` `24/24`, `pro,gov-pqc` `30/30` ×3; 10× `check --deny-warnings` `0w` (incl. `x86_64-linux` & minimal `wasm32-wasi`)
- **HTTP Throughput** (`ab -n 5000 -c 32 -k`, `0` errors, starter demo baseline): `/healthz` **`94,309.37 req/s`** (P99 `1 ms`) · `/api/v1/orders` (cached Bearer EdDSA + policy + tenant + cursor) **`109,339.81 req/s`** (P99 `1 ms`)
- **Microbenchmarks (`lin bench`)**:
  - `BenchTramStatelessAuthVerify`: `1.1 ms` → Cached **`643.5 ns`** (`65 B`, `1 alloc`, ~1,709×)
  - `BenchTramAuditChainAppend`: `315.3 us` → BatchAppend **`12.7 us`** (`1.8 KB`, `14 allocs`, ~24.8×)
  - `BenchTramIdempotencyReplay`: **`468.9 ns`** (`49 B`, `2 allocs`)
  - `BenchTramDispatchApi`: **`918.7 ns`** (`160 B`, `4 allocs`)
  - `BenchTramRfc9457Sanitize`: **`2.0 us`** (`800 B`, `3 allocs`)
  - `BenchTramHtmlLayoutRender`: **`14.2 us`** (`5.3 KB`, `46 allocs`)

## Honest Notes

- Live offline `/_install/migrate` smoke exercises `DirInstallDbAdapter` with `migrate.MockExecutor`; the real DB migration path (`DbMigrationExecutor`) is covered by unit/type tests.
- In full-stack offline runs, remote services (`s3`/`ai`/`ck`/`smtp`/Nacos/etcd) and live Passkey/TLCP loops are verified via unit and adversarial tests rather than live external daemons.
- The 17 DIP traits must be imported explicitly from `tram.{core,security,data,web,install}` rather than re-exported from the root facade.

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
