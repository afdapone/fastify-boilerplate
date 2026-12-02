# Fastify v5 + Node.js v24 Boilerplate (Zero-Build JS + JSDoc + Global `.d.ts`)

A minimal, production-ready **Fastify v5** API starter engineered for **Node.js v24+**. 

This template runs **100% native JavaScript (ESM)** with **zero compilation or build steps**, while providing strict static type safety and IDE autocomplete via **JSDoc** and **global `.d.ts` ambient declarations**.

---

## ✨ Key Features

- **Zero-Build Native ESM:** Runs `.js` files directly on Node.js v24+ with no transpilers, bundlers, or `dist/` folders.
- **Strict Type Safety without `.ts` Runtime Files:** Uses `jsconfig.json` (`checkJs: true`) paired with `types/index.d.ts` (`declare global`) so all custom interfaces and Fastify types are globally available in JSDoc without `import()` clutter.
- **Node.js v24 Native Tooling:**
  - `node --watch` for instant development reloads.
  - `node --env-file-if-exists=.env` for native `.env` loading (no `dotenv` dependency).
  - `node --run` for fast built-in script execution.
  - `node:test` & `node:assert/strict` for native integration testing via `app.inject()`.
  - `import.meta.dirname` for clean ESM directory resolution.
- **Modular Fastify Architecture:** Automatic plugin and directory-based route loading powered by `@fastify/autoload`, `@fastify/helmet`, `@fastify/cors`, and `@fastify/sensible`.
- **Production Docker Ready:** Multi-stage `node:24-alpine` image running as non-root `node` with a native `fetch` healthcheck and graceful `SIGTERM`/`SIGINT` handling.

---

## 📁 Project Structure

```text
fastify-node24-jsdoc/
├── src/
│   ├── plugins/
│   │   ├── env.js            # Parses & decorates typed fastify.config
│   │   └── sensible.js       # Standardized HTTP errors (e.g., reply.notFound())
│   ├── routes/
│   │   ├── health.js         # GET /health
│   │   └── users/
│   │       └── index.js      # GET /users/:id (auto-prefixed to /users)
│   ├── app.js                # Fastify factory & @fastify/autoload setup
│   └── server.js             # Entry point & graceful shutdown
├── test/
│   └── users.test.js         # Native node:test integration suite
├── types/
│   └── index.d.ts            # Global types, ProcessEnv & Fastify augmentations
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── jsconfig.json             # Enables strict JSDoc + .d.ts type-checking
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js `>= 24.0.0`**

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

3. **Start the development server:**
   ```bash
   node --run dev
   ```
   The API will start at `http://localhost:3000`.

---

## 🛠️ Available Scripts

Run scripts natively using Node v24's built-in task runner (`node --run <script>`):

| Command | Description |
| :--- | :--- |
| `node --run dev` | Starts the server with native `--watch` mode and `.env` loading. |
| `node --run start` | Starts the server in production mode with native `.env` loading. |
| `node --run test` | Runs all integration tests in `test/` using `node:test`. |
| `node --run typecheck` | Runs `tsc --noEmit` to validate all JSDoc annotations against `types/index.d.ts`. |

---

## 🧩 Architecture & Conventions

### 1. Global Types (`types/index.d.ts`)
All shared domain interfaces, `NodeJS.ProcessEnv` definitions, and Fastify module augmentations live in `types/index.d.ts` inside a `declare global` block. 

Because the file includes top-level module imports alongside `declare global`, Fastify's built-in types merge cleanly while exposing your custom types globally across every `.js` file—meaning **you never need `import(...)` inside JSDoc comments**:

```javascript
/** @type {FastifyPlugin} */
const userRoutes = async (fastify) => {
  // fastify.config is automatically typed!
  fastify.log.info(fastify.config.nodeEnv);
};
```

*(Note: Annotate plugin functions using `const myPlugin = async (fastify) => {}` with `/** @type {FastifyPlugin} */` to satisfy JSDoc function signature checks.)*

### 2. Directory-Based Routing (`@fastify/autoload`)
Any file or folder inside `src/routes/` is automatically registered as a Fastify route plugin:
- `src/routes/health.js` → `/health`
- `src/routes/users/index.js` → `/users`

### 3. Shared Plugins (`src/plugins/`)
Plugins in `src/plugins/` are wrapped with `fastify-plugin` (`fp`) so decorators (like `fastify.config` or `fastify.httpErrors`) break encapsulation and become available across all routes.

---

## 🧪 Testing

Tests use Node's native `node:test` runner and Fastify's `app.inject()` method—spinning up the application in memory without binding to a network port:

```bash
node --run test
```

---

## 🐳 Docker Deployment

The included multi-stage `Dockerfile` uses `node:24-alpine`, installs only production dependencies (`npm ci --omit=dev`), runs under the non-root `node` user, and executes `node src/server.js` directly as PID 1 for clean signal handling.

### Build Image
```bash
docker build -t fastify-node24-api .
```

### Run Container
```bash
docker run -d \
  -p 3000:3000 \
  --env-file .env \
  --name fastify-api \
  fastify-node24-api
```

---

## 📄 License

MIT
