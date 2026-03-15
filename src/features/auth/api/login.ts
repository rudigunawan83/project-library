import axiosInstance from "../../../../lib/axios"

import type { LoginRequest, LoginResponse } from "../types"

interface LoginApiWrapper {
  success: boolean
  message?: string
  data: LoginResponse
}

export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const response = await axiosInstance.post<LoginApiWrapper>(
    "/api/auth/login",
    payload
  )

  // Unwrap API wrapper to return the expected LoginResponse shape
  return response.data.data
}
