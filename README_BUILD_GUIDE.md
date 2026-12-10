# TeamFlow — Build Guide (Read This Before You Build)

This file is a **learning guide**, not a quick start. It explains, step by step and in simple
language, what still needs to be built, **why** each part is needed, and **which files/code** you
will create.

Read it once from top to bottom before writing any code. Then build in the same order — each step
depends on the step before it.

Follow [the step loop](#how-each-step-works-learn--build--understand--verify--next) for every step. New here? Start with [learn before you build](#before-you-start--learning-path). If you want the
current unfinished state first, jump to the
[current build tracker](#current-build-tracker--progress-and-remaining-work).

---

## Part 0 — What you already have

Right now this project is a **frontend only**. It is the "face" of the app. It can show pages,
forms, buttons and tables, but it cannot save anything because there is no server and no database.

| Layer | Folder | What it does |
| --- | --- | --- |
| Pages (screens) | `src/pages/` | Dashboard, Projects, Workspaces, Members, Notifications, Settings |
| Reusable UI | `src/components/` | Buttons, modals, tables, panels, task cards |
| App shell | `src/layouts/` | Sidebar + header around every page |
| State | `src/context/` | Which workspace is selected, toast messages |
| Data loading helper | `src/hooks/useAsyncData.ts` | Handles loading / error / data for you |
| API calls | `src/services/` | One file per feature; every HTTP request lives here |
| Data shapes | `src/types/index.ts` | TypeScript interfaces for User, Project, Task, etc. |

The important idea: **the frontend never calls the internet directly from a page.** A page asks a
`service` file, and the service file uses `src/services/api.ts` (Axios) to call your future backend.

So the missing piece is everything **behind** `src/services/`.

### Resources for the stack you already have

These are the official docs for the tools already used in this project. Skim the parts that match the
file you are about to edit; you do not need to read them cover to cover.

| Tool | Documentation | Short video |
| --- | --- | --- |
| React | [react.dev/learn](https://react.dev/learn) | [React in 100 Seconds](https://www.youtube.com/watch?v=Tn6-PIqc4UM) |
| TypeScript | [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | [TypeScript in 100 Seconds](https://www.youtube.com/watch?v=zQnBQ4tB3ZA) |
| Vite | [Vite Guide](https://vite.dev/guide/) | [Vite in 100 Seconds](https://www.youtube.com/watch?v=KCrXgy8qtjM) |
| Tailwind CSS | [Tailwind installation](https://tailwindcss.com/docs/installation) | [Tailwind CSS in 100 Seconds](https://www.youtube.com/watch?v=mr15Xzb1Ook) |
| React Router | [React Router docs](https://reactrouter.com/) | [React Router in 10 Minutes](https://www.youtube.com/watch?v=hbeMQ7jqyXM) |
| Axios | [Axios introduction](https://axios-http.com/docs/intro) | [Axios in Under 9 Minutes](https://www.youtube.com/watch?v=w9m-_xYuR-E) |

Every section below also ends with its own **Resources** block so you always know what to read (or
watch) for the concept you are working on at that moment. Each block lists the official docs first,
then a few short YouTube videos.

After the resources, every step ends with two extra blocks:

- **How to code each file** — a file-by-file recipe: what goes in the file, a small code sketch, and
  how to know it is right.
- **Create this architecture yourself** — how to design the folder structure and the dependency
  rules from scratch instead of copying this project blindly.

Use the first block when you are typing code. Use the second when you are deciding *where* code
should live.

---

## How each step works (learn → build → understand → verify → next)

This guide is built for one loop, repeated ten times. Do not read everything and then start coding.

1. **Learn the next small part.** Read that step's `Learn while building this step` block, watch its video, and open its linked project files.
2. **Write that part only.** Open that step's `Complete code to write and understand` section. Copy the code into the named files in the same order.
3. **Understand every line.** After each file, read the **Understand** paragraph. If you cannot explain the file in one sentence, reread it before typing the next file.
4. **Verify immediately.** Run the `Verify` command in that code section. A green result is your permission to continue.
5. **Move to the next part only after that.** Then repeat the same loop with the next step.

This is the whole method: learn → build → understand → verify → next. Small correct pieces beat one large broken app.

---

## Before you start — learning path

Do not try to master everything before writing code. Learn one topic, watch one short video, do the
tiny practice, then build the matching step in this guide. The goal is to know **just enough** to
make the next file correct. Come back for deeper learning later.

### How to use this learning path

1. Read the **Learn** line and say it back in your own words.
2. Watch the video. Pause when you see a new word and write down its simple meaning.
3. Open the linked docs and skim only the section that matches the **Practice** task.
4. Do the tiny practice in a scratch file or with `curl`. It should take 10–20 minutes.
5. Only then open the matching step below and write the real project code.
6. Mark the topic done when you can answer the **Ready when** question without looking.

All links are also collected in the [resource index](#resource-index-all-links-in-one-place).
If you want to see what is broken right now first, open the
[current build tracker](#current-build-tracker--progress-and-remaining-work).

### 1. Browser, server, HTTP, and JSON

- **Learn:** A browser asks for data with an HTTP request; a server replies with a status code and
  usually JSON. A URL path is an address, a method (`GET`, `POST`, `PATCH`, `DELETE`) is the action,
  and JSON is the text both sides agree to read.
- **Why before Step 1:** The backend you build is only an HTTP machine. If methods and status codes
  are unclear, every route becomes a guess.
- **Watch:** [HTTP methods in 3 minutes](https://www.youtube.com/watch?v=5-RAoT5Ko4M),
  [HTTP status codes in 5 minutes](https://www.youtube.com/watch?v=qmpUfWN7hh4),
  [REST APIs in 100 Seconds](https://www.youtube.com/watch?v=-MTSQjw5DrM)
- **Read:** [MDN HTTP methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods),
  [MDN status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status),
  [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- **Practice:** Use `curl -i http://localhost:3000/api/health` against any running server and name
  the method, status code, headers, and body in the response.
- **Ready when:** You can explain why `GET /projects` should not create a project and why `404`
  means “address not found”.
- **Build next:** [Step 1 — Backend REST API](#step-1--backend-rest-api-build-this-first)

### 2. JavaScript and TypeScript basics

- **Learn:** Variables, functions, arrays, objects, `async`/`await`, promises, `try/catch`, plus
  TypeScript types, interfaces, generics, and optional fields.
- **Why before Step 1 and Step 4:** Server controllers are ordinary functions with types, and
  `src/types/index.ts` is the contract the whole app follows.
- **Watch:** [TypeScript in 100 Seconds](https://www.youtube.com/watch?v=zQnBQ4tB3ZA),
  [React in 100 Seconds](https://www.youtube.com/watch?v=Tn6-PIqc4UM)
- **Read:** [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html),
  [Everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- **Practice:** In a scratch `.ts` file, write `interface Project { id: string; name: string }`, a
  function that returns `Promise<Project[]>`, and a `try/catch` around an `await`.
- **Ready when:** You can say what `Promise<Project[]>` means and why `name?: string` is different
  from `name: string`.
- **Build next:** [Step 4 — API contract integration](#step-4--api-contract-integration-pass)

### 3. React essentials

- **Learn:** Components, props, state, events, forms, conditional rendering, lists with `key`,
  context, and error boundaries.
- **Why before Step 5:** Comments, settings, and auth screens are just components reading state and
  calling services. Unknown React state causes most UI bugs.
- **Watch:** [React in 100 Seconds](https://www.youtube.com/watch?v=Tn6-PIqc4UM),
  [React context in 7 minutes](https://www.youtube.com/watch?v=YcWgHKH_BCg),
  [`useState` in 100 Seconds](https://www.youtube.com/watch?v=2wKS55_rkqI)
- **Read:** [React learn](https://react.dev/learn),
  [useState](https://react.dev/reference/react/useState),
  [passing data with context](https://react.dev/learn/passing-data-deeply-with-context)
- **Practice:** Build a tiny component with an input, a submit button, and a loading message. Change
  the value with `useState` and render an error text when it is empty.
- **Ready when:** You can explain why you must not write `setState` directly during render and why a
  list needs a stable `key`.
- **Build next:** [Step 5 — Finish the unfinished UI](#step-5--finish-the-unfinished-ui-modules)

### 4. Node.js, npm, and Express

- **Learn:** `package.json` scripts, ES modules, environment variables, the request/response object,
  routers, middleware, controllers, and one central error handler.
- **Why before Step 1:** `server/src/index.ts` is just Node running Express. Knowing the order —
  `index → routes → controllers → data` — prevents tangled code.
- **Watch:** [REST APIs in 100 Seconds](https://www.youtube.com/watch?v=-MTSQjw5DrM),
  [Node.js learn](https://nodejs.org/en/learn) (interactive, not a video — use it after the video)
- **Read:** [Node.js learn](https://nodejs.org/en/learn),
  [Express installing](https://expressjs.com/en/starter/installing.html),
  [Express routing](https://expressjs.com/en/guide/routing.html),
  [Express middleware](https://expressjs.com/en/guide/using-middleware.html)
- **Practice:** Create a scratch Express app with `GET /health` returning `{ "status": "ok" }`, then
  add a middleware that logs the request method and URL.
- **Ready when:** You can say why the error-handling middleware must have four arguments and why it
  is mounted after all routes.
- **Build next:** [Step 1 — Backend REST API](#step-1--backend-rest-api-build-this-first)

### 5. Relational databases, SQL, and Prisma

- **Learn:** Tables, rows, primary keys, foreign keys, `SELECT`, `INSERT`, `UPDATE`, `DELETE`,
  migrations, seeds, and the idea that Prisma turns model methods into SQL.
- **Why before Step 2:** Step 2 replaces fake arrays with real storage. Migrations are permanent
  history, so learning to create a new migration instead of editing an old one matters.
- **Watch:** [SQL in 100 Seconds](https://www.youtube.com/watch?v=zsjvFFKOm3c),
  [PostgreSQL in 100 Seconds](https://www.youtube.com/watch?v=n2Fluyr3lbc),
  [Prisma in 100 Seconds](https://www.youtube.com/watch?v=rLRIB6AF2Dg)
- **Read:** [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html),
  [foreign keys](https://www.postgresql.org/docs/current/tutorial-fk.html),
  [Prisma getting started](https://www.prisma.io/docs/getting-started),
  [Prisma Migrate](https://www.prisma.io/docs/orm/prisma-migrate)
- **Practice:** Write `CREATE TABLE projects (id uuid PRIMARY KEY, workspace_id uuid NOT NULL, name text NOT NULL);` on paper, then explain why `workspace_id` needs a foreign key.
- **Ready when:** You can explain why IDs stay strings in JSON even when the database uses `uuid`,
  and why a seed should use `upsert`.
- **Build next:** [Step 2 — PostgreSQL database and schema](#step-2--postgresql-database-and-schema)

### 6. Authentication and basic security

- **Learn:** Hashing versus encryption, bcrypt/argon2, JWT access tokens, refresh tokens, the
  `Authorization: Bearer ...` header, protected middleware, and “never trust the client”.
- **Why before Step 3:** `server` must decide who the user is. A token in the browser is only a
  carried proof; the server verifies it on every protected request.
- **Watch:** [JWT explained](https://www.youtube.com/watch?v=qFW98rxZqCo),
  [password hashing with bcrypt](https://www.youtube.com/watch?v=esa_t_-PJ6A),
  [Axios interceptors](https://www.youtube.com/watch?v=6Cdown9CLNU)
- **Read:** [JWT introduction](https://jwt.io/introduction),
  [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html),
  [Axios interceptors](https://axios-http.com/docs/interceptors)
- **Practice:** Write the three server-side steps on paper: hash password → compare on login →
  verify token in middleware. Then list what must never go in frontend code.
- **Ready when:** You can explain why plain passwords and `JWT_SECRET` must never be sent to the
  browser.
- **Build next:** [Step 3 — Authentication and sessions](#step-3--authentication-and-sessions)

### 7. API contracts and OpenAPI

- **Learn:** Endpoint path, request body, query parameters, response shape, status codes, and a
  written contract that both frontend and backend follow.
- **Why before Step 4:** The frontend was written first. OpenAPI plus `src/types/index.ts` proves the
  real backend matches what the pages expect.
- **Watch:** [OpenAPI explained in 9 minutes](https://www.youtube.com/watch?v=pRS9LRBgjYg)
- **Read:** [OpenAPI specification](https://spec.openapis.org/oas/latest.html),
  [Swagger Editor](https://editor.swagger.io/),
  [src/types/index.ts](./src/types/index.ts)
- **Practice:** Document one endpoint fully: path, method, request body, success response, and one
  error response. Compare it to a real `curl` result.
- **Ready when:** You can point to `PaginatedResponse<T>` in [src/types/index.ts](./src/types/index.ts)
  and say exactly which fields the server must return for a list.
- **Build next:** [Step 4 — API contract integration](#step-4--api-contract-integration-pass)

### 8. Axios and the frontend service layer

- **Learn:** One Axios instance, base URL from `.env`, request interceptor, response interceptor,
  thin service functions, and one error shape via `toApiError`.
- **Why before Step 5:** Pages must never contain URLs. Services are the only bridge between React
  and HTTP.
- **Watch:** [Axios in Under 9 Minutes](https://www.youtube.com/watch?v=w9m-_xYuR-E),
  [Axios interceptors explained](https://www.youtube.com/watch?v=6Cdown9CLNU)
- **Read:** [Axios introduction](https://axios-http.com/docs/intro),
  [src/services/api.ts](./src/services/api.ts),
  [workspaceService.ts](./src/services/workspaceService.ts)
- **Practice:** Read [workspaceService.ts](./src/services/workspaceService.ts) and write down every
  URL it calls. Then find the same URL in the server router.
- **Ready when:** You can explain why the API base URL belongs in `.env` and not inside a component.
- **Build next:** [Step 5 — Finish the unfinished UI](#step-5--finish-the-unfinished-ui-modules)

### 9. Automated testing

- **Learn:** Unit tests, component tests, fake API handlers with MSW, and browser tests with
  Playwright. Tests prove a small promise; they are not written to “look professional”.
- **Why before Step 6:** Without tests, every later change can silently break a working screen.
- **Watch:** [Vitest](https://www.youtube.com/watch?v=qtm3wjM2eGI),
  [React Testing Library](https://www.youtube.com/watch?v=0MMDQLgy5MU),
  [Mock Service Worker](https://www.youtube.com/watch?v=V-CKjACOfmc),
  [Playwright](https://www.youtube.com/watch?v=lyXa9KzUl1E)
- **Read:** [Vitest guide](https://vitest.dev/guide/),
  [React Testing Library intro](https://testing-library.com/docs/react-testing-library/intro/),
  [MSW docs](https://mswjs.io/docs/),
  [Playwright intro](https://playwright.dev/docs/intro)
- **Practice:** Write one MSW handler returning `sampleProject`, then one test asserting
  `projectService.list('w1')` returns that name.
- **Ready when:** You can say which test layer catches a wrong URL, which catches a wrong button
  label, and which catches a broken browser flow.
- **Build next:** [Step 6 — Automated tests](#step-6--automated-tests)

### 10. Linting, formatting, and CI

- **Learn:** ESLint finds suspicious code, Prettier decides layout, and GitHub Actions runs the same
  checks on every push. Keep `lint`, `typecheck`, `test`, and `build` separate.
- **Why before Step 7:** Separate commands tell you exactly what broke instead of one giant red
  check.
- **Watch:** [ESLint + Prettier](https://www.youtube.com/watch?v=IRdPRIPd9FM),
  [GitHub Actions](https://www.youtube.com/watch?v=BQrohJ3PT7I)
- **Read:** [ESLint getting started](https://eslint.org/docs/latest/use/getting-started),
  [Prettier docs](https://prettier.io/docs/),
  [GitHub Actions quickstart](https://docs.github.com/en/actions/quickstart)
- **Practice:** On paper, write the four CI commands in the order you want them to run, then predict
  which command catches a type error.
- **Ready when:** You can explain why CI should fail a pull request and not silently fix code.
- **Build next:** [Step 7 — Linting, formatting, and CI](#step-7--linting-formatting-and-ci)

### 11. Error boundaries and accessibility

- **Learn:** Render errors versus server errors, `ErrorBoundary`, keyboard navigation, labels,
  focus rings, `aria-live`, and contrast.
- **Why before Step 8:** One crashed provider can blank the whole app, and one inaccessible modal can
  block every keyboard user.
- **Watch:** [Error boundaries](https://www.youtube.com/watch?v=_FuDMEgIy7I),
  [WCAG principles](https://www.youtube.com/watch?v=KMB_2Htl9dg)
- **Read:** [React error boundaries](https://react.dev/reference/react/Component),
  [WCAG quick reference](https://www.w3.org/WAI/WCAG21/quickref/),
  [MDN accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility),
  [TEAMFLOW_WIREFRAME_AND_FLOW.md](./TEAMFLOW_WIREFRAME_AND_FLOW.md)
- **Practice:** Tab through the app without a mouse and write down every place focus disappears.
  Then force a render error and confirm a friendly fallback appears.
- **Ready when:** You can explain why `ErrorBoundary` wraps providers, not just one page.
- **Build next:** [Step 8 — Error boundary and accessibility](#step-8--error-boundary-and-accessibility-polish)

### 12. Docker, nginx, and deployment

- **Learn:** Images versus containers, multi-stage builds, environment variables, named volumes,
  reverse proxy, `try_files` for React Router, and health checks.
- **Why before Step 9:** Deployment is not “upload files”; it is starting the frontend, API, and
  database together with the right configuration.
- **Watch:** [Docker in 100 Seconds](https://www.youtube.com/watch?v=Gjnup-PuquQ),
  [Docker Compose](https://www.youtube.com/watch?v=D_ha0g9yS2E),
  [nginx in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c)
- **Read:** [Docker get started](https://docs.docker.com/get-started/),
  [Docker Compose](https://docs.docker.com/compose/),
  [nginx beginner's guide](https://nginx.org/en/docs/beginners_guide.html)
- **Practice:** Sketch three boxes — `web`, `api`, `db` — and draw arrows for `/api` traffic and
  database connections. Decide which secrets belong only in the `api` box.
- **Ready when:** You can explain why `VITE_API_BASE_URL=/api` in production and why data needs a
  named volume.
- **Build next:** [Step 9 — Deployment](#step-9--deployment)

### 13. Optional enhancement concepts

- **Learn:** WebSockets as “refetch signals”, class-based dark mode, locale files, and signed file
  URLs. These change delivery or display, not the core API contract.
- **Why last:** They are easy to add only after the real API, tests, and deployment already work.
- **Watch:** [WebSockets](https://www.youtube.com/watch?v=dd8cCt9wMh8),
  [i18next](https://www.youtube.com/watch?v=3BPM_M4gGso)
- **Read:** [WebSockets API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API),
  [Tailwind dark mode](https://tailwindcss.com/docs/dark-mode),
  [i18next](https://www.i18next.com/),
  [OWASP file uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- **Practice:** Choose one enhancement and write the rule “the API is still the source of truth”
  under it. If you cannot keep that rule, do not build it yet.
- **Ready when:** You can add one enhancement without changing `src/types/index.ts`.
- **Build next:** [Step 10 — Optional enhancements](#step-10--optional-enhancements-only-after-everything-above-works)

### Do not learn these yet

These are useful later, but they will slow you down right now: Kubernetes, microservices, advanced
design patterns, custom state managers, GraphQL, caching layers, and complex monorepo tooling. Build
the simple working system first. Add complexity only when a real problem proves you need it.

### If you only have one hour

Watch these five in this order, then start [Step 1](#step-1--backend-rest-api-build-this-first):

1. [REST APIs in 100 Seconds](https://www.youtube.com/watch?v=-MTSQjw5DrM)
2. [HTTP status codes in 5 minutes](https://www.youtube.com/watch?v=qmpUfWN7hh4)
3. [TypeScript in 100 Seconds](https://www.youtube.com/watch?v=zQnBQ4tB3ZA)
4. [SQL in 100 Seconds](https://www.youtube.com/watch?v=zsjvFFKOm3c)
5. [JWT explained](https://www.youtube.com/watch?v=qFW98rxZqCo)

---

## Part 1 — The simple mental model

Think of one request like this:

```
User clicks "Projects"
        │
        ▼
ProjectsPage.tsx  ──►  projectService.list(workspaceId)
                              │
                              ▼
                       api.ts (Axios)
                              │  GET /workspaces/123/projects
                              ▼
                    YOUR BACKEND (Step 1)
                              │
                              ▼
                    POSTGRESQL DATABASE (Step 2)
                              │
                              ▼
        JSON: { data: [...], meta: {...} }  ──►  back up the chain  ──►  screen shows data
```

The contract (the exact JSON shape) is already written in `src/types/index.ts`:

- `PaginatedResponse<T>` = `{ data: T[], meta: { page, pageSize, total, totalPages } }`
- Every domain type: `User`, `Workspace`, `WorkspaceMember`, `Project`, `Task`, `Comment`,
  `Attachment`, `Notification`, `ActivityLog`.

If your backend returns exactly these shapes, **you do not need to touch the service files**.

---

## Part 2 — Build order at a glance

Do these in order. Do not skip ahead.

| # | Step | Why it comes here |
| --- | --- | --- |
| 0 | [Learn before you build](#before-you-start--learning-path) | Learn just enough HTTP, TypeScript, SQL, auth, and Docker to avoid guessing |
| 1 | Backend REST API | Nothing can save data without it |
| 2 | PostgreSQL schema | The API needs real tables to store data |
| 3 | Authentication | Real users must log in before sharing data |
| 4 | Contract integration | Confirm frontend types match real responses |
| 5 | Finish unfinished UI | Some features have services but no screens |
| 6 | Automated tests | Protect what you built from breaking |
| 7 | Lint, format, CI | Keep code clean and check it automatically |
| 8 | Error boundary + accessibility | Make the app safe and usable for everyone |
| 9 | Deployment | Put frontend + API + database online |
| 10 | Optional enhancements | Nice-to-have features after the core works |

---

# Step 1 — Backend REST API (build this first)

### Simple goal
Create a server program that answers the HTTP requests the frontend already sends.

### Why you need it
Every screen loads and saves through `src/services/`. With no server, the app only shows empty or
error states. This is the single most important step.

### Learn while building this step

- **Open first:** [workspaceService.ts](./src/services/workspaceService.ts) and
  [src/types/index.ts](./src/types/index.ts). Write the exact URL and fields of `GET /workspaces`.
- **Watch/read:** [REST APIs in 100 Seconds](https://www.youtube.com/watch?v=-MTSQjw5DrM), then
  [Express routing](https://expressjs.com/en/guide/routing.html) and
  [MDN status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status).
- **Tiny practice:** Build only `GET /api/health` and `GET /api/workspaces`. Do not add the other
  routes yet.
- **Verify:** `curl -i http://localhost:3000/api/workspaces` returns `200` and a body shaped like
  `PaginatedResponse<Workspace>`.
- **Then continue:** Add one endpoint at a time using the same pattern.

### Your learn-build loop for Step 1

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 1](#complete-code-to-write-and-understand--step-1) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 2](#step-2--postgresql-database-and-schema).

### What to add
A REST API. You can use **Node.js + Express** (easiest to learn), Fastify, or NestJS. Any language
is fine as long as it speaks JSON over HTTP.

Suggested folder (next to `src/`, not inside it):

```
server/
  src/
    index.ts            # starts the server, listens on a port
    routes/             # one file per feature (workspaces, projects, tasks...)
    controllers/        # functions that handle each request
    db.ts               # database connection (added in Step 2)
    middleware/         # error handler, auth (added in Step 3)
  package.json
  .env                  # PORT, DATABASE_URL, JWT_SECRET
```

### The exact endpoints the frontend calls
Your backend must implement these. They are taken directly from `src/services/`.

**Workspaces** (`workspaceService.ts`)
```
GET    /workspaces
POST   /workspaces
GET    /workspaces/:id
PATCH  /workspaces/:id
GET    /workspaces/:id/members
POST   /workspaces/:id/members/invitations
```

**Members** (`memberService.ts`)
```
GET    /workspaces/:id/members?search=...
PATCH  /workspaces/:id/members/:memberId      # change role
DELETE /workspaces/:id/members/:memberId
```

**Projects** (`projectService.ts`)
```
GET    /workspaces/:id/projects?search=&status=&page=&pageSize=
POST   /workspaces/:id/projects
GET    /projects/:id
PATCH  /projects/:id
DELETE /projects/:id
```

**Tasks** (`taskService.ts`)
```
GET    /projects/:id/tasks
POST   /projects/:id/tasks
PATCH  /tasks/:id
DELETE /tasks/:id
```

**Files** (`fileService.ts`) — note the upload is `multipart/form-data`
```
GET    /projects/:id/files
POST   /projects/:id/files        # accepts a file field named "file"
DELETE /files/:id
```

**Comments** (`commentService.ts`)
```
GET    /tasks/:id/comments
POST   /tasks/:id/comments
PATCH  /comments/:id
DELETE /comments/:id
```

**Notifications** (`notificationService.ts`)
```
GET    /notifications?page=1
PATCH  /notifications/:id         # body: { read: true }
```

**Current user** (`userService.ts`)
```
GET    /users/me
PATCH  /users/me
```

**Dashboard** (`dashboardService.ts`)
```
GET    /workspaces/:id/dashboard
```

### Response shapes you must return
Return **exactly** the TypeScript shapes in `src/types/index.ts`. Two rules matter most:

1. **Lists** return `PaginatedResponse<T>`:
   ```json
   {
     "data": [ { "id": "p1", "name": "Website redesign", "...": "..." } ],
     "meta": { "page": 1, "pageSize": 20, "total": 1, "totalPages": 1 }
   }
   ```
2. **Single items** return the object itself (not wrapped):
   ```json
   { "id": "p1", "workspaceId": "w1", "name": "Website redesign", "status": "active", "...": "..." }
   ```

Dashboard returns the `DashboardData` shape from `src/services/dashboardService.ts`:
```json
{
  "totals": { "projects": 3, "myTasks": 7, "completedTasks": 2, "overdueTasks": 1 },
  "recentProjects": [],
  "recentActivity": [],
  "taskStatusCounts": { "todo": 4, "in_progress": 2, "in_review": 1, "completed": 2 }
}
```

### Errors
When something fails, return a JSON body with a `message` (and optionally `errors` for form
fields). `src/services/api.ts` already reads these:

```json
{ "message": "Project name is required", "errors": { "name": "Required" } }
```

### How to connect it
1. Create `server/` and start it on a port, e.g. `3000`, with routes under `/api`.
2. In the frontend `.env` (copy from `.env.example`), set:
   ```bash
   VITE_API_BASE_URL=http://localhost:3000/api
   ```
3. Restart `npm run dev`. The app will now try to load real data.

### Done when
`GET http://localhost:3000/api/workspaces` returns valid JSON, and the Dashboard/Projects pages
stop showing "cannot reach server".

### Resources for this step
- **HTTP request methods** — [MDN: HTTP methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- **HTTP status codes** — [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
- **Express starter** — [Installing Express](https://expressjs.com/en/starter/installing.html)
- **Express routes** — [Express routing guide](https://expressjs.com/en/guide/routing.html)
- **Express middleware** — [Express middleware guide](https://expressjs.com/en/guide/using-middleware.html)
- **Fastify (alternative)** — [Fastify documentation](https://fastify.dev/docs/latest/)
- **NestJS (alternative)** — [NestJS documentation](https://docs.nestjs.com/)
- **Node.js basics** — [Node.js learn](https://nodejs.org/en/learn)
- **CORS** (frontend on `5170`, API on `3000`) — [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- **File uploads** — [MDN: FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData)

**Short videos**
- **HTTP methods** — [HTTP methods in 3 minutes](https://www.youtube.com/watch?v=5-RAoT5Ko4M)
- **HTTP status codes** — [HTTP status codes in 5 minutes](https://www.youtube.com/watch?v=qmpUfWN7hh4)
- **REST APIs + Express** — [RESTful APIs in 100 Seconds](https://www.youtube.com/watch?v=-MTSQjw5DrM)
- **CORS** — [CORS in 100 Seconds](https://www.youtube.com/watch?v=4KHiSt0oLJ0)

### Complete code to write and understand — Step 1

#### 1. `server/package.json`

**Add:** set `type: module`. Scripts: `dev: tsx watch src/index.ts`, `build: tsc`, `start: node dist/index.js`. Runtime dependencies: `express`, `cors`, `dotenv`, `multer`. Dev dependencies: `typescript`, `tsx`, `@types/express`, `@types/cors`, `@types/node`.

**Understand:** `tsx watch` runs TypeScript directly and restarts on change. `tsc` emits JavaScript into `dist/`. `node dist/index.js` runs the compiled app.

#### 2. `server/.env`

```
PORT=3000
CLIENT_URL=http://localhost:5170
DATABASE_URL=
JWT_SECRET=
```

**Understand:** `dotenv/config` loads these into `process.env`. `PORT` is the API port. `CLIENT_URL` is the allowed browser origin. `DATABASE_URL` is used in Step 2. `JWT_SECRET` is used in Step 3. Keep this file out of git.

#### 3. `server/src/index.ts` — full file

```ts
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import workspaces from './routes/workspaces.js'
import projects from './routes/projects.js'
import tasks from './routes/tasks.js'
import files from './routes/files.js'
import comments from './routes/comments.js'
import notifications from './routes/notifications.js'
import users from './routes/users.js'
import dashboard from './routes/dashboard.js'
import health from './routes/health.js'
import errorHandler from './middleware/errorHandler.js'

const app = express()
app.use(cors({ origin: process.env['CLIENT_URL'] }))
app.use(express.json())
app.use('/api', workspaces, projects, tasks, files, comments, notifications, users, dashboard, health)
app.use(errorHandler)
app.listen(Number(process.env['PORT']) || 3000)
```

**Understand:** `express()` creates the app. `cors` allows the Vite origin. `express.json()` fills `req.body`. `app.use('/api', ...)` adds the `/api` prefix. The error handler must come after all routes. `app.listen` starts the server.

#### 4. `server/src/middleware/errorHandler.ts`

```ts
import type { ErrorRequestHandler } from 'express'

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const status = typeof error.status === 'number' && error.status >= 400 && error.status < 600
    ? error.status
    : 500
  res.status(status).json({
    message: error.message || 'Something went wrong',
    errors: error.errors,
  })
}
export default errorHandler
```

**Understand:** four parameters make it an error middleware. The `400-599` check blocks invalid statuses. The keys match the frontend error reader.

#### 5. One endpoint from zero — `GET /api/workspaces`

Data layer in `server/src/db.ts`:

```ts
export const listWorkspaces = async () => [{
  id: 'w1',
  name: 'TeamFlow',
  slug: 'teamflow',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}]
```

Controller in `server/src/controllers/workspaceController.ts`:

```ts
import type { RequestHandler } from 'express'
import { listWorkspaces } from '../db.js'

export const list: RequestHandler = async (_req, res, next) => {
  try {
    const data = await listWorkspaces()
    res.json({ data, meta: { page: 1, pageSize: data.length, total: data.length, totalPages: 1 } })
  } catch (error) {
    next(error)
  }
}
```

Router in `server/src/routes/workspaces.ts`:

```ts
import { Router } from 'express'
import { list } from '../controllers/workspaceController.js'

const router = Router()
router.get('/workspaces', list)
export default router
```

**Verify:**

```
curl http://localhost:3000/api/workspaces
```

**Understand:** request enters `index.ts`, matches the router, runs the controller, calls the data layer, returns JSON. This is the pattern for all 30 endpoints.

#### 6. Controller patterns for every other endpoint

Always `import type { RequestHandler } from 'express'` and use `try/catch` with `next(error)`.

Get one:

```ts
export const getOne: RequestHandler = async (req, res, next) => {
  try {
    const id = req.params['id']
    if (!id) return void res.status(400).json({ message: 'Missing id' })
    const item = await findById(id)
    if (!item) return void res.status(404).json({ message: 'Not found' })
    res.json(item)
  } catch (error) {
    next(error)
  }
}
```

Create:

```ts
export const create: RequestHandler = async (req, res, next) => {
  try {
    const { name } = req.body
    if (typeof name !== 'string' || name.trim() === '') {
      return void res.status(422).json({ message: 'Validation failed', errors: { name: 'Required' } })
    }
    res.status(201).json(await insert({ name }))
  } catch (error) {
    next(error)
  }
}
```

Update and delete:

```ts
res.json(await update(id, req.body))
res.status(204).end()
```

Paginated list:

```ts
const page = Math.max(Number(req.query['page']) || 1, 1)
const pageSize = Math.max(Number(req.query['pageSize']) || 20, 1)
const [data, total] = await Promise.all([findMany(page, pageSize), count()])
res.json({ data, meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } })
```

Upload:

```ts
import multer from 'multer'
const upload = multer({ dest: 'uploads/', limits: { fileSize: 10 * 1024 * 1024 } })
router.post('/projects/:id/files', upload.single('file'), uploadFile)
```

**Understand:** `req.params` reads URL variables, `req.query` reads the query string, `req.body` reads JSON, `req.file` is added by multer. `return void res...` stops the function after sending a response. `next(error)` sends failures to the error handler.

#### 7. All endpoint groups to implement

Use [Step 1 above](#step-1--backend-rest-api-build-this-first) for the full response shapes. The paths come from these services:

- [workspaceService.ts](./src/services/workspaceService.ts): `GET/POST /workspaces`, `GET/PATCH /workspaces/:id`, `GET /workspaces/:id/members`, `POST /workspaces/:id/members/invitations`
- [memberService.ts](./src/services/memberService.ts): `GET /workspaces/:id/members?search=`, `PATCH/DELETE /workspaces/:id/members/:memberId`
- [projectService.ts](./src/services/projectService.ts): `GET/POST /workspaces/:id/projects`, `GET/PATCH/DELETE /projects/:id`
- [taskService.ts](./src/services/taskService.ts): `GET/POST /projects/:id/tasks`, `PATCH/DELETE /tasks/:id`
- [fileService.ts](./src/services/fileService.ts): `GET/POST /projects/:id/files`, `DELETE /files/:id`
- [commentService.ts](./src/services/commentService.ts): `GET/POST /tasks/:id/comments`, `PATCH/DELETE /comments/:id`
- [notificationService.ts](./src/services/notificationService.ts): `GET /notifications`, `PATCH /notifications/:id`
- [userService.ts](./src/services/userService.ts): `GET/PATCH /users/me`
- [dashboardService.ts](./src/services/dashboardService.ts): `GET /workspaces/:id/dashboard`
- New: `GET /health` for deployment checks.

#### 8. Connect frontend and verify

Root `.env`: `VITE_API_BASE_URL=http://localhost:3000/api`. Restart `npm run dev`.

```
curl http://localhost:3000/api/health
curl http://localhost:3000/api/workspaces
curl http://localhost:3000/api/workspaces/w1
curl -X POST http://localhost:3000/api/workspaces -H 'Content-Type: application/json' -d '{"name":"New"}'
curl 'http://localhost:3000/api/workspaces/w1/projects?page=1&pageSize=10'
```

**Done when:** every endpoint returns the exact shape from [src/types/index.ts](./src/types/index.ts), errors are `{ message, errors? }`, and pages stop saying `not connected`.

**Next:** [Step 2](#step-2--postgresql-database-and-schema).

### Create this architecture yourself

To design this layer on your own, decide **jobs**, not files:

| Job | Lives in | Allowed to know |
| --- | --- | --- |
| Start the process, set port, mount middleware | `index.ts` | config, routers |
| Match URL + method to a handler | `routes/*.ts` | controllers |
| Validate input, shape response, choose status code | `controllers/*.ts` | request/response, data layer |
| Read/write data | `db.ts` (later `repositories/*.ts`) | database only |
| Convert errors to JSON | `middleware/errorHandler.ts` | error objects |

The dependency arrow only points one way: `index → routes → controllers → data`. If a controller
imports a router, or a route talks to the database directly, the boundary is broken.

Build it yourself in this order:

1. Copy the endpoint list from `src/services/` into a plain text file; that is your requirement list.
2. Group endpoints by resource (workspaces, projects, tasks...) — each group becomes one router file.
3. Write one controller function per endpoint before writing any database code; return valid fake
   JSON so you can test the HTTP layer alone.
4. Add shared middleware last (JSON parsing, CORS, error handler). The error handler is always
   mounted after all routes.
5. Add `GET /api/health` returning `{ "status": "ok" }` so deployment (Step 9) has something to ping.

Variations: Fastify calls routers "plugins" and NestJS calls controllers "modules", but the same
four jobs exist. If you can swap Express for Fastify by editing only `index.ts` and the route files,
your architecture is clean.

---

# Step 2 — PostgreSQL database and schema

### Simple goal
Give the API a permanent place to store data (so it survives a restart).

### Why you need it
Step 1's API needs somewhere to read and write. In-memory arrays disappear when the server stops.
PostgreSQL is the database named in `README.md`.

### Learn while building this step

- **Open first:** [src/types/index.ts](./src/types/index.ts). Copy the fields for `Workspace`,
  `Project`, and `Task` into a scratch table before touching `schema.prisma`.
- **Watch/read:** [SQL in 100 Seconds](https://www.youtube.com/watch?v=zsjvFFKOm3c),
  [Prisma in 100 Seconds](https://www.youtube.com/watch?v=rLRIB6AF2Dg), then
  [Prisma Migrate](https://www.prisma.io/docs/orm/prisma-migrate).
- **Tiny practice:** Model only `users`, `workspaces`, `projects`, and `tasks` first. Run the first
  migration and seed one workspace.
- **Verify:** `npx prisma migrate status` is clean and the Step 1 endpoint returns the seeded
  workspace with its `id` still a string.
- **Then continue:** Add the remaining tables with new migrations, never by editing the first one.

### Your learn-build loop for Step 2

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 2](#complete-code-to-write-and-understand--step-2) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 3](#step-3--authentication-and-sessions).

### What to add
Tables for every record the UI references, and a way to create them (migrations).

Suggested tables and their important columns:

| Table | Key columns |
| --- | --- |
| `users` | id, name, email (unique), password_hash, avatar_url, job_title, timezone, created_at |
| `workspaces` | id, name, slug (unique), description, logo_url, created_at, updated_at |
| `workspace_members` | id, workspace_id, user_id, role (`owner`/`admin`/`member`/`viewer`), status (`active`/`invited`/`suspended`), joined_at |
| `projects` | id, workspace_id, name, key, description, status, start_date, deadline, created_at, updated_at |
| `project_members` | project_id, workspace_member_id |
| `tasks` | id, project_id, title, description, status, priority, assignee_id, reporter_id, due_date, position, created_at, updated_at |
| `comments` | id, task_id, author_id, body, created_at, updated_at |
| `attachments` | id, project_id, task_id, filename, mime_type, size_bytes, uploaded_by, uploaded_at, download_url |
| `notifications` | id, user_id, type, title, body, read_at, created_at |
| `activity_logs` | id, actor_id, action, resource_type, resource_id, created_at |

### Files/code to create
Pick one approach:

**Option A — Prisma (recommended for beginners)**
```
server/prisma/schema.prisma      # describe tables in Prisma's own language
server/prisma/migrations/        # generated SQL history
server/prisma/seed.ts            # optional starter data
server/src/db.ts                 # new PrismaClient()
```
Commands: `npx prisma migrate dev --name init`, `npx prisma generate`.

**Option B — Raw SQL**
```
server/migrations/001_init.sql   # CREATE TABLE statements
server/src/db.ts                 # pg Pool connection using DATABASE_URL
```

### How it fits together
Your routes from Step 1 stop returning fake arrays and start calling the database, e.g.
`SELECT * FROM projects WHERE workspace_id = $1`.

### Done when
You can restart the server and the data you created is still there, and `psql`/Prisma Studio shows
the tables with correct rows.

### Resources for this step
- **PostgreSQL tutorial** — [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- **Creating tables (DDL)** — [PostgreSQL DDL](https://www.postgresql.org/docs/current/ddl.html)
- **`CREATE TABLE` reference** — [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
- **Foreign keys** — [PostgreSQL foreign keys tutorial](https://www.postgresql.org/docs/current/tutorial-fk.html)
- **Prisma (Option A)** — [Prisma getting started](https://www.prisma.io/docs/getting-started)
- **Prisma schema** — [Prisma schema overview](https://www.prisma.io/docs/orm/prisma-schema/overview)
- **Migrations** — [Prisma Migrate](https://www.prisma.io/docs/orm/prisma-migrate)
- **Raw SQL with `pg` (Option B)** — [node-postgres documentation](https://node-postgres.com/)

**Short videos**
- **SQL** — [SQL in 100 Seconds](https://www.youtube.com/watch?v=zsjvFFKOm3c)
- **PostgreSQL** — [PostgreSQL in 100 Seconds](https://www.youtube.com/watch?v=n2Fluyr3lbc)
- **Prisma** — [Prisma in 100 Seconds](https://www.youtube.com/watch?v=rLRIB6AF2Dg)

### Complete code to write and understand — Step 2

#### 1. Add packages

```
npm install @prisma/client
npm install -D prisma
```

**Understand:** Prisma turns a schema file into a typed client. It also creates migration SQL.

#### 2. `server/prisma/schema.prisma` — start with these models

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
generator client {
  provider = "prisma-client-js"
}
model User {
  id String @id @default(uuid())
  name String
  email String @unique
  passwordHash String @map("password_hash")
  createdAt DateTime @default(now()) @map("created_at")
  workspaces WorkspaceMember[]
  @@map("users")
}
model Workspace {
  id String @id @default(uuid())
  name String
  slug String @unique
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")
  members WorkspaceMember[]
  projects Project[]
  @@map("workspaces")
}
model WorkspaceMember {
  id String @id @default(uuid())
  workspaceId String @map("workspace_id")
  workspace Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  userId String @map("user_id")
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  role String @default("member")
  status String @default("active")
  joinedAt DateTime? @map("joined_at")
  projects ProjectMember[]
  @@map("workspace_members")
}
model Project {
  id String @id @default(uuid())
  workspaceId String @map("workspace_id")
  workspace Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  name String
  status String @default("planning")
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")
  members ProjectMember[]
  @@map("projects")
}
model ProjectMember {
  projectId String @map("project_id")
  workspaceMemberId String @map("workspace_member_id")
  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  workspaceMember WorkspaceMember @relation(fields: [workspaceMemberId], references: [id], onDelete: Cascade)
  @@id([projectId, workspaceMemberId])
  @@map("project_members")
}
```

Then add `Task`, `Comment`, `Attachment`, `Notification`, and `ActivityLog` with the same pattern: string `id`, foreign key plus `@relation`, scalar fields matching [src/types/index.ts](./src/types/index.ts), `createdAt`, and `@@map` to snake_case.

**Understand:** `@id @default(uuid())` gives string IDs. `@unique` prevents duplicate emails and slugs. `@relation` is a foreign key. `@map` maps camelCase TS names to snake_case SQL columns. `DateTime` becomes an ISO 8601 string in JSON.

#### 3. Map `Project.memberIds` correctly

The frontend expects `memberIds` on a project. Store the relation in `project_members`, then shape the response in the controller:

```ts
const rows = await db.project.findMany({ where: { workspaceId }, include: { members: true } })
const data = rows.map(p => ({
  id: p.id,
  workspaceId: p.workspaceId,
  name: p.name,
  status: p.status,
  memberIds: p.members.map(m => m.workspaceMemberId),
  createdAt: p.createdAt.toISOString(),
  updatedAt: p.updatedAt.toISOString(),
}))
```

**Understand:** these are workspace-membership IDs, not user IDs. This matches `ProjectForm.tsx` and `ProjectMembersPanel.tsx`.

#### 4. Migrations, seed, and data layer

```
npx prisma migrate dev --name init
npx prisma generate
```

`server/prisma/seed.ts` uses `upsert`, not `create`, so it can run twice safely. Wire it in `server/package.json` as `prisma.seed = 'tsx prisma/seed.ts'`.

Replace `server/src/db.ts`:

```ts
import { PrismaClient } from '@prisma/client'
export const db = new PrismaClient()
export default db
```

**Understand:** one shared client is better than one client per request. Never edit an applied migration; create a new one for changes.

Raw SQL alternative: `pg.Pool` with `WHERE workspace_id = $1`. Never concatenate user input into SQL.

**Done when:** create a project, restart the server, and the project is still there.

**Next:** [Step 3](#step-3--authentication-and-sessions).

### Create this architecture yourself

Design the data layer as the only place that knows table names:

- **Contract first.** Read `src/types/index.ts` and write the model fields to match it exactly,
  including optional (`?`) fields. A field that the UI never receives should not be required here.
- **One table, one model, one repository.** If controllers grow SQL or Prisma calls, move them into
  `server/src/repositories/projectRepository.ts` with functions like `list`, `findById`, `create`.
  Controllers then only handle HTTP.
- **Migrations are history.** Never edit an applied migration; create a new one. That is how you can
  rebuild the same database on a teammate's machine or in Step 9's server.
- **Index what you filter.** `workspace_id`, `project_id`, and `task_id` are used in almost every
  `WHERE` clause, so add indexes on the foreign keys you query most.
- **Keep IDs as strings.** UUID/string IDs match the frontend's `ID = string`; using numeric
  auto-increment ids here would force changes in every service file.

Check your design with this question: can you delete the database, run one migrate command plus one
seed command, and get byte-for-byte the same API responses? If yes, the schema layer is correct.

---

# Step 3 — Authentication and sessions

### Simple goal
Let people create an account, log in, and prove who they are on every request.

### Why you need it
`README.md` states the frontend currently has **no login, registration, or token handling**. Before
multiple people can safely share workspaces, the server must know who is asking.

### Learn while building this step

- **Open first:** [api.ts](./src/services/api.ts) and [src/types/index.ts](./src/types/index.ts).
  Find the error shape and decide where the token will be attached.
- **Watch/read:** [JWT explained](https://www.youtube.com/watch?v=qFW98rxZqCo),
  [password hashing with bcrypt](https://www.youtube.com/watch?v=esa_t_-PJ6A), then
  [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).
- **Tiny practice:** Implement `POST /auth/register`, `POST /auth/login`, and `GET /auth/me` only.
  Do not add refresh yet.
- **Verify:** Login returns a token; `/auth/me` with `Authorization: Bearer ...` returns the user;
  `/auth/me` without a token returns `401`.
- **Then continue:** Add `ProtectedRoute`, `AuthContext`, and the Axios interceptors.

### Your learn-build loop for Step 3

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 3](#complete-code-to-write-and-understand--step-3) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 4](#step-4--api-contract-integration-pass).

### What to add

**Backend endpoints**
```
POST /auth/register   # name, email, password
POST /auth/login      # email, password  -> returns token (or sets a cookie)
POST /auth/refresh    # gives a new token before the old one expires
GET  /auth/me         # returns the logged-in user
```

Store passwords **hashed** (bcrypt/argon2). Never store plain passwords. Use JWT access tokens or
secure session cookies. Every other endpoint should check the token and reject anonymous requests
with `401`.

**Frontend files to create/change**
```
src/services/authService.ts        # login / register / refresh / me calls
src/context/AuthContext.tsx        # holds current user + token, exposes login/logout
src/pages/auth/LoginPage.tsx       # email + password form
src/pages/auth/RegisterPage.tsx    # sign-up form
src/components/auth/ProtectedRoute.tsx   # redirects to /login when not signed in
src/App.tsx                        # wrap private routes with <ProtectedRoute>
src/services/api.ts                # request interceptor: attach "Authorization: Bearer <token>"
                                   # response interceptor: on 401, try refresh or send to /login
src/main.tsx                       # wrap the app in <AuthProvider>
```

### How it fits together
1. User logs in on `LoginPage`.
2. `authService.login` calls `POST /auth/login`, gets a token.
3. `AuthContext` stores it and `api.ts` attaches it to every later request.
4. `ProtectedRoute` keeps logged-out users out of `/`, `/projects`, etc.

### Done when
You cannot open `/projects` without logging in; after login the pages load; refreshing the browser
keeps you logged in; logging out returns you to `/login`.

### Resources for this step
- **What a JWT is** — [JWT introduction](https://jwt.io/introduction)
- **Password storage rules** — [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- **bcrypt for Node.js** — [node.bcrypt.js](https://github.com/kelektiv/node.bcrypt.js)
- **argon2 for Node.js** — [node-argon2](https://github.com/ranisalt/node-argon2)
- **Attaching tokens / handling 401** — [Axios interceptors](https://axios-http.com/docs/interceptors)
- **Auth context state** — [React: passing data with context](https://react.dev/learn/passing-data-deeply-with-context)
- **Protected routes** — [React Router routing guide](https://reactrouter.com/start/declarative/routing)
- **Cookies vs tokens and CORS** — [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

**Short videos**
- **JWT** — [Secure API auth with JWT in under 3 minutes](https://www.youtube.com/watch?v=qFW98rxZqCo)
- **bcrypt / password hashing** — [Password hashing with bcrypt in Node.js](https://www.youtube.com/watch?v=esa_t_-PJ6A)
- **Axios interceptors** — [Axios interceptors explained](https://www.youtube.com/watch?v=6Cdown9CLNU)
- **React context** — [React Context in 7 minutes](https://www.youtube.com/watch?v=YcWgHKH_BCg)

### Complete code to write and understand — Step 3

#### 1. Backend files

Add `server/src/routes/auth.ts`, `server/src/controllers/authController.ts`, `server/src/utils/password.ts`, `server/src/utils/token.ts`, and `server/src/middleware/requireAuth.ts`. Endpoints: `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `GET /auth/me`.

`server/src/utils/password.ts`:

```ts
import bcrypt from 'bcryptjs'
export const hash = (plain: string) => bcrypt.hash(plain, 12)
export const compare = (plain: string, stored: string) => bcrypt.compare(plain, stored)
```

If your installed version has no types, add `@types/bcryptjs`. If it already has types, skip that package.

`server/src/utils/token.ts`:

```ts
import jwt from 'jsonwebtoken'
const secret = process.env['JWT_SECRET']
if (!secret) throw new Error('JWT_SECRET is missing')
export const sign = (userId: string) => jwt.sign({ sub: userId }, secret, { expiresIn: '15m' })
export const verify = (token: string) => jwt.verify(token, secret) as { sub: string }
```

Install `jsonwebtoken` and `@types/jsonwebtoken`.

`server/src/middleware/requireAuth.ts`:

```ts
import type { RequestHandler } from 'express'
import { verify } from '../utils/token.js'

declare global {
  namespace Express {
    interface Request { user?: { id: string } }
  }
}

export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) return void res.status(401).json({ message: 'Sign in required' })
  try {
    req.user = { id: verify(header.slice(7)).sub }
    next()
  } catch {
    res.status(401).json({ message: 'Invalid token' })
  }
}
```

**Understand:** hashing is one-way. JWT is signed. The server reads identity from the verified token, never from a client-sent user ID or role. Mount `requireAuth` on all other routers.

#### 2. Frontend files

Add `src/services/authService.ts`, `src/context/AuthContext.tsx`, `src/pages/auth/LoginPage.tsx`, `src/pages/auth/RegisterPage.tsx`, `src/components/auth/ProtectedRoute.tsx`. Change `src/App.tsx` and `src/main.tsx`.

Request interceptor in `src/services/api.ts`:

```ts
api.interceptors.request.use(config => {
  const token = localStorage.getItem('teamflow.token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
```

**Understand:** `AuthContext` is the only file that stores the token. The interceptor attaches it to every request. A response interceptor should refresh once on 401 and then retry, with a flag to prevent a loop.

**Done when:** logged out cannot open `/projects`; refresh keeps the session; logout returns to `/login`.

**Next:** [Step 4](#step-4--api-contract-integration-pass).

### Create this architecture yourself

Authentication is a **cross-cutting concern**: many layers need it, but only one layer should own it.

| Concern | Owner | Rule |
| --- | --- | --- |
| Hashing, signing, verifying | server utilities | never in a controller or component |
| Who is allowed | `requireAuth` middleware | runs before any protected controller |
| Token storage and current user | `AuthContext` | only this file reads/writes the token |
| Attaching the token | `api.ts` interceptor | no page or component does it |
| Blocking anonymous pages | `ProtectedRoute` | wraps routes, not individual buttons |

Design it yourself with this sequence: pick where the secret lives (`JWT_SECRET` in server `.env`
only) → decide the token carrier (header or cookie) → write the server middleware that enforces it →
write the client context that holds the result → let the HTTP client attach it automatically → wrap
routes last. Adding auth from the outside in this order means you never have to edit every page.

Two rules keep the design safe: the server never trusts a client-sent role or user ID (it reads them
from the verified token), and the frontend never treats a token as proof of permission — it only uses
it to decide what to render; the server still returns 403 for forbidden actions.

---

# Step 4 — API contract integration pass

### Simple goal
Make sure the frontend and backend agree on every field, exactly.

### Why you need it
The types and services were written **before** the backend existed. Small mismatches (a date as a
number, `memberIds` vs `member_ids`, a missing `progress`) cause silent bugs.

### Learn while building this step

- **Open first:** [src/types/index.ts](./src/types/index.ts), one file in `src/services/`, and a real
  `curl` response from your running API. Put them side by side.
- **Watch/read:** [OpenAPI explained](https://www.youtube.com/watch?v=pRS9LRBgjYg), then the
  [OpenAPI spec](https://spec.openapis.org/oas/latest.html) and
  [Swagger Editor](https://editor.swagger.io/).
- **Tiny practice:** Write the full documentation for `GET /workspaces`: path, query parameters,
  request body if any, success response, and one error response.
- **Verify:** Every URL in `src/services/` exists in the document and each list response matches
  `PaginatedResponse<T>` exactly.
- **Then continue:** Fix only real mismatches; do not “improve” the frontend types by guessing.

### Your learn-build loop for Step 4

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 4](#complete-code-to-write-and-understand--step-4) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 5](#step-5--finish-the-unfinished-ui-modules).

### What to add
1. **An OpenAPI file** describing every endpoint, request body and response:
   ```
   docs/openapi.yaml
   ```
   You can write it by hand or generate it from your server.
2. **A review of each service** in `src/services/` against the real responses.
3. **Updates where needed**:
   - `src/types/index.ts` — fix field names/types.
   - `src/services/*.ts` — adjust paths, params, or unwrap logic.
   - Remove or make optional any field the backend does not return (e.g. `progress`,
     `downloadUrl`).

### Special checks from the existing README
- Dates must be **ISO 8601 strings** (e.g. `2026-01-31T10:00:00Z`).
- Return `progress` only if the backend calculates it; the UI shows "No data" otherwise.
- Return `downloadUrl` only when download is actually supported.
- `Project.memberIds` must contain **workspace-membership IDs**. If your API uses project-membership
  IDs, adapt `src/components/projects/ProjectMembersPanel.tsx` and
  `src/components/projects/ProjectForm.tsx`.

### Done when
Every page loads real data with no console errors, and creating/editing/deleting works end to end.

### Resources for this step
- **OpenAPI specification** — [OpenAPI spec (latest)](https://spec.openapis.org/oas/latest.html)
- **Try and validate your spec** — [Swagger Editor](https://editor.swagger.io/)
- **TypeScript interfaces and types** — [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- **Matching database fields to the contract** — [Prisma schema overview](https://www.prisma.io/docs/orm/prisma-schema/overview)

**Short videos**
- **OpenAPI** — [REST API and OpenAPI explained in 9 minutes](https://www.youtube.com/watch?v=pRS9LRBgjYg)
- **TypeScript types** — [TypeScript in 100 Seconds](https://www.youtube.com/watch?v=zQnBQ4tB3ZA)

### Complete code to write and understand — Step 4

Add `docs/openapi.yaml`:

```yaml
openapi: '3.0.3'
info:
  title: 'TeamFlow API'
  version: '1.0.0'
servers:
  - url: 'http://localhost:3000/api'
paths:
  /workspaces:
    get:
      responses:
        '200':
          description: 'Paginated workspaces'
```

Then check every real response against [src/types/index.ts](./src/types/index.ts):

- ISO 8601 dates.
- `progress` only when calculated.
- `downloadUrl` only when supported.
- `{ message, errors? }` on errors.
- `memberIds` = workspace membership IDs.
- `{ read: true }` becomes `readAt`.

**Done when:** no page has console errors and CRUD works end to end.

**Next:** [Step 5](#step-5--finish-the-unfinished-ui-modules).

### Create this architecture yourself

Pick one **source of truth** and make everything else derive from it:

- **Contract-first:** write OpenAPI, generate TypeScript types with a tool such as `openapi-typescript`,
  and generate server stubs. Good when frontend and backend are built by different people.
- **Code-first:** keep `src/types/index.ts` as the source of truth, write OpenAPI by hand from it, and
  add a CI check that fails when they drift. Good for this small project.

Whatever you choose, the dependency arrow is `contract → types → services → components`. No page may
contain a URL string; no service may reshape data silently. To audit your own design, run one page,
copy the network response, and check it against the interface field by field — if a required field is
missing or named differently, the contract is not aligned yet.

---

# Step 5 — Finish the unfinished UI modules

### Simple goal
Build the screens for features that already have a service but no visible UI.

### Why you need it
Some capabilities exist in code but users cannot reach them. This step turns them on.

### Learn while building this step

- **Open first:** [TEAMFLOW_WIREFRAME_AND_FLOW.md](./TEAMFLOW_WIREFRAME_AND_FLOW.md),
  [commentService.ts](./src/services/commentService.ts), and
  [SettingsPage.tsx](./src/pages/settings/SettingsPage.tsx).
- **Watch/read:** [`useState` in 100 Seconds](https://www.youtube.com/watch?v=2wKS55_rkqI),
  [React context in 7 minutes](https://www.youtube.com/watch?v=YcWgHKH_BCg), and the existing
  `useAsyncData` hook in `src/hooks/`.
- **Tiny practice:** Render `CommentsPanel` with a fake `taskId`, add one comment, then edit it.
- **Verify:** The new comment survives a page refresh and the Settings toggles keep their saved
  values after reload.
- **Then continue:** Add password/account forms only after Step 3 auth is working.

### Your learn-build loop for Step 5

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 5](#complete-code-to-write-and-understand--step-5) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 6](#step-6--automated-tests).

### What to add

**5a. Task comments**
- The service already exists: `src/services/commentService.ts`.
- Create `src/components/tasks/CommentsPanel.tsx` — list comments, add a comment, edit, delete.
- Render it inside `src/components/tasks/TaskModal.tsx`.

**5b. Notification preferences**
- Add backend endpoints (e.g. `GET/PATCH /users/me/notification-preferences`).
- Add a service call in `src/services/userService.ts` (or a new file).
- Enable the disabled toggles in `src/pages/settings/SettingsPage.tsx`.

**5c. Account and security settings**
- After Step 3, replace the "unavailable / coming soon" placeholders in
  `src/pages/settings/SettingsPage.tsx` with real forms: change password, email, sessions.

### How it fits together
This is mostly frontend work: a form calls a service, the service calls the API, the list refreshes.
Follow the existing pattern in `FilesPanel.tsx` or `TasksPanel.tsx`.

### Done when
You can comment on a task, save notification preferences, and change your password — all persisted
after a page refresh.

### Resources for this step
- **`useState` for forms** — [React `useState`](https://react.dev/reference/react/useState)
- **Sharing state like `WorkspaceContext`** — [React: passing data with context](https://react.dev/learn/passing-data-deeply-with-context)
- **Route-driven screens** — [React Router routing guide](https://reactrouter.com/start/declarative/routing)
- **Existing pattern to copy** — read `src/components/files/FilesPanel.tsx` and `src/hooks/useAsyncData.ts`

**Short videos**
- **`useState`** — [Learn useState in 10 minutes](https://www.youtube.com/watch?v=2wKS55_rkqI)
- **Context** — [React Context in 7 minutes](https://www.youtube.com/watch?v=YcWgHKH_BCg)
- **React Router** — [React Router in 10 minutes](https://www.youtube.com/watch?v=hbeMQ7jqyXM)

### Complete code to write and understand — Step 5

Create `src/components/tasks/CommentsPanel.tsx`:

```tsx
import { useAsyncData } from '../../hooks/useAsyncData'
import { commentService } from '../../services/commentService'
import { ErrorState } from '../common/ErrorState'
import { Spinner } from '../common/Spinner'

export function CommentsPanel({ taskId }: { taskId: string }) {
  const { data, isLoading, error, reload } = useAsyncData(() => commentService.list(taskId), Boolean(taskId))
  if (isLoading) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={() => void reload()} />
  return <ul>{(data?.data ?? []).map(comment => <li key={comment.id}>{comment.body}</li>)}</ul>
}
```

Render `<CommentsPanel taskId={task.id}/>` inside `TaskModal.tsx`. Add backend preference endpoints, enable toggles in `SettingsPage.tsx`, and replace account/security placeholders after auth exists.

**Next:** [Step 6](#step-6--automated-tests).

### Create this architecture yourself

Organise this step by **feature**, not by file type:

```
src/components/tasks/     CommentsPanel, TaskModal, TasksPanel
src/services/             commentService, userService
src/pages/settings/       SettingsPage
server/src/routes/        user.ts, comment.ts
```

State belongs in exactly one place:

- Server data (lists, preferences) → `useAsyncData` inside the panel/page that displays it.
- Temporary form values (draft text, toggle before save) → local `useState` in that component.
- App-wide data (current user, active workspace, toasts) → context from `src/context/`.

The boundary rule is: a component may import a service, never `api.ts` directly, and never a server
file. A parent passes IDs down, and the child fetches its own data. That way deleting `TaskModal`
does not leave a broken data dependency behind.

Test your design by asking: if comments were removed tomorrow, which files would you delete? The
answer should be `CommentsPanel.tsx`, the render line in `TaskModal.tsx`, the comment router, and the
service — nothing else.

---

# Step 6 — Automated tests

### Simple goal
Let a machine check that your features still work after every change.

### Why you need it
There are **no tests today**. One small edit can silently break login, saving a project, or uploads.
Tests catch that early.

### Learn while building this step

- **Open first:** [projectService.ts](./src/services/projectService.ts) and
  [api.ts](./src/services/api.ts). Pick one real service call to protect with a test.
- **Watch/read:** [Vitest](https://www.youtube.com/watch?v=qtm3wjM2eGI),
  [Mock Service Worker](https://www.youtube.com/watch?v=V-CKjACOfmc), and
  [React Testing Library](https://www.youtube.com/watch?v=0MMDQLgy5MU).
- **Tiny practice:** Write one MSW handler returning `sampleProject`, then one test asserting the
  service returns that name. Add one component test for a form.
- **Verify:** `npm test` passes while the real backend is stopped.
- **Then continue:** Add Playwright only after the service and component tests are green.

### Your learn-build loop for Step 6

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 6](#complete-code-to-write-and-understand--step-6) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 7](#step-7--linting-formatting-and-ci).

### What to add
```
vitest.config.ts                       # test runner config
src/test/setup.ts                      # loads Testing Library + jsdom
src/test/msw/handlers.ts               # fake API responses (Mock Service Worker)
src/services/projectService.test.ts    # example: service calls correct URL
src/components/**/*.test.tsx           # component tests (forms, lists)
e2e/*.spec.ts                          # Playwright end-to-end flows
```

Add scripts to `package.json`:
```json
"test": "vitest run",
"test:watch": "vitest",
"test:e2e": "playwright test"
```

Suggested coverage order:
1. Services (do they call the right endpoint and return data?).
2. Forms (validation, success, error messages).
3. End-to-end happy paths: log in → create workspace → create project → add task → upload file.

### Done when
`npm test` passes, and CI (Step 7) runs it on every push.

### Resources for this step
- **Test runner** — [Vitest guide](https://vitest.dev/guide/)
- **Component tests** — [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- **Mocking the API** — [Mock Service Worker (MSW)](https://mswjs.io/docs/)
- **End-to-end tests** — [Playwright intro](https://playwright.dev/docs/intro)

**Short videos**
- **Vitest** — [Vitest crash course](https://www.youtube.com/watch?v=qtm3wjM2eGI)
- **React Testing Library** — [React Testing Library tutorial](https://www.youtube.com/watch?v=0MMDQLgy5MU)
- **Mock Service Worker** — [Mock Service Worker tutorial](https://www.youtube.com/watch?v=V-CKjACOfmc)
- **Playwright** — [Test your site with Playwright in 10 minutes](https://www.youtube.com/watch?v=lyXa9KzUl1E)

### Complete code to write and understand — Step 6

`vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config'
export default defineConfig({
  test: { environment: 'jsdom', globals: true, setupFiles: ['./src/test/setup.ts'] },
})
```

`src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { server } from './msw/server'

beforeAll(() => server.listen())
afterEach(() => { cleanup(); server.resetHandlers() })
afterAll(() => server.close())
```

`src/test/msw/handlers.ts`:

```ts
import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('*/api/workspaces', () => HttpResponse.json({
    data: [{
      id: 'w1',
      name: 'TeamFlow',
      slug: 'teamflow',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }],
    meta: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
  })),
]
```

**Understand:** MSW is a fake backend only for tests. It must return the same shapes as the real API. Add component tests with Testing Library and full flows with Playwright. Add scripts `test`, `test:watch`, `test:e2e` to [package.json](./package.json).

**Next:** [Step 7](#step-7--linting-formatting-and-ci).

### Create this architecture yourself

Build a **test pyramid** with one fake backend:

- Bottom: service tests (fast, no browser) — they prove URLs, params, and response shapes.
- Middle: component tests — they prove forms and lists behave correctly with mocked data.
- Top: a few end-to-end tests — they prove the whole chain works with a real seeded database.

Rules for your own setup: keep fixtures in `src/test/fixtures/` and import them into both MSW
handlers and tests; give each handler the same shape as `src/types/index.ts`; never let a unit test
call the real API; let the e2e suite use a dedicated test database that is reset before each run.

A good test architecture lets you change the backend URL in `.env` and still have `npm test` pass —
if a test needs the internet, it is in the wrong layer.

---

# Step 7 — Linting, formatting, and CI

### Simple goal
Keep the code style consistent and verify every change automatically.

### Why you need it
Today `npm run lint` only type-checks. There is no ESLint, no Prettier, and no continuous
integration, so mistakes reach the main branch unnoticed.

### Learn while building this step

- **Open first:** [package.json](./package.json). Notice that `lint` is currently `tsc -b --pretty
  false`, not a real linter.
- **Watch/read:** [ESLint + Prettier](https://www.youtube.com/watch?v=IRdPRIPd9FM), then
  [GitHub Actions](https://www.youtube.com/watch?v=BQrohJ3PT7I).
- **Tiny practice:** Add ESLint and Prettier configs, then add separate `lint`, `typecheck`, `test`,
  and `build` scripts.
- **Verify:** All four commands pass locally; then introduce a deliberate type error and confirm CI
  fails with a clear message.
- **Then continue:** Keep CI read-only — it must report problems, not rewrite code.

### Your learn-build loop for Step 7

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 7](#complete-code-to-write-and-understand--step-7) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 8](#step-8--error-boundary-and-accessibility-polish).

### What to add
```
.eslintrc.cjs                          # ESLint rules
.prettierrc                            # formatting rules
.github/workflows/ci.yml               # runs on every push / pull request
```

The CI workflow should run:
```bash
npm ci
npm run lint
npm run build
npm test
```

Add a real `lint` script in `package.json` (e.g. `"lint": "eslint . --ext .ts,.tsx"`) and a
`"format": "prettier --write ."` script.

### Done when
A pull request shows a green CI check, and a deliberately broken file makes CI fail.

### Resources for this step
- **Linting** — [ESLint getting started](https://eslint.org/docs/latest/use/getting-started)
- **Formatting** — [Prettier documentation](https://prettier.io/docs/)
- **CI pipeline** — [GitHub Actions quickstart](https://docs.github.com/en/actions/quickstart)

**Short videos**
- **ESLint + Prettier** — [Prettier and ESLint guide](https://www.youtube.com/watch?v=IRdPRIPd9FM)
- **GitHub Actions** — [GitHub Actions in 7 minutes](https://www.youtube.com/watch?v=BQrohJ3PT7I)

### Complete code to write and understand — Step 7

Split scripts in [package.json](./package.json): `lint` = ESLint, `typecheck` = `tsc -b --pretty false`, `test` = `vitest run`, `build` = `tsc -b && vite build`, `check` = run all four.

`.prettierrc`: match existing style, for example `semi: false`, `singleQuote: true`, `printWidth: 120`.

`.github/workflows/ci.yml`:

```yaml
name: 'CI'
on: [push, pull_request]
jobs:
  check:
    runs-on: 'ubuntu-latest'
    steps:
      - uses: 'actions/checkout@v4'
      - uses: 'actions/setup-node@v4'
        with:
          node-version: '20'
          cache: 'npm'
      - run: 'npm ci'
      - run: 'npm run lint'
      - run: 'npm run typecheck'
      - run: 'npm test'
      - run: 'npm run build'
```

**Understand:** separate commands tell you exactly what broke. CI must fail on a broken file.

**Next:** [Step 8](#step-8--error-boundary-and-accessibility-polish).

### Create this architecture yourself

Quality checks are a **separate layer** that wraps the project; they never change runtime behaviour.

- One command locally, the same command in CI: `npm run check`. If CI runs something you never run,
  it will fail by surprise.
- Linters find suspicious code; formatters decide how code looks; the compiler decides whether it is
  valid; tests decide whether it works. Keep the four jobs separate so failures are easy to read.
- CI is a gate, not a repair shop: it fails the pull request and prints the fix; it must not commit
  changes.
- Never commit secrets to make CI pass. Put deployment credentials in GitHub Actions secrets and
  reference them with the `secrets` context in the workflow.

Design check: intentionally add an unused variable, push, and confirm the pull request turns red.
Then remove it and confirm it turns green — that proves the pipeline is real.

---

# Step 8 — Error boundary and accessibility polish

### Simple goal
Stop one broken component from blanking the whole app, and make the UI usable with a keyboard and
screen reader.

### Why you need it
Right now a render error can turn the entire page white. Accessibility has not been audited.

### Learn while building this step

- **Open first:** [main.tsx](./src/main.tsx) and
  [Modal.tsx](./src/components/common/Modal.tsx). Find where providers start and where focus goes
  when a dialog opens.
- **Watch/read:** [Error boundaries](https://www.youtube.com/watch?v=_FuDMEgIy7I), then
  [WCAG principles](https://www.youtube.com/watch?v=KMB_2Htl9dg) and
  [MDN accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility).
- **Tiny practice:** Wrap `<BrowserRouter>` with `ErrorBoundary`, then tab through a modal and make
  Escape close it.
- **Verify:** A forced render error shows the fallback, and focus returns to the trigger after the
  modal closes.
- **Then continue:** Audit forms and `Sidebar.tsx` for labels, focus rings, and contrast.

### Your learn-build loop for Step 8

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 8](#complete-code-to-write-and-understand--step-8) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 9](#step-9--deployment).

### What to add
```
src/components/common/ErrorBoundary.tsx   # catches render errors, shows a friendly fallback
src/main.tsx                              # wrap <App/> with <ErrorBoundary>
```
Then audit:
- `src/components/common/Modal.tsx` — focus trap, focus return, Escape to close.
- `src/components/layout/Sidebar.tsx` — keyboard navigation, visible focus rings.
- Forms — labels tied to inputs, error text announced, colour contrast.

### Done when
Throwing a test error inside a page shows the fallback instead of a blank screen, and you can use
every main flow with only the keyboard.

### Resources for this step
- **Error boundaries** — [React: catching rendering errors](https://react.dev/reference/react/Component)
- **Accessibility checklist** — [WCAG 2.1 quick reference](https://www.w3.org/WAI/WCAG21/quickref/)
- **Accessibility basics** — [MDN: Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- **ARIA roles and labels** — [MDN: ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)

**Short videos**
- **Error boundaries** — [React error boundaries in 7 minutes](https://www.youtube.com/watch?v=_FuDMEgIy7I)
- **Accessibility principles** — [The 4 WCAG principles in 3 minutes](https://www.youtube.com/watch?v=KMB_2Htl9dg)

### Complete code to write and understand — Step 8

`src/components/common/ErrorBoundary.tsx`:

```tsx
import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface State { hasError: boolean }

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info)
  }

  render() {
    if (this.state.hasError) return <div role='alert'>Something broke. Refresh the page.</div>
    return this.props.children
  }
}
```

Wrap `<BrowserRouter>` in `<ErrorBoundary>` in `src/main.tsx`. Add focus trap/restore to `Modal.tsx`, focus rings to `Sidebar.tsx`, and label/error announcements in forms.

**Next:** [Step 9](#step-9--deployment).

### Create this architecture yourself

Treat error handling and accessibility as **cross-cutting layers** with clear owners:

- One boundary near the root catches unknown crashes; smaller boundaries belong only around widgets
  that can fail independently (a chart, a file preview). Never wrap every component — you would hide
  the real bug.
- The component that creates a UI pattern owns its accessibility. A `Modal` that traps focus once
  means every future modal is accessible; fixing each page separately does not scale.
- Keep a written checklist in the repo: keyboard-only navigation, visible focus, labels, announced
  errors, contrast, and heading order. Run it before declaring a feature done.

To design this yourself, first list every interactive element in a page and ask four questions: can I
reach it with Tab? can I activate it with Enter/Space? does it have a name a screen reader can read?
does an error tell me what to fix? Any "no" is a bug in the component, not in the user.

---

# Step 9 — Deployment

### Simple goal
Put the frontend, API, and database on the internet (or a server) so real people can use it.

### Why you need it
So far everything runs only on your computer.

### Learn while building this step

- **Open first:** [vite.config.ts](./vite.config.ts), [server/package.json](./server/package.json),
  and [.env.example](./.env.example). Confirm the frontend port is `5170`, not `5173`.
- **Watch/read:** [Docker in 100 Seconds](https://www.youtube.com/watch?v=Gjnup-PuquQ),
  [Docker Compose](https://www.youtube.com/watch?v=D_ha0g9yS2E), then
  [nginx beginner's guide](https://nginx.org/en/docs/beginners_guide.html).
- **Tiny practice:** Draw three boxes — `web`, `api`, `db` — and write the `Dockerfile` and
  `docker-compose.yml` for them.
- **Verify:** `docker compose up` serves the app, `/api/health` works through nginx, and data
  survives a database container restart.
- **Then continue:** Move secrets to the server environment and set `VITE_API_BASE_URL=/api`.

### Your learn-build loop for Step 9

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 9](#complete-code-to-write-and-understand--step-9) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [Step 10](#step-10--optional-enhancements-only-after-everything-above-works).

### What to add
```
Dockerfile                    # builds the frontend
nginx.conf                    # serves the built frontend + proxies /api
server/Dockerfile             # builds the API
docker-compose.yml            # API + PostgreSQL together
.env.production               # production VITE_API_BASE_URL
```

Typical flow:
1. `npm run build` creates static files in `dist/`.
2. nginx serves `dist/` and forwards `/api` to the backend.
3. `docker-compose up` starts API + PostgreSQL.
4. Run database migrations on the server.
5. Set `VITE_API_BASE_URL` to the public API URL.

### Done when
The site loads from a real URL, login works, and data persists after a server restart.

### Resources for this step
- **Docker basics** — [Docker get started](https://docs.docker.com/get-started/)
- **API + database together** — [Docker Compose](https://docs.docker.com/compose/)
- **Serving the build and proxying `/api`** — [nginx beginner's guide](https://nginx.org/en/docs/beginners_guide.html)

**Short videos**
- **Docker** — [Docker in 100 Seconds](https://www.youtube.com/watch?v=Gjnup-PuquQ)
- **Docker Compose** — [Docker Compose in 15 minutes](https://www.youtube.com/watch?v=D_ha0g9yS2E)
- **nginx** — [NGINX in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c)

### Complete code to write and understand — Step 9

#### 1. Production environment

- `NODE_ENV=production` on the API.
- `DATABASE_URL` points to the compose service name `db`, not `localhost`.
- `JWT_SECRET` is long and random, server-only.
- `VITE_API_BASE_URL=/api` in the production frontend build so nginx proxies API calls.

#### 2. Safe startup in `server/src/index.ts`

```ts
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import db from './db.js'

app.use(helmet())
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }))

app.get('/api/health', async (_req, res) => {
  try {
    await db.$queryRaw`SELECT 1`
    res.json({ status: 'ok' })
  } catch {
    res.status(503).json({ message: 'Database unavailable' })
  }
})

const server = app.listen(Number(process.env['PORT']) || 3000)
process.on('SIGTERM', () => {
  server.close(() => {
    void db.$disconnect()
    process.exit(0)
  })
})
```

**Understand:** `helmet` sets safe headers. Rate limiting reduces abuse. In `express-rate-limit` v7 use `limit`; in v6 use `max`. The health check proves the database works. Graceful shutdown lets in-flight requests finish before the process exits. Never log secrets.

#### 3. CORS allowlist

```ts
const allowed = (process.env['CLIENT_URL'] ?? '').split(',').map(value => value.trim()).filter(Boolean)
app.use(cors({ origin: allowed.length > 0 ? allowed : false, credentials: false }))
```

**Understand:** use `credentials: true` only if you switch to cookies. For JWT header auth, keep it false.

#### 4. Dockerfile for the frontend

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

#### 5. `nginx.conf`

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;
  location / {
    try_files $uri $uri/ /index.html;
  }
  location /api/ {
    proxy_pass http://api:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

**Understand:** `try_files` is required for React Router. `/api/` is forwarded to the API service.

#### 6. `server/Dockerfile`

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD node dist/index.js
```

#### 7. `docker-compose.yml`

```yaml
services:
  db:
    image: 'postgres:16'
    environment:
      POSTGRES_USER: 'teamflow'
      POSTGRES_PASSWORD: 'change-me'
      POSTGRES_DB: 'teamflow'
    volumes:
      - 'pgdata:/var/lib/postgresql/data'
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U teamflow']
      interval: '10s'
      retries: 5
  api:
    build: './server'
    env_file: './server/.env'
    depends_on:
      db:
        condition: 'service_healthy'
    command: 'sh -c "npx prisma migrate deploy && npm start"'
    ports:
      - '3000:3000'
  web:
    build: '.'
    depends_on:
      - 'api'
    ports:
      - '8080:80'
volumes:
  pgdata:
```

**Understand:** the named volume keeps data after restart. `migrate deploy` applies committed migrations. `web` serves the built frontend and proxies `/api`.

#### 8. Production deploy order

1. Build images.
2. Start database and wait for healthy.
3. Run migrations.
4. Start API.
5. Start web.
6. Smoke test: `curl http://localhost:3000/api/health`, open the site, log in, create a record, restart compose, and confirm the record remains.

**Next:** [Step 10](#step-10--optional-enhancements-only-after-everything-above-works).

### Create this architecture yourself

A deployable architecture has **one entry point and no environment-specific code**:

- nginx is the only public door: it serves static files and proxies `/api`. The browser never learns
  the API container's internal address.
- Configuration comes from environment variables at startup. The same image runs locally and in
  production because nothing is hard-coded.
- The database has a named volume; containers can be replaced without losing data. Migrations run as
  an explicit step, never automatically on every API start in a multi-instance setup.
- Health checks and logs are part of the design: if `GET /api/health` fails, the orchestrator should
  know before the user does.

Design check: delete all containers but keep the volume, run `docker compose up -d`, and confirm the
data is still there and the login still works. If that fails, persistence is wired incorrectly.

---

# Step 10 — Optional enhancements (only after everything above works)

These are nice-to-have, not required:

- **Real-time updates** — WebSockets for live tasks and notifications.
- **Dark mode** — add a `dark` class strategy in `tailwind.config.js`.
- **Internationalization** — translate dates/labels in `src/utils/formatters.ts`.
- **Safer files** — virus scanning and signed, expiring download URLs in `src/services/fileService.ts`.

### Learn while building this step

- **Open first:** [src/hooks/useAsyncData.ts](./src/hooks/useAsyncData.ts) and
  [src/types/index.ts](./src/types/index.ts). These stay the source of truth for refetching and data
  shapes.
- **Watch/read:** [WebSockets](https://www.youtube.com/watch?v=dd8cCt9wMh8),
  [i18next](https://www.youtube.com/watch?v=3BPM_M4gGso), and
  [Tailwind dark mode](https://tailwindcss.com/docs/dark-mode).
- **Tiny practice:** Choose one enhancement. Write the rule “the API is still the source of truth”
  under it, then add it behind a setting or flag.
- **Verify:** `src/types/index.ts` did not change and all tests, lint, typecheck, and build still
  pass.
- **Then continue:** Add only one enhancement at a time; stop if the core contract has to change.

### Your learn-build loop for Step 10

1. **Learn:** read the **Learn while building this step** block above and watch/read its links.
2. **Write:** follow [Complete code to write and understand — Step 10](#complete-code-to-write-and-understand--step-10) line by line. Create each file in the order shown; do not skip the **Understand** lines.
3. **Understand:** after each file, say in one sentence what the file does and why it exists.
4. **Verify:** run the **Verify** command in that code section. Fix failure before moving on.
5. **Next:** [final no-error checklist](#b13-final-no-error-checklist).

### Resources for this step
- **Real-time updates** — [MDN: WebSockets API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- **Dark mode** — [Tailwind CSS dark mode](https://tailwindcss.com/docs/dark-mode)
- **Internationalization** — [i18next documentation](https://www.i18next.com/)
- **Safer file uploads** — [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

**Short videos**
- **WebSockets** — [WebSockets explained under 10 minutes](https://www.youtube.com/watch?v=dd8cCt9wMh8)
- **i18next** — [react-i18next in 8 minutes](https://www.youtube.com/watch?v=3BPM_M4gGso)

### Complete code to write and understand — Step 10

- Add WebSockets after API is stable; events only tell pages to call `reload()`.
- Add `darkMode: 'class'` to [tailwind.config.js](./tailwind.config.js); keep API dates as ISO strings and format only for display.
- Add translation JSON files and replace hard-coded labels one page at a time.
- Use server-created signed `downloadUrl` values; keep the same field in [src/types/index.ts](./src/types/index.ts) so pages do not change.

**Next:** [final no-error checklist](#b13-final-no-error-checklist).

### Create this architecture yourself

Enhancements should be **additive**: each one plugs into an existing boundary without changing the
contract.

- Add one feature at a time, with its own flag or config value, so it can be turned off without a
  redeploy of the frontend code.
- Put new behaviour behind an interface the existing code already uses: a signed URL is still a
  `downloadUrl` string; a realtime event still calls `reload()`.
- Keep the API contract stable. If an enhancement requires changing `src/types/index.ts`, treat it as
  a new Step 4 integration pass, not a quick edit.
- Re-run Steps 6-9 after each enhancement: tests, lint/CI, accessibility, and deployment checks.

Design check: disable the new feature (remove the provider or flip the flag) and confirm the core app
still builds and passes tests. If it does not, the enhancement was wired into the core by accident.

---

## Resource index (all links in one place)

Use this as a bookmark list while building. It repeats the per-step resources above so you do not
have to scroll back. If you do not know where to begin, read the
[learning path](#before-you-start--learning-path) first.

**Existing frontend stack**
- React — https://react.dev/learn
- TypeScript — https://www.typescriptlang.org/docs/handbook/intro.html
- Vite — https://vite.dev/guide/
- Tailwind CSS — https://tailwindcss.com/docs/installation
- React Router — https://reactrouter.com/
- Axios — https://axios-http.com/docs/intro

**Step 1 — Backend REST API**
- HTTP methods — https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods
- HTTP status codes — https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
- Express starter — https://expressjs.com/en/starter/installing.html
- Express routing — https://expressjs.com/en/guide/routing.html
- Express middleware — https://expressjs.com/en/guide/using-middleware.html
- Fastify — https://fastify.dev/docs/latest/
- NestJS — https://docs.nestjs.com/
- Node.js learn — https://nodejs.org/en/learn
- CORS — https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
- FormData (uploads) — https://developer.mozilla.org/en-US/docs/Web/API/FormData

**Step 2 — PostgreSQL and schema**
- PostgreSQL tutorial — https://www.postgresql.org/docs/current/tutorial.html
- PostgreSQL DDL — https://www.postgresql.org/docs/current/ddl.html
- CREATE TABLE — https://www.postgresql.org/docs/current/sql-createtable.html
- Foreign keys — https://www.postgresql.org/docs/current/tutorial-fk.html
- Prisma getting started — https://www.prisma.io/docs/getting-started
- Prisma schema — https://www.prisma.io/docs/orm/prisma-schema/overview
- Prisma Migrate — https://www.prisma.io/docs/orm/prisma-migrate
- node-postgres — https://node-postgres.com/

**Step 3 — Authentication**
- JWT introduction — https://jwt.io/introduction
- OWASP password storage — https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- bcrypt — https://github.com/kelektiv/node.bcrypt.js
- argon2 — https://github.com/ranisalt/node-argon2
- Axios interceptors — https://axios-http.com/docs/interceptors
- React context — https://react.dev/learn/passing-data-deeply-with-context
- React Router routing — https://reactrouter.com/start/declarative/routing

**Step 4 — API contract**
- OpenAPI spec — https://spec.openapis.org/oas/latest.html
- Swagger Editor — https://editor.swagger.io/
- TypeScript everyday types — https://www.typescriptlang.org/docs/handbook/2/everyday-types.html

**Step 5 — Finish UI modules**
- React `useState` — https://react.dev/reference/react/useState
- React context — https://react.dev/learn/passing-data-deeply-with-context
- React Router routing — https://reactrouter.com/start/declarative/routing

**Step 6 — Automated tests**
- Vitest — https://vitest.dev/guide/
- React Testing Library — https://testing-library.com/docs/react-testing-library/intro/
- Mock Service Worker — https://mswjs.io/docs/
- Playwright — https://playwright.dev/docs/intro

**Step 7 — Lint, format, CI**
- ESLint — https://eslint.org/docs/latest/use/getting-started
- Prettier — https://prettier.io/docs/
- GitHub Actions — https://docs.github.com/en/actions/quickstart

**Step 8 — Error boundary and accessibility**
- React error boundaries — https://react.dev/reference/react/Component
- WCAG 2.1 quick reference — https://www.w3.org/WAI/WCAG21/quickref/
- MDN accessibility — https://developer.mozilla.org/en-US/docs/Web/Accessibility
- MDN ARIA — https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA

**Step 9 — Deployment**
- Docker get started — https://docs.docker.com/get-started/
- Docker Compose — https://docs.docker.com/compose/
- nginx beginner's guide — https://nginx.org/en/docs/beginners_guide.html

**Step 10 — Optional enhancements**
- WebSockets — https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API
- Tailwind dark mode — https://tailwindcss.com/docs/dark-mode
- i18next — https://www.i18next.com/
- OWASP file uploads — https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html

**Short videos (all steps)**
- React — https://www.youtube.com/watch?v=Tn6-PIqc4UM
- TypeScript — https://www.youtube.com/watch?v=zQnBQ4tB3ZA
- Vite — https://www.youtube.com/watch?v=KCrXgy8qtjM
- Tailwind CSS — https://www.youtube.com/watch?v=mr15Xzb1Ook
- React Router — https://www.youtube.com/watch?v=hbeMQ7jqyXM
- Axios — https://www.youtube.com/watch?v=w9m-_xYuR-E
- HTTP methods — https://www.youtube.com/watch?v=5-RAoT5Ko4M
- HTTP status codes — https://www.youtube.com/watch?v=qmpUfWN7hh4
- REST APIs — https://www.youtube.com/watch?v=-MTSQjw5DrM
- CORS — https://www.youtube.com/watch?v=4KHiSt0oLJ0
- SQL — https://www.youtube.com/watch?v=zsjvFFKOm3c
- PostgreSQL — https://www.youtube.com/watch?v=n2Fluyr3lbc
- Prisma — https://www.youtube.com/watch?v=rLRIB6AF2Dg
- JWT — https://www.youtube.com/watch?v=qFW98rxZqCo
- bcrypt — https://www.youtube.com/watch?v=esa_t_-PJ6A
- Axios interceptors — https://www.youtube.com/watch?v=6Cdown9CLNU
- React context — https://www.youtube.com/watch?v=YcWgHKH_BCg
- OpenAPI — https://www.youtube.com/watch?v=pRS9LRBgjYg
- `useState` — https://www.youtube.com/watch?v=2wKS55_rkqI
- Vitest — https://www.youtube.com/watch?v=qtm3wjM2eGI
- React Testing Library — https://www.youtube.com/watch?v=0MMDQLgy5MU
- Mock Service Worker — https://www.youtube.com/watch?v=V-CKjACOfmc
- Playwright — https://www.youtube.com/watch?v=lyXa9KzUl1E
- ESLint + Prettier — https://www.youtube.com/watch?v=IRdPRIPd9FM
- GitHub Actions — https://www.youtube.com/watch?v=BQrohJ3PT7I
- Error boundaries — https://www.youtube.com/watch?v=_FuDMEgIy7I
- WCAG principles — https://www.youtube.com/watch?v=KMB_2Htl9dg
- Docker — https://www.youtube.com/watch?v=Gjnup-PuquQ
- Docker Compose — https://www.youtube.com/watch?v=D_ha0g9yS2E
- nginx — https://www.youtube.com/watch?v=JKxlsvZXG7c
- WebSockets — https://www.youtube.com/watch?v=dd8cCt9wMh8
- i18next — https://www.youtube.com/watch?v=3BPM_M4gGso

---

## Quick checklist (print this)

- [ ] Step 1 — Backend API returns all endpoints in the correct JSON shapes
- [ ] Step 2 — PostgreSQL tables + migrations created
- [ ] Step 3 — Register / login / logout / protected routes work
- [ ] Step 4 — OpenAPI written, services and types match real responses
- [ ] Step 5 — Comments UI, notification preferences, account settings finished
- [ ] Step 6 — Unit + component + end-to-end tests pass
- [ ] Step 7 — ESLint, Prettier, CI all green
- [ ] Step 8 — Error boundary mounted, keyboard/accessibility audit done
- [ ] Step 9 — Frontend + API + database deployed
- [ ] Step 10 — Optional features

---

## Golden rules while building

1. **Build in order.** Skipping steps creates confusing bugs.
2. **One endpoint at a time.** Make it work, test it, then move on.
3. **Never put the backend URL inside a component.** It belongs in `.env` only.
4. **Keep `src/types/index.ts` as the single source of truth** for data shapes.
5. **Test each step before starting the next.** A working small piece beats a broken big one.

---

## Current build tracker — progress and remaining work

This appendix is the live tracker for the build. Mark a checkbox from `[ ]` to `[x]` only after its **Verify** command passes. The snapshot below was taken from the current files in this workspace, not from memory.

### B.0 Linked map — open these beside this guide

| Link | Why you need it |
| --- | --- |
| [Part 0 — mental model](#part-0--what-you-already-have) | Reminds you of the request flow: page, service, Axios, API, database. |
| [Step 1 section above](#step-1--backend-rest-api-build-this-first) | Official endpoint list and response shapes. |
| [TEAMFLOW_WIREFRAME_AND_FLOW.md](./TEAMFLOW_WIREFRAME_AND_FLOW.md) | Tells you what each screen must show when data is loading, empty, failed, or unavailable. |
| [src/types/index.ts](./src/types/index.ts) | The single source of truth for every JSON shape. Backend responses must match it. |
| [src/services/api.ts](./src/services/api.ts) | Shows the exact error shape the frontend can read. |
| [src/services/workspaceService.ts](./src/services/workspaceService.ts) | Example of the thin service pattern used by all other services. |
| [server/src/index.ts](./server/src/index.ts) | Current server bootstrap. It has errors to fix. |
| [server/src/routes/workspaces.ts](./server/src/routes/workspaces.ts) | Current router. It imports handlers that do not exist yet. |
| [server/src/controllers/workspaceController.ts](./server/src/controllers/workspaceController.ts) | Current controller. Only one handler exists. |
| [server/src/db.ts](./server/src/db.ts) | Current temporary fake data. It will be replaced by Prisma in Step 2. |
| [server/src/middleware/errorHandler.ts](./server/src/middleware/errorHandler.ts) | Current central error handler. Keep this pattern. |
| [server/tsconfig.json](./server/tsconfig.json) | Strict settings that cause the current TypeScript errors. |
| [vite.config.ts](./vite.config.ts) | Frontend port is 5170; backend CORS must match it. |
| [package.json](./package.json) | Frontend scripts. `lint` is type-check only today. |
| [.env.example](./.env.example) | Frontend environment variable name. |

### B.1 Progress tracker — current snapshot

| Area | Current state | Proof to move to done | Next file to touch |
| --- | --- | --- | --- |
| Frontend shell and routes | Done | All routes open at `http://localhost:5170` | none |
| Frontend services and types | Done | `npm run build` passes in root | none |
| Backend bootstrap | Partial, broken | `npm run build` passes in `server/` | `server/src/index.ts` |
| Backend routes and controllers | Partial, 1 of 30 endpoints | `curl` returns correct JSON for every endpoint | `server/src/routes/*.ts` |
| PostgreSQL schema | Not started | Restart keeps data | `server/prisma/schema.prisma` |
| Auth | Not started | Login and protected routes work | `server/src/routes/auth.ts` |
| Contract pass | Not started | OpenAPI matches real responses | `docs/openapi.yaml` |
| Unfinished UI | Partial | Comments, preferences, password work | `src/components/tasks/CommentsPanel.tsx` |
| Tests | Not started | `npm test` passes | `vitest.config.ts` |
| Lint and CI | Not started | CI green on push | `.github/workflows/ci.yml` |
| Error boundary and accessibility | Not started | Keyboard-only flow works | `src/components/common/ErrorBoundary.tsx` |
| Deployment | Not started | Site + API + DB run from compose | `docker-compose.yml` |

Tracker checkboxes:

- [ ] Step 1 — backend REST API returns all 30 endpoints in the exact shapes.
- [ ] Step 2 — PostgreSQL tables, migration, and seed exist and data survives restart.
- [ ] Step 3 — register, login, refresh, logout, and protected routes work.
- [ ] Step 4 — `docs/openapi.yaml` matches real responses and frontend types.
- [ ] Step 5 — comments, preferences, and account/settings work.
- [ ] Step 6 — unit, component, and end-to-end tests pass.
- [ ] Step 7 — ESLint, Prettier, and CI are green.
- [ ] Step 8 — error boundary and accessibility audit done.
- [ ] Step 9 — frontend, API, and database deployed together.
- [ ] Step 10 — optional enhancements added one at a time.

### B.2 Error-proof rules — read before typing code

1. Under `module: nodenext`, relative imports need `.js`: `./routes/workspaces.js`.
2. Under `noPropertyAccessFromIndexSignature`, write `process.env['PORT']`, not `process.env.PORT`.
3. Export names must match imports exactly: `listWorkspaces` is not `listworkspace`.
4. Declare a handler before using it in a router.
5. Query strings belong in `req.query['search']`, not inside the route path.
6. IDs are strings. Dates are ISO 8601 strings. Check [src/types/index.ts](./src/types/index.ts).
7. Lists return `{ data, meta }`. Single items return the bare object.
8. `totalPages = Math.ceil(total / pageSize)`. Never hardcode it in production code.
9. Use 200 for read/update, 201 for create, 204 for delete with no body, 404 for missing, 422 for validation, 401 for no login, 403 for no permission.
10. Every error response must be `{ message, errors? }` because [src/services/api.ts](./src/services/api.ts) reads those keys.
11. Validate `req.body` and `req.params` before touching the database.
12. Use `CLIENT_URL=http://localhost:5170` to match [vite.config.ts](./vite.config.ts).
13. Keep `.env` in `.gitignore`. Put no secret in `VITE_*` variables.
14. Prisma schema strings use double quotes: `provider = "postgresql"`.
15. Never edit an applied migration. Create a new one.
16. SQL must be parameterized: `WHERE workspace_id = $1`, never string concatenation.
17. Passwords must be hashed. `JWT_SECRET` must be server-only.
18. File upload field is named `file`; add a size limit.
19. `{ read: true }` from the frontend must become `readAt` in the response.
20. `project.memberIds` means workspace-membership IDs, not user IDs.
21. Tests must return the same shapes as the real API, including `data` and `meta`.
22. Keep `lint`, `typecheck`, `test`, and `build` as separate scripts.
23. nginx must use `try_files $uri $uri/ /index.html` so React Router works after refresh.
24. Add `GET /api/health` before deployment.

### Complete code index — code now lives inside each step

| Step | Complete code and understanding |
| --- | --- |
| 1 | [Complete code — Step 1](#complete-code-to-write-and-understand--step-1) |
| 2 | [Complete code — Step 2](#complete-code-to-write-and-understand--step-2) |
| 3 | [Complete code — Step 3](#complete-code-to-write-and-understand--step-3) |
| 4 | [Complete code — Step 4](#complete-code-to-write-and-understand--step-4) |
| 5 | [Complete code — Step 5](#complete-code-to-write-and-understand--step-5) |
| 6 | [Complete code — Step 6](#complete-code-to-write-and-understand--step-6) |
| 7 | [Complete code — Step 7](#complete-code-to-write-and-understand--step-7) |
| 8 | [Complete code — Step 8](#complete-code-to-write-and-understand--step-8) |
| 9 | [Complete code — Step 9](#complete-code-to-write-and-understand--step-9) |
| 10 | [Complete code — Step 10](#complete-code-to-write-and-understand--step-10) |
### B.13 Final no-error checklist

```
cd server
npm run build

npm run dev
curl http://localhost:3000/api/health
curl http://localhost:3000/api/workspaces

cd ..
npm run typecheck
npm run lint
npm test
npm run build
```

Missing scripts in [package.json](./package.json) must be added in Steps 6 and 7 before these commands all work. Mark the tracker checkbox done only when every command passes and the matching `curl` response has the correct shape.
