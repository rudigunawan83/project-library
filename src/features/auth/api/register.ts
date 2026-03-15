import axiosInstance from "../../../../lib/axios"

import type { RegisterRequest, RegisterResponse } from "../types"

export async function register(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  const response = await axiosInstance.post<RegisterResponse>(
    "/api/auth/register",
    payload
  )

  return response.data
}
