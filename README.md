# infraFrontendGeneric

This is a generic nextjs project in a docker.

# Requirements
- React framework
- Nextjs metaframework
- Typecript
- Tailwind
- Vitest
    - Vitest should keep the test files with the source code
- Docker
    - Setup to run in a docker
    - map the docker volume to the host
        - /node_module
        - source files

## Getting started

Requires Node.js 24 and npm, or Docker with Compose.

### Docker

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). The project directory and
`node_modules` are bind-mounted from the host, so source edits are reflected in
the container. Compose runs `npm ci` on startup to populate the mounted
`node_modules` from the lockfile. This replaces the host's `node_modules`; do
not share it with a host installation using a different OS or architecture.
The container runs as root, so files it creates in bind mounts may be root-owned
on Linux.
Stop the server with Ctrl+C, then run `docker compose down`.

### Local development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

- `npm test` runs the Vitest suite once; `npm run test:watch` runs it in watch mode.
- `npm run typecheck` checks TypeScript.
- `npm run build` builds the production application; `npm start` serves that build.

Tests live alongside their source files, such as `src/app/page.test.tsx`.
