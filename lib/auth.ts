"use client"

export interface User {
  id: string
  email: string
  name: string
  plan: "basic" | "premium" | "enterprise"
  createdAt: string
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null
  const userStr = localStorage.getItem("user")
  if (!userStr) return null
  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function setUser(user: User) {
  localStorage.setItem("user", JSON.stringify(user))
}

export function clearUser() {
  localStorage.removeItem("user")
}

export function isAuthenticated(): boolean {
  return getUser() !== null
}

export function requireAuth(): User {
  const user = getUser()
  if (!user) {
    if (typeof window !== "undefined") {
      window.location.href = "/auth/login"
    }
    throw new Error("Not authenticated")
  }
  return user
}

export function hasFeatureAccess(feature: string): boolean {
  const user = getUser()
  if (!user) return false

  const features = {
    basic: ["expense-tracking", "budget-basic", "dashboard-basic"],
    premium: [
      "expense-tracking",
      "budget-basic",
      "dashboard-basic",
      "data-visualization",
      "goals",
      "investments",
      "debt-management",
      "reports",
      "alerts",
    ],
    enterprise: [
      "expense-tracking",
      "budget-basic",
      "dashboard-basic",
      "data-visualization",
      "goals",
      "investments",
      "debt-management",
      "reports",
      "alerts",
      "bank-linking",
      "multi-currency",
      "api-access",
    ],
  }

  return features[user.plan].includes(feature)
}

export const DEMO_USERS = {
  admin: {
    email: "admin@financetracker.com",
    password: "admin123",
    user: {
      id: "admin-001",
      email: "admin@financetracker.com",
      name: "Admin User",
      plan: "enterprise" as const,
      createdAt: new Date().toISOString(),
    },
  },
  basic: {
    email: "demo@basic.com",
    password: "basic123",
    user: {
      id: "user-001",
      email: "demo@basic.com",
      name: "Basic User",
      plan: "basic" as const,
      createdAt: new Date().toISOString(),
    },
  },
  premium: {
    email: "demo@premium.com",
    password: "premium123",
    user: {
      id: "user-002",
      email: "demo@premium.com",
      name: "Premium User",
      plan: "premium" as const,
      createdAt: new Date().toISOString(),
    },
  },
  enterprise: {
    email: "demo@enterprise.com",
    password: "enterprise123",
    user: {
      id: "user-003",
      email: "demo@enterprise.com",
      name: "Enterprise User",
      plan: "enterprise" as const,
      createdAt: new Date().toISOString(),
    },
  },
}

export function authenticateUser(email: string, password: string): User | null {
  // Check against demo users
  const demoUser = Object.values(DEMO_USERS).find((demo) => demo.email === email && demo.password === password)

  if (demoUser) {
    return demoUser.user
  }

  // Check localStorage for registered users
  const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]")
  const user = registeredUsers.find((u: any) => u.email === email && u.password === password)

  if (user) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
      createdAt: user.createdAt,
    }
  }

  return null
}

export function registerUser(
  email: string,
  password: string,
  name: string,
  plan: "basic" | "premium" | "enterprise",
): User {
  const user: User = {
    id: `user-${Date.now()}`,
    email,
    name,
    plan,
    createdAt: new Date().toISOString(),
  }

  // Store user credentials in localStorage
  const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]")
  registeredUsers.push({ ...user, password })
  localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers))

  return user
}
