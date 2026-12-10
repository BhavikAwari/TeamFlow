import { useCallback, useRef, useState } from 'react'
import { Download, FileUp, Files, LoaderCircle, Trash2, Upload } from 'lucide-react'
import { EmptyState } from '../common/EmptyState'
import { ErrorState } from '../common/ErrorState'
import { LoadingSkeleton } from '../common/LoadingSkeleton'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { useAsyncData } from '../../hooks/useAsyncData'
import { fileService } from '../../services/fileService'
import { toApiError } from '../../services/api'
import { useToast } from '../../context/ToastContext'
import { formatDate, formatFileSize } from '../../utils/formatters'
import type { Attachment } from '../../types'

export function FilesPanel({ projectId }: { projectId: string }) {
  const { toast } = useToast()
  const inputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Attachment | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [actionError, setActionError] = useState('')
  const request = useCallback(() => fileService.list(projectId), [projectId])
  const files = useAsyncData(request, Boolean(projectId))

  const upload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setActionError('')
    setIsUploading(true)
    try {
      const saved = await fileService.upload(projectId, file)
      files.setData(current => current ? { ...current, data: [saved, ...current.data], meta: { ...current.meta, total: current.meta.total + 1 } } : current)
      toast('File uploaded.', 'success')
    } catch (caught) {
      const message = toApiError(caught).message
      setActionError(message)
      toast(message, 'error')
    } finally {
      setIsUploading(false)
      event.target.value = ''
    }
  }

  const remove = async () => {
    if (!pendingDelete) return
    setActionError('')
    setIsDeleting(true)
    try {
      await fileService.remove(pendingDelete.id)
      files.setData(current => current ? { ...current, data: current.data.filter(file => file.id !== pendingDelete.id), meta: { ...current.meta, total: Math.max(0, current.meta.total - 1) } } : current)
      toast('File deleted.', 'success')
      setPendingDelete(null)
    } catch (caught) {
      const message = toApiError(caught).message
      setActionError(message)
      toast(message, 'error')
    } finally {
      setIsDeleting(false)
    }
  }

  const data = files.data?.data || []
  const openFilePicker = () => inputRef.current?.click()

  return <section className="card overflow-hidden">
    <input ref={inputRef} type="file" className="sr-only" onChange={event => void upload(event)} aria-label="Select a file to upload" />
    <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
      <div><h2 className="font-semibold text-slate-900">Project files</h2><p className="mt-0.5 text-sm text-slate-500">Files shared with everyone in this project.</p></div>
      <button className="btn-primary" onClick={openFilePicker} disabled={isUploading}>{isUploading ? <LoaderCircle className="animate-spin" size={17} /> : <Upload size={17} />}{isUploading ? 'Uploading…' : 'Upload file'}</button>
    </div>
    {actionError && <div role="alert" className="mx-4 mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-700">{actionError}</div>}
    {files.isLoading ? <div className="space-y-4 p-5">{[0, 1, 2].map(index => <LoadingSkeleton key={index} className="h-12 w-full" />)}</div> : files.error ? <ErrorState message={files.error} onRetry={() => void files.reload()} /> : !data.length ? <EmptyState icon={Files} title="No files uploaded to this project yet" description="Upload a file to share it securely with your project members." action={<button className="btn-secondary" onClick={openFilePicker} disabled={isUploading}><FileUp size={17} />Upload file</button>} /> : <>
      <div className="hidden grid-cols-[minmax(0,1fr)_120px_130px_130px_88px] gap-4 border-b bg-slate-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 md:grid"><span>File</span><span>Type</span><span>Size</span><span>Uploaded</span><span /></div>
      <div className="divide-y">{data.map(file => <div className="grid gap-3 px-5 py-4 md:grid-cols-[minmax(0,1fr)_120px_130px_130px_88px] md:items-center md:gap-4" key={file.id}>
        <span className="min-w-0"><span className="block truncate text-sm font-semibold text-slate-800">{file.filename}</span><span className="mt-0.5 block truncate text-xs text-slate-500">{file.uploadedBy.name}</span></span>
        <span className="truncate text-sm text-slate-600">{file.mimeType || '—'}</span>
        <span className="text-sm text-slate-600">{formatFileSize(file.sizeBytes)}</span>
        <span className="text-sm text-slate-600">{formatDate(file.uploadedAt)}</span>
        <span className="flex items-center justify-end gap-1">
          {file.downloadUrl ? <a className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600" href={file.downloadUrl} target="_blank" rel="noreferrer" aria-label={`Download ${file.filename}`} title="Download file"><Download size={17} /></a> : <button className="rounded-md p-2 text-slate-300" type="button" disabled aria-label={`Download unavailable for ${file.filename}`} title="Download is unavailable for this file"><Download size={17} /></button>}
          <button className="rounded-md p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" onClick={() => setPendingDelete(file)} aria-label={`Delete ${file.filename}`}><Trash2 size={17} /></button>
        </span>
      </div>)}</div>
    </>}
    {pendingDelete && <ConfirmDialog title="Delete file?" description={`Delete “${pendingDelete.filename}” from this project? This action cannot be undone.`} confirmLabel="Delete file" onCancel={() => setPendingDelete(null)} onConfirm={() => void remove()} isLoading={isDeleting} />}</section>
}
