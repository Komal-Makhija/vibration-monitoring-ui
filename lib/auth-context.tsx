"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useRouter, usePathname } from "next/navigation"

type UserRole = "operator" | "admin" | "superadmin" | null

interface User {
  email: string
  role: UserRole
  name: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockAuth = (email: string, password: string): User | null => {
  // Define test users
  const testUsers = [
    {
      email: "operator@demo.com",
      password: "operator123",
      role: "operator" as UserRole,
      name: "Operator User",
    },
    {
      email: "admin@demo.com",
      password: "admin123",
      role: "admin" as UserRole,
      name: "Plant Manager",
    },
    {
      email: "superadmin@demo.com",
      password: "superadmin123",
      role: "superadmin" as UserRole,
      name: "Super Admin",
    },
  ]

  // Find matching user
  const matchedUser = testUsers.find((user) => user.email === email && user.password === password)

  if (matchedUser) {
    return {
      email: matchedUser.email,
      role: matchedUser.role,
      name: matchedUser.name,
    }
  }

  return null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  // Restore session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("vibmonitor_user")
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
      } catch (e) {
        localStorage.removeItem("vibmonitor_user")
      }
    }
    setIsLoading(false)
  }, [])

  // Redirect based on authentication status
  useEffect(() => {
    if (isLoading) return

    // If on login page, handle accordingly
    if (pathname === "/login") {
      if (user) {
        // Already logged in, redirect to appropriate dashboard
        redirectToHome(user.role)
      }
      return
    }

    // Not on login page - check if authenticated
    if (!user) {
      router.push("/login")
      return
    }

    // Check route authorization
    if (!isAuthorizedForRoute(pathname, user.role)) {
      redirectToHome(user.role)
    }
  }, [user, pathname, isLoading, router])

  const redirectToHome = (role: UserRole) => {
    if (role === "superadmin") {
      router.push("/superadmin/overview")
    } else if (role === "admin") {
      router.push("/admin/dashboard")
    } else {
      router.push("/")
    }
  }

  const isAuthorizedForRoute = (path: string, role: UserRole): boolean => {
    if (!role) return false

    // Super admin has access to everything
    if (role === "superadmin") return true

    // Admin has access to operator and admin routes
    if (role === "admin") {
      return !path.startsWith("/superadmin")
    }

    // Operator only has access to operator routes
    if (role === "operator") {
      return (
        path === "/" ||
        path.startsWith("/operator/") ||
        path === "/operator/alerts" ||
        path === "/operator/machines" ||
        path === "/operator/history" ||
        path === "/operator/reports"
      )
    }

    return false
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    const authenticatedUser = mockAuth(email, password)

    if (authenticatedUser) {
      setUser(authenticatedUser)
      localStorage.setItem("vibmonitor_user", JSON.stringify(authenticatedUser))
      return true
    }

    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("vibmonitor_user")
    router.push("/login")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
