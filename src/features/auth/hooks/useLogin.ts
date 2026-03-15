"use client"

import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { useRouter } from "next/navigation"
import { useDispatch } from "react-redux"
import { toast } from "sonner"

import { login } from "../api/login"
import type { LoginRequest } from "../types"
import { loginSuccess } from "../../../store/slices/authSlice"
import type { AppDispatch } from "../../../store/store"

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

  return "Login failed. Please try again."
}

export function useLogin() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()

  return useMutation({
    mutationFn: (payload: LoginRequest) => login(payload),
    onSuccess: (data) => {
      dispatch(loginSuccess(data))
      localStorage.setItem("auth_token", data.token)
      localStorage.setItem("auth_user", JSON.stringify(data.user))

      toast.success("Login successful")
      router.push("/dashboard")
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })
}
