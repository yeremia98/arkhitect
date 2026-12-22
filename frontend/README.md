# Arkhi ERP Frontend

Next.js App Router frontend for Arkhi ERP Kontraktor.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3001`.

## API client generation

NestJS Swagger must be reachable before regenerating Orval output.

```bash
npm run codegen
```

Default schema URL: `http://localhost:3000/api/docs-json`. Override with `NEXT_PUBLIC_SWAGGER_URL` when using another backend environment.

The generated API client is committed under `src/lib/api/generated`. Regenerate and commit it when the backend OpenAPI contract changes.

## Build

```bash
npm run build
```

The production build intentionally does not call Orval or require a running local backend. Use `npm run build:with-codegen` only in an environment where the configured Swagger endpoint is available.

## Vercel

- Root Directory: `frontend`
- Framework: Next.js
- Install: `npm ci` (enforced by `vercel.json`)
- Build: `npm run build`
- Keep environment variables configured for the deployed API URL; do not use localhost URLs in production.
