# Vercel Deployment Notes

## Diagnosis from supplied deployment excerpt

The excerpt contains install-time warnings, but it stops immediately after `Running "npm run build"`. It does not include the actual build exit/error, so it cannot prove the deployment failed or identify its terminal failure.

### Issues identified in repository configuration

1. The former `build` script ran `npm run codegen && next build`.
2. Orval's default OpenAPI target is `http://localhost:3000/api/docs-json`.
3. A Vercel frontend build does not automatically start the NestJS API on localhost:3000. Generating from that URL during deployment is therefore an undeclared build dependency.
4. The checked-in `frontend/package.json` and `frontend/package-lock.json` both pin Next.js to 16.2.9, while the supplied log reports 16.2.12. This mismatch suggests Vercel may be building a different commit/root directory/lockfile or using an overridden install command.

## Changes made

- `npm run build` now runs only `next build`, using checked-in generated API client files.
- `npm run codegen` remains available for explicit OpenAPI client regeneration when the backend Swagger endpoint is available.
- `npm run build:with-codegen` is available for controlled environments where the API spec is reachable.
- `npm run dev` no longer requires Swagger codegen on every start. Use `npm run dev:with-codegen` when regeneration is intended.
- `allowScripts` explicitly permits reviewed, exact versions of `sharp` and `unrs-resolver` install scripts. This is narrowly scoped; it does not use a blanket allow-all.
- `frontend/vercel.json` instructs Vercel to use `npm ci` and `npm run build`.

## Vercel project settings

Set the project Root Directory to `frontend`. Keep Framework Preset as Next.js. Use the committed lockfile and let the project configuration run `npm ci`. Do not use `npm install --force`, `--legacy-peer-deps`, or an install command that ignores the lockfile.

If Vercel still reports a Next.js version that differs from the pinned lockfile after this commit, verify the deployment's commit SHA and confirm it is building branch `development` (Preview) or the intended release branch.

## Warning classification

| Log entry | Interpretation | Action |
|---|---|---|
| `@napi-rs/wasm-runtime` peer mismatch | Non-fatal resolution warning unless strict peer dependency mode turns it into an error | Current checked-in lockfile resolves `@napi-rs/wasm-runtime@1.2.3`, whose declared peer range includes `@emnapi/runtime@1.x`. Use `npm ci` so this lock is honored; do not add an arbitrary override without reproducing the conflict. |
| `sharp` install script not reviewed | npm install-script policy warning | Exact package version is explicitly allowlisted in `package.json`. |
| `unrs-resolver` install script not reviewed | npm install-script policy warning | Exact package version is explicitly allowlisted in `package.json`. |
| `Unknown env config "cache-dir"` | Likely injected by Vercel build environment, not repo .npmrc (none exists in frontend/root) | Treat as platform warning; no repo-level workaround added. |
| `added 361 packages` / funding notice | Informational install output | No action. |
| `Detected Next.js version: 16.2.12` | Does not match checked-in package/lock version 16.2.9 | Check deployment commit, root directory and install command; `npm ci` is now configured. |

## What must be checked after redeploy

The next deployment should show:
- Install command: `npm ci`.
- Next.js detected version: `16.2.9` for this branch snapshot.
- Build command: `npm run build`.
- No Orval request to `localhost:3000/api/docs-json` during the Vercel build.

The actual Next.js compiler/build result still needs to be confirmed from the complete deployment log. If it fails after `next build` starts, the lines following the first `Error:` or `Failed to compile` are required to identify the remaining source error.
