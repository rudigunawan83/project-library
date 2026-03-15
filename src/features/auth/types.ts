export interface User {
  id: string | number
  name: string
  email: string
  phone?: string | null
  profilePhoto?: string | null
  role: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface RegisterRequest {
  name: string
  email: string
  phone: string
  password: string
}

export interface RegisterResponse {
  token: string
  user: User
}
