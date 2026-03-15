"use client"

import Link from "next/link"
import { FormEvent, useMemo, useState } from "react"
import { Eye, EyeOff, Loader2 } from "lucide-react"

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

import { useRegister } from "../hooks/useRegister"

export function RegisterForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const [touched, setTouched] = useState(false)
  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)
  const [confirmTouched, setConfirmTouched] = useState(false)

  const registerMutation = useRegister()

  const isEmailValid = useMemo(() => {
    return /^\S+@\S+\.\S+$/.test(email.trim())
  }, [email])

  const isPasswordValid = useMemo(() => {
    return password.trim().length >= 8
  }, [password])

  const isConfirmValid = useMemo(() => {
    return confirmPassword === password && confirmPassword.length > 0
  }, [confirmPassword, password])

  const isFormValid = useMemo(() => {
    return (
      name.trim().length > 0 &&
      isEmailValid &&
      phone.trim().length > 0 &&
      isPasswordValid &&
      isConfirmValid
    )
  }, [name, isEmailValid, phone, isPasswordValid, isConfirmValid])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched(true)

    setEmailTouched(true)
    setPasswordTouched(true)
    setConfirmTouched(true)

    if (registerMutation.isPending || !isFormValid) return

    registerMutation.mutate({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password,
    })
  }

  return (
    <Card className="w-full max-w-[420px] bg-white rounded-2xl shadow-lg p-8">
      <CardHeader className="space-y-2 px-0 pb-2 text-left">
        <div className="mb-1 flex items-center gap-3">
          <span className="inline-block w-8 h-8 rounded-full bg-[#1976F2]" />
          <span className="text-lg font-semibold">Booky</span>
        </div>

        <CardTitle className="text-3xl font-bold">Register</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Create your account to start borrowing books.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 px-0 pt-4">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <Label htmlFor="name" className="text-sm font-medium">
              Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-full px-4 border border-gray-200 shadow-sm"
              placeholder="Your full name"
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="email" className="text-sm font-medium">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            <Label htmlFor="phone" className="text-sm font-medium">
              Nomor Handphone
            </Label>
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-12 rounded-full px-4 border border-gray-200 shadow-sm"
              placeholder="0812xxxxxxx"
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="password" className="text-sm font-medium">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setPasswordTouched(true)}
                className="h-12 rounded-full pr-12 px-4 border border-gray-200 shadow-sm"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((p) => !p)}
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
            {passwordTouched && !isPasswordValid && (
              <p className="mt-1 text-sm text-destructive">Password minimal 8 karakter.</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor="confirm" className="text-sm font-medium">
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                id="confirm"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setConfirmTouched(true)}
                className="h-12 rounded-full pr-12 px-4 border border-gray-200 shadow-sm"
                placeholder="Confirm your password"
                required
              />
              <span className="absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground" />
            </div>
            {confirmTouched && !isConfirmValid && (
              <p className="mt-1 text-sm text-destructive">Konfirmasi password tidak cocok.</p>
            )}
          </div>

          <Button
            type="submit"
            className="mt-4 h-12 w-full rounded-full bg-[#1976F2] text-white text-base shadow-md hover:opacity-95 disabled:opacity-80 disabled:cursor-not-allowed"
            disabled={registerMutation.isPending || !isFormValid}
          >
            {registerMutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit"
            )}
          </Button>

          <p className="text-muted-foreground pt-2 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-medium">
              Log In
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  )
}

export default RegisterForm
