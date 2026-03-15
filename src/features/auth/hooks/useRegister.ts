"use client"

import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { register } from "../api/register"
import type { RegisterRequest, RegisterResponse } from "../types"

function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const apiMessage =
      (error.response?.data as { message?: string } | undefined)?.message ??
      error.message

    if (apiMessage) {
      return apiMessage
    }
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return "Registration failed. Please try again."
}

export function useRegister() {
  const router = useRouter()

  return useMutation<RegisterResponse, unknown, RegisterRequest>({
    mutationFn: (payload: RegisterRequest) => register(payload),
    onSuccess: () => {
      toast.success("Registration successful")
      router.push("/login")
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })
}
