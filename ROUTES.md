# Test Model Switching11 — Routes & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend-test/frontend_runs/run_9466ead7_20260814_083428/project
npm install && npm run dev
Then open http://localhost:57531

## Routes

| Route | Page file | Description |
|-------|-----------|-------------|
| / | redirects | Redirects to the main screen |
| /login | src/pages/Pages.tsx | Mock authentication login |
| /signup | src/pages/Pages.tsx | Validated account registration |
| /forgot-password | src/pages/Pages.tsx | Mock password recovery |
| /dashboard | src/pages/Pages.tsx | KPI overview, progress, statistics, and activity |
| /projects | src/pages/Projects.tsx | Searchable project list |
| /projects/new | src/pages/Projects.tsx | Persisted create-project form |
| /projects/:id | src/pages/Projects.tsx | Project summary and task list |
| /tasks | src/pages/Tasks.tsx | Filterable task management table |
| /tasks/new | src/pages/Tasks.tsx | Persisted create-task form |
| /tasks/:id | src/pages/Tasks.tsx | Task details and status updates |
| /team | src/pages/Other.tsx | Team member directory |
| /notifications | src/pages/Other.tsx | Notification list and mark-all-read action |
| /settings | src/pages/Other.tsx | Profile settings form |
| * | src/pages/Other.tsx | Not-found fallback |

## Navigation map
- Login -> Dashboard (successful sign-in)
- Login -> Signup (create account link)
- Login -> Forgot password (recovery link)
- Signup -> Dashboard (successful registration)
- Signup -> Login (sign-in link)
- Forgot password -> Login (back link or completion)
- Dashboard -> Projects (sidebar, project progress, view all)
- Dashboard -> Tasks (sidebar, task KPI)
- Dashboard -> Notifications (bell and activity)
- Dashboard -> Create project (new project CTA)
- Projects -> ProjectDetail (click project card)
- Projects -> CreateProject (create project CTA)
- CreateProject -> ProjectDetail (successful persisted submit)
- ProjectDetail -> Projects (back button)
- ProjectDetail -> TaskDetail (click task)
- ProjectDetail -> CreateTask (add task)
- Tasks -> TaskDetail (click task row)
- Tasks -> CreateTask (create task CTA)
- TaskDetail -> Tasks (back button)
- TaskDetail -> ProjectDetail (project link)
- Team, Notifications, and Settings -> linked from sidebar
- Any authenticated screen -> Login (confirmed sign out)
- Any page -> NotFound (unknown URL)

## Shared components
- src/components/Layout.tsx — protected responsive shell and outlet
- src/components/Sidebar.tsx — role-aware NavLink sidebar and confirmed logout
- src/components/TopBar.tsx — search, notification shortcut, and user profile
- src/components/UI.tsx — PageHeader, Badge, and Loading skeleton components
- src/data/store.ts — localStorage-backed gated mock CRUD services
- src/auth/auth.ts — mock authentication gate and session helpers

## Design tokens
- primary: #2563EB
- primary-hover: #1D4ED8
- primary-soft: #DBEAFE
- background: #F8FAFC
- surface: #FFFFFF
- surface-muted: #F1F5F9
- border: #E2E8F0
- ink: #0F172A
- secondary: #475569
- muted: #94A3B8
- success: #16A34A
- warning: #D97706
- danger: #DC2626
- info: #0891B2
