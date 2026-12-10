import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { WorkspacesPage } from './pages/workspaces/WorkspacesPage'
import { WorkspaceDetailsPage } from './pages/workspaces/WorkspaceDetailsPage'
import { ProjectsPage } from './pages/projects/ProjectsPage'
import { NewProjectPage } from './pages/projects/NewProjectPage'
import { ProjectDetailsPage } from './pages/projects/ProjectDetailsPage'
import { EditProjectPage } from './pages/projects/EditProjectPage'
import { MembersPage } from './pages/members/MembersPage'
import { SettingsPage } from './pages/settings/SettingsPage'
import { NotificationsPage } from './pages/notifications/NotificationsPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return <Routes>
    <Route element={<AppLayout/>}>
      <Route index element={<DashboardPage/>}/>
      <Route path="workspaces" element={<WorkspacesPage/>}/>
      <Route path="workspaces/:workspaceId" element={<WorkspaceDetailsPage/>}/>
      <Route path="projects" element={<ProjectsPage/>}/>
      <Route path="projects/new" element={<NewProjectPage/>}/>
      <Route path="projects/:projectId" element={<ProjectDetailsPage/>}/>
      <Route path="projects/:projectId/edit" element={<EditProjectPage/>}/>
      <Route path="members" element={<MembersPage/>}/>
      <Route path="notifications" element={<NotificationsPage/>}/>
      <Route path="settings" element={<SettingsPage/>}/>
      <Route path="not-found" element={<NotFoundPage/>}/>
      <Route path="*" element={<Navigate to="/not-found" replace/>}/>
    </Route>
  </Routes>
}
