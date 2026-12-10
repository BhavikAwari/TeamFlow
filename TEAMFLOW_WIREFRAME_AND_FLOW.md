# TeamFlow — Wireframes and Product Flow

> **Scope:** Current frontend structure only. Business records are API-driven; these wireframes intentionally use labels, empty states, and placeholders rather than fabricated users, projects, tasks, files, or activity.

## 1. Information architecture

```text
TeamFlow
├── Dashboard
├── Workspaces
│   └── Workspace details
├── Projects
│   ├── New project
│   ├── Project details
│   │   ├── Overview
│   │   ├── Tasks (List / Kanban)
│   │   ├── Members
│   │   └── Files
│   └── Edit project
├── Team members
├── Notifications
└── Settings
    ├── Profile
    ├── Account access (unavailable in frontend)
    ├── Notification preferences (coming soon)
    ├── Workspace settings
    └── Security controls (unavailable in frontend)
```

---

## 2. Application shell

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│  TEAMFLOW                              MAIN CONTENT AREA                    │
│  ┌───────────────────────┐  ┌────────────────────────────────────────────┐ │
│  │ Workspace switcher  ▾ │  │ Page eyebrow                                │ │
│  ├───────────────────────┤  │ Page title                  [Primary action] │ │
│  │ ◉ Dashboard           │  │ Supporting description                      │ │
│  │ ▣ Projects            │  ├────────────────────────────────────────────┤ │
│  │ ◉ Team members        │  │                                            │ │
│  │ ◉ Settings            │  │ Route-specific content                     │ │
│  │                       │  │                                            │ │
│  │ ────────────────────  │  │                                            │ │
│  │ ◉ Notifications       │  │                                            │ │
│  │ Backend status note   │  │                                            │ │
│  └───────────────────────┘  └────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Mobile

```text
┌──────────────────────────────────────┐
│ [☰]                 [TeamFlow icon]  │
├──────────────────────────────────────┤
│                                      │
│ Page title                           │
│ Supporting description               │
│                                      │
│ Route-specific content               │
│                                      │
└──────────────────────────────────────┘

Tap [☰] → slide-out navigation drawer:
┌───────────────────────────┐
│ TeamFlow               [×]│
│ Workspace switcher      ▾ │
│ ───────────────────────── │
│ Dashboard                 │
│ Projects                  │
│ Team members              │
│ Settings                  │
│ Notifications             │
└───────────────────────────┘
```

---

## 3. Dashboard

### With a selected workspace and API data

```text
┌──────────────────────────────────────────────────────────────────┐
│ WORKSPACE NAME                                                    │
│ Dashboard                                           [New project] │
│ A clear view of the work that matters.                            │
├──────────────────────────────────────────────────────────────────┤
│ [ Total projects ] [ My tasks ] [ Completed tasks ] [ Overdue ]   │
│ [ API total      ] [ API total] [ API total       ] [ API total]  │
├─────────────────────────────────────┬────────────────────────────┤
│ Recent projects          [View all] │ Task progress              │
│ ─────────────────────────────────── │ Status rows + API counts   │
│ API project rows                     │ Progress bars from API     │
│                                     │                            │
├─────────────────────────────────────┴────────────────────────────┤
│ Recent activity                                                  │
│ API-backed activity rows only                                    │
└──────────────────────────────────────────────────────────────────┘
```

### No backend / no workspace

```text
┌──────────────────────────────────────────────────────────────────┐
│ Dashboard                                      [View workspaces] │
│ A clear view of the work that matters.                            │
├──────────────────────────────────────────────────────────────────┤
│                           ◇                                      │
│        Connect a backend to start collaborating                   │
│ Configure VITE_API_BASE_URL to load or create workspace records. │
│                        [View workspaces]                         │
└──────────────────────────────────────────────────────────────────┘
```

### Error state

```text
┌──────────────────────────────────────────────────────────────────┐
│                           ⚠                                      │
│                   Couldn’t load your workspaces                   │
│                 API-provided safe error message                   │
│                         [Try again]                               │
└──────────────────────────────────────────────────────────────────┘
```

---

## 4. Workspace flow and wireframes

### Workspace list

```text
┌──────────────────────────────────────────────────────────────────┐
│ Workspaces                                      [Create workspace]│
│ Choose where you want to collaborate.                             │
├──────────────────────────┬──────────────────────────┬────────────┤
│ Workspace card (API)     │ Workspace card (API)     │ ...        │
│ [initial] Name           │ [initial] Name           │            │
│ Description              │ Description              │            │
│ [View workspace] [Switch]│ [View workspace] [Switch]│            │
└──────────────────────────┴──────────────────────────┴────────────┘
```

### Empty / unconfigured workspace list

```text
┌──────────────────────────────────────────────────────────────────┐
│                           ◇                                      │
│        Create or join a workspace to start collaborating          │
│ Without an API, no workspace records are stored in the frontend. │
│                    [Backend required — disabled]                  │
└──────────────────────────────────────────────────────────────────┘
```

### Create workspace modal

```text
┌────────────────────────────────────────────┐
│ Create workspace                         [×]│
├────────────────────────────────────────────┤
│ Workspace name                              │
│ [________________________________________]  │
│ Description (optional)                      │
│ [________________________________________]  │
│ [________________________________________]  │
├────────────────────────────────────────────┤
│                         [Cancel] [Create]  │
└────────────────────────────────────────────┘
```

### Workspace details

```text
┌──────────────────────────────────────────────────────────────────┐
│ ← Back to workspaces                                               │
│ WORKSPACE                                                          │
│ Workspace name                                  [Invite member]    │
│ API-backed description                                             │
├──────────────────────────────────────────────────────────────────┤
│ Workspace details                                                  │
│ [icon] Supporting description                                      │
│        Manage workspace settings →                                 │
├──────────────────────────────────────────────────────────────────┤
│ Members                                             [Manage]       │
│ ──────────────────────────────────────────────────────────────── │
│ API avatar / name / email / role                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 5. Project flow and wireframes

### Project list

```text
┌──────────────────────────────────────────────────────────────────┐
│ WORKSPACE NAME                                                     │
│ Projects                                             [New project] │
│ Plan, track, and deliver your team’s work.                         │
├──────────────────────────────────────────────────────────────────┤
│ [⌕ Search projects________________] [Filter status ▾]             │
├──────────────────────────────────────────────────────────────────┤
│ Project                 Status      Deadline       Progress        │
│ ──────────────────────────────────────────────────────────────── │
│ API project name        API status  API date       API value/data  │
│ API project name        API status  API date       API value/data  │
├──────────────────────────────────────────────────────────────────┤
│ Total from API                              [‹] Page / Pages [›] │
└──────────────────────────────────────────────────────────────────┘
```

### Project empty state

```text
┌──────────────────────────────────────────────────────────────────┐
│                           ▣                                      │
│             You haven’t created any projects yet                  │
│          Create your first project to get started.                │
│                       [Create project]                            │
└──────────────────────────────────────────────────────────────────┘
```

### Project create / edit form

```text
┌──────────────────────────────────────────────────────────────────┐
│ ← Back to projects                                                 │
│ Create project                                                     │
├──────────────────────────────────────────────────────────────────┤
│ Project details                                                    │
│ Project name  [_______________________________________________]  │
│ Description   [_______________________________________________]  │
│               [_______________________________________________]  │
│ Status [select]   Start date [date]   Deadline [date]             │
├──────────────────────────────────────────────────────────────────┤
│ Project members                                                    │
│ [ ] API member row                                                 │
│ [ ] API member row                                                 │
├──────────────────────────────────────────────────────────────────┤
│                                      [Cancel] [Create project]    │
└──────────────────────────────────────────────────────────────────┘
```

### Project details

```text
┌──────────────────────────────────────────────────────────────────┐
│ ← Back to projects                                                 │
│ PROJECT                                                            │
│ API project name                                     [Edit project]│
│ API description                                                     │
├──────────────────────────────────────────────────────────────────┤
│ [Overview] [Tasks] [Members] [Files]                              │
├──────────────────────────────────────────────────────────────────┤
│ Active tab content                                                 │
└──────────────────────────────────────────────────────────────────┘
```

### Project overview tab

```text
┌───────────────────────────────────┬──────────────────────────────┐
│ About this project                │ Status: API status            │
│ API description                   │ Start date: API date          │
│                                   │ Deadline: API date            │
│                                   │ Progress: API value / No data │
└───────────────────────────────────┴──────────────────────────────┘
```

### Project tasks tab — list view

```text
┌──────────────────────────────────────────────────────────────────┐
│ [☷ List] [▥ Board]                                 [Create task] │
├──────────────────────────────────────────────────────────────────┤
│ Task                   Status    Priority  Assignee       Due      │
│ API task title         API value API value API member     API date │
│ API task title         API value API value Assignee unavailable   │
└──────────────────────────────────────────────────────────────────┘
```

### Project tasks tab — Kanban view

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ [List] [Board]                                              [Create task]  │
├──────────────┬──────────────┬──────────────┬──────────────────────────────┤
│ To Do        │ In Progress  │ In Review    │ Completed                    │
│ ┌──────────┐ │ ┌──────────┐ │ ┌──────────┐ │ ┌──────────┐                 │
│ │ API task │ │ │ API task │ │ │ API task │ │ │ API task │                 │
│ │ priority │ │ │ priority │ │ │ priority │ │ │ priority │                 │
│ │ status ▾ │ │ │ status ▾ │ │ │ status ▾ │ │ │ status ▾ │                 │
│ └──────────┘ │ └──────────┘ │ └──────────┘ │ └──────────┘                 │
└──────────────┴──────────────┴──────────────┴──────────────────────────────┘
```

### Task create / edit modal

```text
┌────────────────────────────────────────────┐
│ Create task                              [×]│
├────────────────────────────────────────────┤
│ Task title                                  │
│ [________________________________________]  │
│ Description (optional)                      │
│ [________________________________________]  │
│ Status [select]       Priority [select]     │
│ Assignee [API member select]                │
│ Deadline [date]                             │
├────────────────────────────────────────────┤
│                         [Cancel] [Create]  │
└────────────────────────────────────────────┘

If the member request fails, the assignee field is disabled and explains
that assignment is unavailable until members can be loaded.
```

### Project members tab

```text
┌──────────────────────────────────────────────────────────────────┐
│ Project members                                                    │
│ Workspace members assigned to this project.                        │
├──────────────────────────────────────────────────────────────────┤
│ API avatar   API name / API email                         API role │
│ API avatar   API name / API email                         API role │
└──────────────────────────────────────────────────────────────────┘
```

### Project files tab

```text
┌──────────────────────────────────────────────────────────────────┐
│ Project files                                      [Upload file]  │
│ Files shared with everyone in this project.                        │
├──────────────────────────────────────────────────────────────────┤
│ File                   Type       Size      Uploaded       Actions│
│ API filename           API type   API size  API date       ↓  🗑  │
│ API filename           API type   API size  API date       -- 🗑  │
└──────────────────────────────────────────────────────────────────┘

Download is disabled when the API does not provide a download URL.
```

---

## 6. Team members and notifications

### Team members

```text
┌──────────────────────────────────────────────────────────────────┐
│ WORKSPACE NAME                                                     │
│ Team members                                        [Invite member]│
├──────────────────────────────────────────────────────────────────┤
│ [⌕ Search members______________________________________________] │
├──────────────────────────────────────────────────────────────────┤
│ Member                         Role ▾       Status        Remove  │
│ API avatar / name / email      API role     API status      [🗑]   │
│ API avatar / name / email      API role     API status      [🗑]   │
└──────────────────────────────────────────────────────────────────┘
```

### Invite member modal

```text
┌────────────────────────────────────────────┐
│ Invite member                            [×]│
├────────────────────────────────────────────┤
│ Email address                               │
│ [________________________________________]  │
│ Role                                        │
│ [Member                                  ▾] │
├────────────────────────────────────────────┤
│                   [Cancel] [Send invitation]│
└────────────────────────────────────────────┘
```

### Notifications

```text
┌──────────────────────────────────────────────────────────────────┐
│ Notifications                                                      │
│ Updates that need your attention.                                  │
├──────────────────────────────────────────────────────────────────┤
│ [bell] API title                                      [Mark read]  │
│        API body / API date                                        │
│ ──────────────────────────────────────────────────────────────── │
│ [bell] API title                                      [Mark read]  │
└──────────────────────────────────────────────────────────────────┘

No API configured:
┌──────────────────────────────────────────────────────────────────┐
│ Notifications are not connected                                   │
│ Configure VITE_API_BASE_URL to load notifications.                │
└──────────────────────────────────────────────────────────────────┘
```

---

## 7. Settings

```text
┌───────────────────┬──────────────────────────────────────────────┐
│ [Profile]         │ Profile / API profile form                    │
│ [Account]         │ Account access managed by backend             │
│ [Notifications]   │ Preference toggles — disabled / coming soon   │
│ [Workspace]       │ API workspace name + description form         │
│ [Security]        │ Security controls managed by identity layer   │
└───────────────────┴──────────────────────────────────────────────┘
```

---

## 8. Core user flows

### 8.1 Frontend review without a backend

```mermaid
flowchart TD
    A[Open TeamFlow] --> B{VITE_API_BASE_URL configured?}
    B -- No --> C[Show honest no-backend workspace empty state]
    C --> D[Browse responsive shell and navigation]
    D --> E[Open API-dependent route]
    E --> F[Show disabled or not-connected state]
    B -- Yes --> G[Request API data]
```

### 8.2 Workspace selection / creation

```mermaid
flowchart TD
    A[Open Workspaces] --> B{API configured?}
    B -- No --> C[Show Backend required control]
    B -- Yes --> D[Load workspace list]
    D --> E{Request successful?}
    E -- No --> F[Error state + Try again]
    E -- Yes, no records --> G[Empty state + Create workspace]
    E -- Yes, records --> H[Show workspace cards]
    H --> I[Switch workspace]
    H --> J[View workspace details]
    G --> K[Create workspace modal]
    K --> L{Create request successful?}
    L -- No --> M[Inline form error]
    L -- Yes --> N[Refresh list and set active workspace]
```

### 8.3 Project lifecycle

```mermaid
flowchart TD
    A[Active workspace] --> B[Open Projects]
    B --> C{Project list request successful?}
    C -- No --> D[Error state + retry]
    C -- Yes, empty --> E[Project empty state]
    C -- Yes --> F[Search / filter / paginate API projects]
    E --> G[Open Create project form]
    F --> H[Open project details]
    G --> I{Create request successful?}
    I -- No --> J[Inline form error]
    I -- Yes --> H
    H --> K[Overview]
    H --> L[Tasks: list or Kanban]
    H --> M[Members]
    H --> N[Files]
```

### 8.4 Task lifecycle

```mermaid
flowchart TD
    A[Project Tasks tab] --> B{Task list request successful?}
    B -- No --> C[Error state + retry]
    B -- Yes, empty --> D[No tasks empty state]
    B -- Yes --> E[Choose list or Kanban view]
    D --> F[Create task]
    E --> F
    F --> G[Enter title, status, priority, deadline]
    G --> H{Members loaded?}
    H -- Yes --> I[Optionally assign API member]
    H -- No / failed --> J[Disable assignee control + explain]
    I --> K[Submit task]
    J --> K
    K --> L{API request successful?}
    L -- No --> M[Inline modal error]
    L -- Yes --> N[Render returned task]
    N --> O[Edit, change status, or request deletion]
```

### 8.5 File lifecycle

```mermaid
flowchart TD
    A[Project Files tab] --> B[Load API file list]
    B --> C{Request successful?}
    C -- No --> D[Error state + retry]
    C -- Yes, empty --> E[No files empty state]
    C -- Yes --> F[Render API file metadata]
    E --> G[Choose file]
    F --> G
    G --> H[Upload to API]
    H --> I{Upload successful?}
    I -- No --> J[Persistent inline error + toast]
    I -- Yes --> K[Render returned attachment]
    K --> L{downloadUrl supplied?}
    L -- Yes --> M[Enable download]
    L -- No --> N[Disable download honestly]
    K --> O[Confirm delete]
```

---

## 9. State rules

| Situation | UI behavior |
| --- | --- |
| API data exists | Render only returned API values. |
| API returns an empty collection | Show the matching empty state and a relevant next step. |
| API is not configured | Do not make placeholder requests; show a connected-backend requirement or disabled control. |
| API request fails | Show a safe, useful error message and retry where possible. |
| Mutation fails | Keep the existing API-backed data unchanged and show an inline error plus a toast. |
| Download URL is absent | Disable the download action. |
| Backend feature is not implemented | Show an honest disabled or unavailable state. |
| User-entered form data | Keep it in the form only; do not add it to a record list until the API responds successfully. |

---

## 10. Project folder guide — what each folder is for and why it exists

The project is split by **responsibility**, not just by file type. One simple rule explains the
whole structure:

> A **page** shows a screen, a **component** draws a piece of UI, a **service** talks to the API, and
> **context / hooks** hold shared logic. Each folder exists so that job has exactly one home.

### 10.1 The folder tree at a glance

```text
teamflow/
├── src/                  # All frontend source code we write
│   ├── components/       # Reusable UI pieces
│   │   ├── common/       # Shared UI used by more than one feature
│   │   ├── files/        # File list and upload UI
│   │   ├── layout/       # Sidebar and navigation UI
│   │   ├── projects/     # Project form and member panel
│   │   ├── tasks/        # Task list, board, and modal
│   │   └── workspaces/   # Workspace and invite modals
│   ├── context/          # App-wide shared state
│   ├── hooks/            # Reusable React logic
│   ├── layouts/          # Page frame used by every route
│   ├── pages/            # One folder per screen or feature
│   │   ├── dashboard/
│   │   ├── members/
│   │   ├── notifications/
│   │   ├── projects/
│   │   ├── settings/
│   │   └── workspaces/
│   ├── server/           # Currently empty placeholder (see 10.6)
│   ├── services/         # Every API call lives here
│   ├── types/            # Shared TypeScript data shapes
│   └── utils/            # Small labels and formatting helpers
├── dist/                 # Generated production build (do not edit)
└── node_modules/         # Installed packages (do not edit)
```

### 10.2 Root-level folders

| Folder | Purpose (simple) | What work it does in the project | Why it was added |
| --- | --- | --- | --- |
| `src/` | The app's source code. | Holds every page, component, service, type, and helper the browser runs. | Vite starts from `src/main.tsx` and turns this code into the website. If code belongs to the frontend, it lives here. |
| `dist/` | The finished, built website. | `npm run build` writes the final HTML, CSS, and JavaScript files here. | A web server (or static host) serves these files in production. It is generated, so it is not edited by hand. |
| `node_modules/` | Downloaded third-party packages. | Stores React, React Router, Axios, Tailwind, TypeScript, and their dependencies. | Created by `npm install`. The code imports packages from here instead of rebuilding them, which keeps the project small and maintainable. |

### 10.3 Top-level folders inside `src/`

| Folder | Purpose (simple) | What work it does in the project | Why it was added |
| --- | --- | --- | --- |
| `components/` | Reusable UI building blocks. | Supplies buttons, modals, tables, panels, task cards, and other pieces that pages assemble. | Pages stay short and readable, and the same UI behaves and looks the same everywhere. |
| `context/` | App-wide shared state. | `WorkspaceContext` loads workspaces, tracks the active workspace, and remembers it in `localStorage`; `ToastContext` shows success/error messages. | Many screens need the same workspace selection and toast behaviour, so it is held once instead of passed through every component. |
| `hooks/` | Reusable React logic. | `useAsyncData.ts` provides `data`, `isLoading`, `error`, `reload`, and `setData` for API-backed screens. | Every API screen needs the same loading/error/retry handling; one hook avoids copying that logic into each page. It also keeps the rule that failures never become fake data. |
| `layouts/` | The frame around pages. | `AppLayout.tsx` draws the sidebar, the mobile header and drawer, the main content area, and renders the active route with `<Outlet/>`. | Every route shares the same shell, so the shell is written once instead of inside each page. |
| `pages/` | Route-level screens, grouped by feature. | Each folder contains the screen components for one area (dashboard, projects, workspaces, members, notifications, settings). Pages fetch data and compose components. | This keeps "what the user sees at a URL" separate from "reusable UI", making navigation and screen logic easy to find. |
| `services/` | The only place that talks to the backend. | `api.ts` creates the Axios client, reads `VITE_API_BASE_URL`, and converts errors into safe messages. Each `*Service.ts` file contains the endpoint calls for one domain (workspaces, projects, tasks, files, comments, notifications, users, dashboard). | Pages never hard-code URLs. When the backend contract changes, only the service file changes. With no backend URL configured, the app can honestly show a "not connected" state. |
| `types/` | Shared data shapes. | `index.ts` defines `User`, `Workspace`, `Project`, `Task`, `Comment`, `Attachment`, `Notification`, `ActivityLog`, `PaginatedResponse`, and `ApiError`. | It is the single agreement between the UI and the future API. If the backend returns these shapes, the frontend does not need to change. |
| `utils/` | Small shared helpers. | `constants.ts` holds display labels for task status, priority, project status, and workspace roles; `formatters.ts` formats dates, file sizes, and date inputs. | Formatting and labels are used on many screens; keeping them here prevents duplicate strings and inconsistent output. |
| `server/` | Empty placeholder. | Nothing at the moment. It is not imported by the frontend. | It is currently unused. The real backend should be created as a sibling `server/` folder at the project root (see the note in 10.6). |

### 10.4 Subfolders inside `components/`

| Folder | Purpose (simple) | What work it does in the project | Why it was added |
| --- | --- | --- | --- |
| `common/` | Shared, feature-neutral UI. | Contains `Modal`, `ConfirmDialog`, `EmptyState`, `ErrorState`, `LoadingSkeleton`, `PageHeader`, `Pagination`, `Spinner`, `StatusBadge`, and `Logo`. | These pieces are used across many screens. Having one version keeps behaviour, accessibility, and styling consistent. |
| `files/` | Project file UI. | `FilesPanel.tsx` lists files, uploads a file, and deletes a file for the Files tab. | File handling is a self-contained feature. Keeping it here means the project details page only needs to render one panel. |
| `layout/` | Navigation UI. | `Sidebar.tsx` provides desktop navigation, the workspace switcher, the mobile drawer, and the mobile menu button. | Navigation is part of the app shell, not a page, so all routes share one implementation. |
| `projects/` | Project-specific UI. | `ProjectForm.tsx` is the create/edit form; `ProjectMembersPanel.tsx` shows and changes which workspace members belong to a project. | These pieces are reused by the new-project page, edit-project page, and project details page. |
| `tasks/` | Task-specific UI. | `TasksPanel.tsx` handles the list and Kanban views, status changes, and deletion; `TaskModal.tsx` handles task create/edit. | Task interactions are complex, so they are grouped together instead of being mixed into the project page. |
| `workspaces/` | Workspace action dialogs. | `CreateWorkspaceModal.tsx` creates a workspace; `InviteMemberModal.tsx` invites a member with a role. | Both are pop-up flows triggered from workspace pages, so they live next to the feature they belong to. |

### 10.5 Subfolders inside `pages/`

| Folder | Purpose (simple) | What screens it owns |
| --- | --- | --- |
| `dashboard/` | The home screen. | `DashboardPage.tsx` shows workspace totals, recent projects, task progress, and recent activity. |
| `workspaces/` | Workspace screens. | `WorkspacesPage.tsx` lists and creates workspaces; `WorkspaceDetailsPage.tsx` shows one workspace and its members. |
| `projects/` | Project screens. | `ProjectsPage.tsx` (search, filter, paginate), `NewProjectPage.tsx`, `ProjectDetailsPage.tsx` (Overview, Tasks, Members, Files tabs), and `EditProjectPage.tsx`. |
| `members/` | Team member screen. | `MembersPage.tsx` searches members, changes roles, removes members, and opens the invite dialog. |
| `notifications/` | Notifications screen. | `NotificationsPage.tsx` lists notifications and marks them as read. |
| `settings/` | Settings screen. | `SettingsPage.tsx` covers profile, account, notification preferences, workspace, and security sections. |

`NotFoundPage.tsx` sits directly in `pages/` because it is the fallback screen for an unknown URL,
not a feature area.

### 10.6 Note about the empty `src/server/` folder

The current tree contains an empty `src/server/` directory. It is **not used by the frontend** and
does not affect the build. Treat it as a placeholder or leftover.

When you add the backend (see `README_BUILD_GUIDE.md`, Step 1), create it as a **sibling** folder at
the project root:

```text
teamflow/
├── src/            # frontend
└── server/         # backend API (created later)
```

Keeping the backend outside `src/` lets the frontend and API be built, tested, and deployed
separately, and stops backend code from being bundled into the browser app.

### 10.7 Where should I put a new file?

| If you are adding... | Put it in... | Why |
| --- | --- | --- |
| A new screen or route | `src/pages/<feature>/` | Screens are grouped by the feature the user sees. |
| A reusable button, modal, or state view | `src/components/common/` | Shared UI should exist in one place. |
| UI used by only one feature | `src/components/<feature>/` | It stays close to the feature without polluting the shared folder. |
| A new API call | The matching file in `src/services/` | All HTTP traffic stays behind the service boundary. |
| State needed by several screens | `src/context/` | Context avoids passing the same data through many components. |
| Reusable fetching or side-effect logic | `src/hooks/` | Hooks share behaviour, not UI. |
| A new data shape or API type | `src/types/index.ts` | One source of truth for the frontend–backend contract. |
| A label, date format, or file-size format | `src/utils/` | Small helpers stay consistent and are not duplicated. |

### 10.8 Why this structure matters

- **Easy to find things.** The folder name tells you what kind of code belongs inside it.
- **Changes happen in one place.** A URL change touches a service; a date format change touches `utils`; a shared modal change touches `common`.
- **Pages stay readable.** A page composes components and services instead of containing everything itself.
- **The backend can change safely.** Because only `src/services/` calls the API, the screens do not need rewriting when the backend is added.
- **Honest states stay consistent.** With no API configured, `api.ts` and `useAsyncData` keep the UI in a clear "not connected / retry" state instead of inventing data.
