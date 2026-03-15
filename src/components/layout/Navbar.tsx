"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Bell, ChevronDown, LogOut, Search, UserRound, ShoppingCart } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "sonner"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import type { AppDispatch, RootState } from "@/store/store"
import { logout } from "@/store/slices/authSlice"
import { setSearch } from "@/store/slices/uiSlice"


import React, { useEffect, useState } from "react";

export function Navbar() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const search = useSelector((state: RootState) => state.ui.search);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    toast.success("Logged out");
    router.push("/login");
  };

  const handleCartClick = () => {
    if (user) {
      router.push("/cart");
    } else {
      router.push("/login");
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <img src="/logo-booky.png" alt="Booky Logo" className="size-8" />
          <span className="text-xl">Booky</span>
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            className="relative rounded-full"
            onClick={handleCartClick}
            aria-label="My Cart"
          >
            <ShoppingCart className="size-5" />
          </Button>
          {!user ? (
            <>
              <Link href="/login">
                <Button
                  variant="outline"
                  className="rounded-full px-7 h-10 text-base font-semibold"
                >
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  className="rounded-full px-7 h-10 text-base font-semibold bg-[#2563eb] hover:bg-[#1d4ed8]"
                >
                  Register
                </Button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-2 w-full">
              <div className="relative mx-auto hidden w-full max-w-md md:block">
                <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <Input
                  value={search}
                  onChange={(event) => dispatch(setSearch(event.target.value))}
                  placeholder="Search book"
                  className="h-10 rounded-full bg-muted/40 pl-9"
                />
              </div>
              <Button variant="ghost" size="icon-sm" className="relative rounded-full">
                <Bell className="size-4" />
                <span className="absolute top-1 right-1 size-2 rounded-full bg-rose-500" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-10 rounded-full px-2">
                    <Avatar className="size-8">
                      <AvatarImage src={user?.profilePhoto ?? undefined} alt={user?.name ?? "User"} />
                      <AvatarFallback>{(user?.name ?? "U").slice(0, 1)}</AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-24 truncate text-sm md:inline">{user?.name ?? "User"}</span>
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <UserRound className="size-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/loans" className="cursor-pointer">
                      <img src="/logo-booky.png" alt="My Loans" className="size-4 inline-block" />
                      My Loans
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="size-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
