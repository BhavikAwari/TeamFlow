import { Link } from 'react-router-dom'
import { ArrowLeft, SearchX } from 'lucide-react'
import { Logo } from '../components/common/Logo'
export function NotFoundPage() { return <main className="grid min-h-screen place-items-center bg-slate-50 p-6"><div className="text-center"><div className="flex justify-center"><Logo/></div><span className="mx-auto mt-12 grid size-14 place-items-center rounded-full bg-indigo-50 text-indigo-600"><SearchX size={27}/></span><h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">Page not found</h1><p className="mt-2 text-sm text-slate-500">The page you’re looking for doesn’t exist or has moved.</p><Link to="/" className="btn-primary mt-7"><ArrowLeft size={17}/>Back to dashboard</Link></div></main> }
