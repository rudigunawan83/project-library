import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

import type { LoginResponse, User } from "../../features/auth/types"

interface AuthState {
  token: string | null
  user: User | null
  isAuthenticated: boolean
}

function getInitialAuthState(): AuthState {
  if (typeof window === "undefined") {
    return {
      token: null,
      user: null,
      isAuthenticated: false,
    }
  }

  const token = localStorage.getItem("auth_token")
  const userRaw = localStorage.getItem("auth_user")

  if (!token || !userRaw) {
    return {
      token: null,
      user: null,
      isAuthenticated: false,
    }
  }

  try {
    const user = JSON.parse(userRaw) as User

    return {
      token,
      user,
      isAuthenticated: true,
    }
  } catch {
    return {
      token: null,
      user: null,
      isAuthenticated: false,
    }
  }
}

const initialState: AuthState = getInitialAuthState()

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<LoginResponse>) => {
      state.token = action.payload.token
      state.user = action.payload.user
      state.isAuthenticated = true
    },
    logout: (state) => {
      state.token = null
      state.user = null
      state.isAuthenticated = false
    },
  },
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
