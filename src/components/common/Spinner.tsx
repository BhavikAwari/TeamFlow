export function Spinner({ className = 'size-4' }: { className?: string }) {
  return <span className={`${className} inline-block animate-spin rounded-full border-2 border-current border-r-transparent`} aria-label="Loading" role="status" />
}
