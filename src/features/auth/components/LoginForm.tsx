"use client"

import Link from "next/link"
import { FormEvent, useMemo, useState } from "react"
import { Eye, EyeOff, Loader2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { useLogin } from "../hooks/useLogin"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState(false)
  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)

  const loginMutation = useLogin()

  const isEmailValid = useMemo(() => {
    return /^\S+@\S+\.\S+$/.test(email.trim())
  }, [email])

  const isPasswordValid = useMemo(() => {
    return password.trim().length >= 8
  }, [password])

  const isInvalid = useMemo(() => {
    return !isEmailValid || !isPasswordValid
  }, [isEmailValid, isPasswordValid])

  const isEmpty = useMemo(() => {
    return email.trim().length === 0 || password.trim().length === 0
  }, [email, password])

  const shouldShowValidationError = touched && isInvalid
  const errorMessage =
    shouldShowValidationError && !loginMutation.isPending
      ? "Please fix the highlighted fields."
      : null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched(true)

    if (loginMutation.isPending || isInvalid) {
      return
    }

    loginMutation.mutate({
      email: email.trim(),
      password,
    })
  }

  return (
    <Card className="w-full max-w-[380px] bg-white rounded-2xl shadow-lg p-8">
      <CardHeader className="space-y-2 px-0 pb-2 text-left">
        <div className="mb-1 flex items-center gap-3">
          <Sparkles size={28} className="text-[#1976F2]" />
          <span className="text-lg font-semibold">Booky</span>
        </div>

        <CardTitle className="text-3xl font-bold">Login</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Sign in to manage your library account.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5 px-0 pt-4">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <Label htmlFor="email" className="text-sm font-medium">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => setEmailTouched(true)}
              className="h-12 rounded-full px-4 border border-gray-200 shadow-sm"
              placeholder="you@example.com"
              required
            />
            {emailTouched && !isEmailValid && (
              <p className="mt-1 text-sm text-destructive">Format email tidak valid.</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor="password" className="text-sm font-medium">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onBlur={() => setPasswordTouched(true)}
                className="h-12 rounded-full pr-12 px-4 border border-gray-200 shadow-sm"
                placeholder="Enter your password"
                required
              />
              {passwordTouched && !isPasswordValid && (
                <p className="mt-1 text-sm text-destructive">Password minimal 8 karakter.</p>
              )}
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((previous) => !previous)}
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
          </div>

          {(errorMessage || loginMutation.isError) && (
            <p className="text-sm text-destructive" role="alert">
              {errorMessage ?? "Login failed. Please check your credentials and try again."}
            </p>
          )}

          <Button
            type="submit"
            className="mt-6 h-12 w-full rounded-full bg-[#1976F2] text-white text-base shadow-md hover:opacity-95 disabled:opacity-80 disabled:cursor-not-allowed"
            disabled={loginMutation.isPending || isEmpty}
          >
            {loginMutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </Button>

          <p className="text-muted-foreground pt-2 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary font-medium">
              Register
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
