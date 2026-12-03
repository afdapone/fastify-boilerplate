# Fastify v5 + Node.js v24 Boilerplate (JS + JSDoc + Global `.d.ts`)

A minimal, production-ready **Fastify v5** API starter built for **Node.js v24+**. Runs **100% native JavaScript (ESM)** with zero build steps while enforcing strict static type safety via **JSDoc** and **global `.d.ts` declarations**.

---

## ✨ Essentials

- **Zero-Build Native ESM:** Runs `.js` files directly on Node.js v24+ with `node --watch`, `node --env-file-if-exists=.env`, `node --run`, and `import.meta.dirname`.
- **Strict Type Safety Without `.ts` Runtime Files:** Uses `jsconfig.json` (`checkJs: true`) and `types/index.d.ts` (`declare global`) so all types (`FastifyPlugin`, `FastifyApp`, `AppError`, `User`, `AppConfig`) are globally available in JSDoc with zero `import()` clutter.
- **Modular Auto-Loading:** `@fastify/autoload` automatically registers plugins (`src/plugins/`) and directory-prefixed routes (`src/routes/`).
- **Minimalist Logging & Redaction:** Strips verbose metadata via custom serializers, redacts sensitive headers/fields (`authorization`, `cookie`, `password`, `token`, `secret`), and uses `pino-pretty` in development with raw JSON logs in production.
- **Standardized Error & 404 Handling:** Global `setErrorHandler` and `setNotFoundHandler` return consistent JSON responses and mask stack traces and internal messages in production.
- **Native Testing & Docker:** Integration tests via `node:test` (`app.inject()`) and a multi-stage `node:24-alpine` Dockerfile running as non-root `node`.

---

## 📁 Project Structure

```text
fastify-boilerplate/
├── src/
│   ├── plugins/
│   │   ├── env.js            # Parses & decorates typed fastify.config
│   │   └── sensible.js       # Standardized HTTP error helpers
│   ├── routes/
│   │   ├── health.js         # GET /health
│   │   └── users/
│   │       └── index.js      # GET /users/:id (auto-mounted at /users)
│   ├── app.js                # Fastify factory, autoload, error & 404 handlers
│   └── server.js             # Entry point, redacted logger & graceful shutdown
├── tests/
│   ├── errors.test.js        # 404, 400 validation & 500 prod masking tests
│   ├── health.test.js        # Health check tests
│   └── users.test.js         # Users API tests
├── types/
│   └── index.d.ts            # Global types, ProcessEnv & Fastify augmentations
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── jsconfig.json
└── package.json
```

---

## 🚀 Quick Start

**Prerequisites:** Node.js `>= 24.0.0`

```bash
npm install
cp .env.example .env
node --run dev
```

---

## 🛠️ Scripts

| Command | Description |
| :--- | :--- |
| `node --run dev` | Start dev server with `--watch`, `.env` loading, and `pino-pretty` logs. |
| `node --run start` | Start production server with raw redacted JSON logs. |
| `node --run test` | Run all tests in `tests/` using `node:test`. |
| `node --run typecheck` | Validate all JSDoc annotations against `types/index.d.ts` via `tsc --noEmit`. |

---

## 🧩 Key Conventions

- **Default Exports Required:** Every file inside `src/plugins/` and `src/routes/` must use `export default` so `@fastify/autoload` registers it.
- **JSDoc Function Typing:** Annotate plugins using `const myPlugin = async (fastify) => {}` with `/** @type {FastifyPlugin} */` before `export default myPlugin;`.
- **Global Types:** Add shared interfaces and Fastify decorations inside `declare global` in `types/index.d.ts`.

---

## 🐳 Docker

```bash
# Build production image
docker build -t fastify-node24-api .

# Run container
docker run -d -p 3000:3000 --env-file .env --name fastify-api fastify-node24-api
```

---

## 📄 License

MIT
