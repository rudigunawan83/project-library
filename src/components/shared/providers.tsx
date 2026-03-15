"use client"

import { QueryClientProvider } from "@tanstack/react-query"
import { ReactNode, useState } from "react"
import { Provider } from "react-redux"
import { Toaster } from "sonner"

import { createQueryClient } from "../../lib/query-client"
import { store } from "../../store/store"

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => createQueryClient())

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster richColors closeButton position="top-right" />
      </QueryClientProvider>
    </Provider>
  )
}
