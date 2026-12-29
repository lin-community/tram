# tram

AI-native, stateless-first full-stack web framework for [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` with vertical slices, `@Embed` rolling migrations, tri-mode UI (`html | api | spa`), zero-dependency TypeScript SDK generation (`fetch | uni | taro`), and opt-in MLPS3 / GM-TLCP / PQC compliance.

## Features

- **Zero-Magic Explicit Architecture**: Strongly typed errors (`-> T ! TramError`), explicit `TramApp` route registry with `TRAM001` mutation-policy enforcement, `IntrospectJson()` for AI agents, and OpenAPI 3.1.0 generation.
- **RFC 9457 Errors (`application/problem+json`)**: Automatic production stripping of SQL fragments, internal table names, secrets, stack traces, and IPv4 addresses.
- **4-Layer External Configuration**: Built-in safe defaults → external `tram.toml` → `TRAM__*` environment variables → CLI flag overrides, with fail-fast `ValidateProd()` rejecting embedded configs (`TRAM006`), weak secrets, wildcard proxies, and insecure cookies.
- **Dual-Track Stateless Auth**: Browser `HttpOnly; Secure; SameSite` cookies + `Sec-Fetch-Site`/CSRF; App/MiniProgram `Authorization: Bearer` + hashed refresh rotation with replay family revocation; short-lived single-use WS/SSE `TicketStore`; Argon2id password policy + 5-fail account/IP lockout.
- **Compliance & Security by Default**: Default-deny RBAC/ABAC + MLPS3 Three-Officer (`sysadmin`/`secadmin`/`auditor`) mutual exclusion, `@TenantScoped` IDOR protection, `@SoftDelete` filters, tamper-evident signed `AuditChain` (`VerifyRange`), streaming `magic-mime` upload validation, and AES-256-GCM/Ed25519 `CryptoProfile` with `kid` rotation and `HsmSigner`/`HsmKeyWrap` DIP slots.
- **Production Infrastructure**: RFC 9562 UUIDv7 IDs (`uuid.NewV7()`), unified `RecordMeta` / `AppendOnlyMeta` 4-dialect DDL (`src/model.lin`), 4-channel redacted `TramLogger` (`grove.log`), multi-backend `ObjectStorage` DIP (`local` / `s3` RustFS/MinIO/R2/OSS / `custom`) with forced UUIDv7 keys & signed downloads, `db.ConnectionPool` + L3 `@Embed` rolling `migrate` bridge with N+1 guard & slow-SQL redaction, W-TinyLFU `CacheStore`, `RateLimitStore`, `IdempotencyStore`, `TransactionalOutbox`, SSE framing, Sans-IO `DispatchRequest`/`DispatchJson`, `/healthz` / `/readyz` / `/metrics` / `/api/v1/meta/client`, and graceful shutdown drain.
- **Dual-Mode View Engine & SDK Generator**: `SafeHtml`, `grove.tmpl` layout inheritance (`extends`/`block`/`super()`/`include`/`slot()`), Mobile-First HTML shell, `loom-ui` `/_admin`, SPA History API fallback, default CSP/XFO/nosniff/HSTS headers, and zero-dep TypeScript SDK generation (`fetchAdapter` / `uniAdapter` / `taroAdapter`).
- **Modular `[features]` Presets**: `starter` (default, 0 Redis / 0 AI / 0 OTel / 0 ClickHouse), `pro`, and `gov-pqc` compiled cleanly with zero unused bytes.

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
