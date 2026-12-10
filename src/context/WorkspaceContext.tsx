import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { workspaceService } from '../services/workspaceService'
import { isApiConfigured, toApiError } from '../services/api'
import type { Workspace } from '../types'

interface WorkspaceContextShape {
  workspaces: Workspace[]
  activeWorkspace: Workspace | null
  isLoading: boolean
  error: string | null
  setActiveWorkspace: (workspace: Workspace) => void
  refreshWorkspaces: () => Promise<boolean>
}

const WorkspaceContext = createContext<WorkspaceContextShape | undefined>(undefined)

/** Workspace data is loaded directly; this frontend no longer requires an app login route. */
export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([])
  const [activeWorkspace, setActiveWorkspaceState] = useState<Workspace | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refreshWorkspaces = useCallback(async () => {
    if (!isApiConfigured) {
      setWorkspaces([])
      setActiveWorkspaceState(null)
      setError(null)
      setIsLoading(false)
      return false
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await workspaceService.list()
      setWorkspaces(response.data)
      const persisted = localStorage.getItem('teamflow.activeWorkspace')
      const selected = response.data.find(workspace => workspace.id === persisted) ?? response.data[0] ?? null
      setActiveWorkspaceState(selected)
      return true
    } catch (caught) {
      setError(toApiError(caught).message)
      setWorkspaces([])
      setActiveWorkspaceState(null)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => { void refreshWorkspaces() }, [refreshWorkspaces])

  const setActiveWorkspace = useCallback((workspace: Workspace) => {
    setActiveWorkspaceState(workspace)
    localStorage.setItem('teamflow.activeWorkspace', workspace.id)
  }, [])

  const value = useMemo(() => ({ workspaces, activeWorkspace, isLoading, error, setActiveWorkspace, refreshWorkspaces }), [workspaces, activeWorkspace, isLoading, error, setActiveWorkspace, refreshWorkspaces])
  return <WorkspaceContext.Provider value={value}>{children}
  </WorkspaceContext.Provider>
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) throw new Error('useWorkspace must be used within WorkspaceProvider')
  return context
}
