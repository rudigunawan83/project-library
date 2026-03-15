import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body ?? {}

    // Simple local dev authentication using README credentials
    const validEmail = "admin@library.local"
    const validPassword = "admin123"

    if (email === validEmail && password === validPassword) {
      const response = {
        success: true,
        message: "Logged in",
        data: {
          token: "dev-token-123",
          user: {
            id: 1,
            name: "Administrator",
            email: validEmail,
            phone: null,
            profilePhoto: null,
            role: "ADMIN",
          },
        },
      }

      return NextResponse.json(response)
    }

    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
  } catch (err) {
    return NextResponse.json({ message: "Bad request" }, { status: 400 })
  }
}
