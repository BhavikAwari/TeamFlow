import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { MobileNavButton, Sidebar } from '../components/layout/Sidebar'
import { Logo } from '../components/common/Logo'

export function AppLayout() {
    const [showNav, setShowNav] = useState(false)
    return <div className="min-h-screen bg-slate-50">
        <div className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 lg:hidden">
            <MobileNavButton onClick={() => setShowNav(true)} />
            <Logo compact />
            <span className="size-9" />
        </div>{showNav && <div className="fixed inset-0 z-50 lg:hidden">
            <button onClick={() => setShowNav(false)} className="absolute inset-0 bg-slate-950/40" aria-label="Close navigation" />
            <div className="relative h-full"><Sidebar mobile onClose={() => setShowNav(false)} />
            </div>
        </div>}
        <div className="flex">
            <div className="fixed inset-y-0 left-0 z-20">
                <Sidebar />
            </div>
            <main className="min-h-screen flex-1 px-4 pb-10 pt-24 sm:px-6 lg:ml-64 lg:px-8 lg:pt-9">
                <Outlet />
            </main>
        </div>
    </div>
}
