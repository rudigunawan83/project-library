"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState, type ReactNode } from "react"
import { useSelector } from "react-redux"

import type { RootState } from "@/store/store"

interface ProtectedRouteProps {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  const token = useSelector((state: RootState) => state.auth.token)
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) {
      return
    }

    if (!token || !isAuthenticated) {
      router.replace("/login")
    }
  }, [mounted, token, isAuthenticated, router])

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!token || !isAuthenticated) {
    return null
  }

  return <>{children}</>
}
