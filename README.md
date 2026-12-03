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

Requires Node.js 26 and npm. Docker with Compose is also required for the
container workflows.

### Docker

The development and production Compose files share settings in `compose.yaml`.
The default `docker compose up --build` runs the development configuration.

#### Development

```sh
npm ci
mkdir -p .next
docker compose -f compose.Development.yaml up --build
```

#### Production

```sh
npm ci
mkdir -p .next
docker compose -f compose.Production.yaml run --rm server npm run build
docker compose -f compose.Production.yaml up --build
```

Both configurations mount `src`, `node_modules`, `package.json`, `tsconfig.json`,
`postcss.config.mjs`, and `vitest.setup.ts` from the host read-only. Install
dependencies on the host before starting; native dependencies must be compatible
with the container's Linux environment and architecture. The image does not
contain the application or its dependencies.

Next.js writes its build output to the host's `.next` directory. The directory
and its contents must be writable by the container's `node` user (UID 1000).
Local, development, and production runs share this output: rebuild for
production after development, and don't run them simultaneously. Development
reflects source changes; production requires a new build and restart.

Open [http://localhost:3000](http://localhost:3000). Set `PORT` in the shell or
in a `.env` file (see `.env.example`) to change the host and container port.
Other `.env` values are not automatically passed to the container. Stop the
server with Ctrl+C, then use the same `-f` option with `docker compose down`.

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
