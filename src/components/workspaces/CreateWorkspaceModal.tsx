import { useState } from 'react'
import { Modal } from '../common/Modal'
import { Spinner } from '../common/Spinner'
import { workspaceService } from '../../services/workspaceService'
import { toApiError } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import type { Workspace } from '../../types'

export function CreateWorkspaceModal({ onClose, onCreated }: { onClose: () => void; onCreated: (workspace: Workspace) => void }) {
 const [name, setName] = useState(''); const [description, setDescription] = useState(''); const [error, setError] = useState(''); const [isSaving, setIsSaving] = useState(false); const { toast } = useToast()
 const submit = async (event: React.FormEvent) => { event.preventDefault(); if (!name.trim()) { setError('Workspace name is required.'); return }; setError(''); setIsSaving(true); try { const workspace = await workspaceService.create({ name: name.trim(), description: description.trim() || undefined }); toast('Workspace created.', 'success'); onCreated(workspace) } catch (caught) { setError(toApiError(caught).message) } finally { setIsSaving(false) } }
 return <Modal title="Create workspace" onClose={onClose} footer={<><button className="btn-secondary" onClick={onClose} disabled={isSaving}>Cancel</button><button className="btn-primary" form="create-workspace" disabled={isSaving}>{isSaving && <Spinner/>}Create workspace</button></>}><form id="create-workspace" onSubmit={submit} noValidate className="space-y-4"><p className="text-sm text-slate-600">A workspace brings your people, projects, and files together.</p><div><label className="form-label" htmlFor="workspace-name">Workspace name</label><input id="workspace-name" className="form-input" autoFocus placeholder="e.g. Product team" value={name} onChange={event => setName(event.target.value)} aria-invalid={Boolean(error)}/>{error && <p className="form-error">{error}</p>}</div><div><label className="form-label" htmlFor="workspace-description">Description <span className="font-normal text-slate-400">(optional)</span></label><textarea id="workspace-description" className="form-input min-h-24 resize-y" placeholder="What is this workspace for?" value={description} onChange={event => setDescription(event.target.value)}/></div></form></Modal>
}
