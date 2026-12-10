import { useState } from 'react'
import { Modal } from '../common/Modal'
import { Spinner } from '../common/Spinner'
import { workspaceService } from '../../services/workspaceService'
import { toApiError } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { WORKSPACE_ROLE_LABELS } from '../../utils/constants'
import type { WorkspaceMember, WorkspaceRole } from '../../types'

export function InviteMemberModal({ workspaceId, onClose, onInvited }: { workspaceId: string; onClose: () => void; onInvited: (member: WorkspaceMember) => void }) {
 const [email, setEmail] = useState(''); const [role, setRole] = useState<WorkspaceRole>('member'); const [error, setError] = useState(''); const [isSaving, setIsSaving] = useState(false); const { toast } = useToast()
 const submit = async (event: React.FormEvent) => { event.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { setError('Enter a valid email address.'); return } setError(''); setIsSaving(true); try { const member = await workspaceService.inviteMember(workspaceId, email, role); toast('Invitation sent.', 'success'); onInvited(member) } catch (caught) { setError(toApiError(caught).message) } finally { setIsSaving(false) } }
 return <Modal title="Invite member" onClose={onClose} footer={<><button className="btn-secondary" onClick={onClose} disabled={isSaving}>Cancel</button><button className="btn-primary" form="invite-member" disabled={isSaving}>{isSaving && <Spinner/>}Send invitation</button></>}><form id="invite-member" onSubmit={submit} noValidate className="space-y-4"><p className="text-sm text-slate-600">Invite someone to join this workspace. They’ll receive an email invitation.</p><div><label className="form-label" htmlFor="invite-email">Email address</label><input id="invite-email" type="email" className="form-input" autoFocus placeholder="teammate@company.com" value={email} onChange={event => setEmail(event.target.value)} aria-invalid={Boolean(error)}/>{error && <p className="form-error">{error}</p>}</div><div><label className="form-label" htmlFor="invite-role">Role</label><select id="invite-role" className="form-input" value={role} onChange={event => setRole(event.target.value as WorkspaceRole)}>{(['admin', 'member', 'viewer'] as WorkspaceRole[]).map(item => <option key={item} value={item}>{WORKSPACE_ROLE_LABELS[item]}</option>)}</select></div></form></Modal>
}
