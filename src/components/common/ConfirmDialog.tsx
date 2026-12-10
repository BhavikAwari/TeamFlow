import { AlertTriangle } from 'lucide-react'
import { Modal } from './Modal'
import { Spinner } from './Spinner'
interface Props { title: string; description: string; confirmLabel?: string; isLoading?: boolean; onCancel: () => void; onConfirm: () => void }
export function ConfirmDialog({ title, description, confirmLabel = 'Delete', isLoading, onCancel, onConfirm }: Props) {
    return <Modal title={title} onClose={onCancel} size="sm" footer={<><button className="btn-secondary" onClick={onCancel} disabled={isLoading}>Cancel
    </button>
        <button className="btn-danger" onClick={onConfirm} disabled={isLoading}>{isLoading && <Spinner />}{confirmLabel}
        </button></>}>
        <div className="flex gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-600">
                <AlertTriangle size={20} />
            </span>
            <p className="pt-1 text-sm leading-6 text-slate-600">{description}</p>
        </div>
    </Modal>
}
