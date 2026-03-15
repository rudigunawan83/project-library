import type { ReactNode } from "react"

import { AppFooter } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ProtectedRoute } from "@/components/shared/ProtectedRoute"

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-zinc-100">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6">{children}</main>

        <AppFooter />
      </div>
    </ProtectedRoute>
  )
}
