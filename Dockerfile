# Stage 1: Install production dependencies only
FROM node:24-alpine AS deps

WORKDIR /app

# Copy lockfile and manifest first to leverage Docker layer caching
COPY package.json package-lock.json* ./

# Install only production dependencies (skips typescript & @types/node)
RUN npm ci --omit=dev && npm cache clean --force

# Stage 2: Minimal production runtime
FROM node:24-alpine AS runner

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

WORKDIR /app

# Copy production node_modules from deps stage
COPY --from=deps --chown=node:node /app/node_modules ./node_modules

# Copy application source
COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src

# Run as non-root built-in 'node' user for security
USER node

EXPOSE 3000

# Lightweight native healthcheck using Node 24's built-in fetch
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

# Run node directly (not via npm) so SIGTERM/SIGINT reach src/server.js directly
CMD ["node", "src/server.js"]
