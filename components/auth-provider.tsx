"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import type { User } from "@/lib/auth"
import { getUser, setUser as saveUser, clearUser, authenticateUser, registerUser } from "@/lib/auth"

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string, plan: string) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const currentUser = getUser()
    setUserState(currentUser)
    setLoading(false)

    // Redirect to dashboard if logged in and on auth pages
    if (currentUser && pathname?.startsWith("/auth")) {
      router.push("/dashboard")
    }
  }, [pathname, router])

  const login = async (email: string, password: string) => {
    const authenticatedUser = authenticateUser(email, password)

    if (!authenticatedUser) {
      throw new Error("Invalid email or password")
    }

    saveUser(authenticatedUser)
    setUserState(authenticatedUser)
    router.push("/dashboard")
  }

  const signup = async (name: string, email: string, password: string, plan: string) => {
    const newUser = registerUser(email, password, name, plan as User["plan"])

    saveUser(newUser)
    setUserState(newUser)

    if (plan !== "basic") {
      router.push(`/payment?plan=${plan}`)
    } else {
      router.push("/dashboard")
    }
  }

  const logout = () => {
    clearUser()
    setUserState(null)
    router.push("/")
  }

  const updateUser = (updatedUser: User) => {
    saveUser(updatedUser)
    setUserState(updatedUser)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
